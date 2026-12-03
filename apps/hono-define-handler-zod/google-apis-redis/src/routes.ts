import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GcsDestinationSchema = z
  .object({
    uri: z
      .string()
      .meta({
        description:
          "Required. Data destination URI (e.g. 'gs://my_bucket/my_object'). Existing files will be overwritten.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The Cloud Storage location for the output content' })

export type GcsDestination = z.infer<typeof GcsDestinationSchema>

export const OutputConfigSchema = z
  .object({
    gcsDestination: GcsDestinationSchema.meta({
      description: 'Google Cloud Storage destination for output content.',
    }).exactOptional(),
  })
  .meta({ description: 'The output content' })

export type OutputConfig = z.infer<typeof OutputConfigSchema>

export const ExportInstanceRequestSchema = z
  .object({
    outputConfig: OutputConfigSchema.meta({
      description: 'Required. Specify data to be exported.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for Export.' })

export type ExportInstanceRequest = z.infer<typeof ExportInstanceRequestSchema>

export const FailoverInstanceRequestSchema = z
  .object({
    dataProtectionMode: z
      .enum(['DATA_PROTECTION_MODE_UNSPECIFIED', 'LIMITED_DATA_LOSS', 'FORCE_DATA_LOSS'])
      .meta({
        description:
          "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for Failover.' })

export type FailoverInstanceRequest = z.infer<typeof FailoverInstanceRequestSchema>

export const GcsSourceSchema = z
  .object({
    uri: z
      .string()
      .meta({ description: "Required. Source data URI. (e.g. 'gs://my_bucket/my_object')." })
      .exactOptional(),
  })
  .meta({ description: 'The Cloud Storage location for the input content' })

export type GcsSource = z.infer<typeof GcsSourceSchema>

export const GoogleCloudRedisV1ZoneMetadataSchema = z
  .object({})
  .meta({
    description:
      'Defines specific information for a particular zone. Currently empty and reserved for future use only.',
  })

export type GoogleCloudRedisV1ZoneMetadata = z.infer<typeof GoogleCloudRedisV1ZoneMetadataSchema>

export const GoogleCloudRedisV1LocationMetadataSchema = z
  .object({
    availableZones: z
      .record(z.string(), GoogleCloudRedisV1ZoneMetadataSchema)
      .meta({
        description:
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This location metadata represents additional configuration options for a given location where a Redis instance may be created. All fields are output only. It is returned as content of the `google.cloud.location.Location.metadata` field.',
  })

export type GoogleCloudRedisV1LocationMetadata = z.infer<
  typeof GoogleCloudRedisV1LocationMetadataSchema
>

export const GoogleCloudRedisV1OperationMetadataSchema = z
  .object({
    apiVersion: z.string().meta({ description: 'API version.' }).exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({ description: 'Specifies if cancellation was requested for the operation.' })
      .exactOptional(),
    createTime: z.string().meta({ description: 'Creation timestamp.' }).exactOptional(),
    endTime: z.string().meta({ description: 'End timestamp.' }).exactOptional(),
    statusDetail: z.string().meta({ description: 'Operation status details.' }).exactOptional(),
    target: z.string().meta({ description: 'Operation target.' }).exactOptional(),
    verb: z.string().meta({ description: 'Operation verb.' }).exactOptional(),
  })
  .meta({ description: 'Represents the v1 metadata of the long-running operation.' })

export type GoogleCloudRedisV1OperationMetadata = z.infer<
  typeof GoogleCloudRedisV1OperationMetadataSchema
>

export const InputConfigSchema = z
  .object({
    gcsSource: GcsSourceSchema.meta({
      description: 'Google Cloud Storage location where input content is located.',
    }).exactOptional(),
  })
  .meta({ description: 'The input content' })

export type InputConfig = z.infer<typeof InputConfigSchema>

export const ImportInstanceRequestSchema = z
  .object({
    inputConfig: InputConfigSchema.meta({
      description: 'Required. Specify data to be imported.',
    }).exactOptional(),
  })
  .meta({ description: 'Request for Import.' })

export type ImportInstanceRequest = z.infer<typeof ImportInstanceRequestSchema>

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const WeeklyMaintenanceWindowSchema = z
  .object({
    day: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({ description: 'Required. The day of week that maintenance updates occur.' })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Output only. Duration of the maintenance window. The current window is fixed at 1 hour.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: TimeOfDaySchema.meta({
      description: 'Required. Start time of the window in UTC time.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Time window in which disruptive maintenance updates occur. Non-disruptive updates can occur inside or outside this window.',
  })

export type WeeklyMaintenanceWindow = z.infer<typeof WeeklyMaintenanceWindowSchema>

export const MaintenancePolicySchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the policy was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time when the policy was last updated.',
        readOnly: true,
      })
      .exactOptional(),
    weeklyMaintenanceWindow: z
      .array(WeeklyMaintenanceWindowSchema)
      .meta({
        description:
          'Optional. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_window is expected to be one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Maintenance policy for an instance.' })

export type MaintenancePolicy = z.infer<typeof MaintenancePolicySchema>

export const MaintenanceScheduleSchema = z
  .object({
    canReschedule: z
      .boolean()
      .meta({ description: 'If the scheduled maintenance can be rescheduled, default is true.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. The end time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      })
      .exactOptional(),
    scheduleDeadlineTime: z
      .string()
      .meta({
        description:
          'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
        readOnly: true,
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. The start time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.',
  })

export type MaintenanceSchedule = z.infer<typeof MaintenanceScheduleSchema>

export const NodeInfoSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: "Output only. Node identifying string. e.g. 'node-0', 'node-1'",
        readOnly: true,
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({ description: 'Output only. Location of the node.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Node specific properties.' })

export type NodeInfo = z.infer<typeof NodeInfoSchema>

export const PersistenceConfigSchema = z
  .object({
    persistenceMode: z
      .enum(['PERSISTENCE_MODE_UNSPECIFIED', 'DISABLED', 'RDB'])
      .meta({
        description:
          'Optional. Controls whether Persistence features are enabled. If not provided, the existing value will be used.',
      })
      .exactOptional(),
    rdbNextSnapshotTime: z
      .string()
      .meta({
        description: 'Output only. The next time that a snapshot attempt is scheduled to occur.',
        readOnly: true,
      })
      .exactOptional(),
    rdbSnapshotPeriod: z
      .enum([
        'SNAPSHOT_PERIOD_UNSPECIFIED',
        'ONE_HOUR',
        'SIX_HOURS',
        'TWELVE_HOURS',
        'TWENTY_FOUR_HOURS',
      ])
      .meta({
        description:
          'Optional. Period between RDB snapshots. Snapshots will be attempted every period starting from the provided snapshot start time. For example, a start time of 01/01/2033 06:45 and SIX_HOURS snapshot period will do nothing until 01/01/2033, and then trigger snapshots every day at 06:45, 12:45, 18:45, and 00:45 the next day, and so on. If not provided, TWENTY_FOUR_HOURS will be used as default.',
      })
      .exactOptional(),
    rdbSnapshotStartTime: z
      .string()
      .meta({
        description:
          'Optional. Date and time that the first snapshot was/will be attempted, and to which future snapshots will be aligned. If not provided, the current time will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of the persistence functionality.' })

export type PersistenceConfig = z.infer<typeof PersistenceConfigSchema>

export const TlsCertificateSchema = z
  .object({
    cert: z.string().meta({ description: 'PEM representation.' }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        readOnly: true,
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Serial number, as extracted from the certificate.' })
      .exactOptional(),
    sha1Fingerprint: z
      .string()
      .meta({ description: 'Sha1 Fingerprint of the certificate.' })
      .exactOptional(),
  })
  .meta({ description: 'TlsCertificate Resource' })

export type TlsCertificate = z.infer<typeof TlsCertificateSchema>

export const InstanceSchema = z
  .object({
    alternativeLocationId: z
      .string()
      .meta({
        description:
          'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
      })
      .exactOptional(),
    authEnabled: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
      })
      .exactOptional(),
    authorizedNetwork: z
      .string()
      .meta({
        description:
          'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
      })
      .exactOptional(),
    availableMaintenanceVersions: z
      .array(z.string())
      .meta({
        description:
          'Optional. The available maintenance versions that an instance could update to.',
      })
      .exactOptional(),
    connectMode: z
      .enum(['CONNECT_MODE_UNSPECIFIED', 'DIRECT_PEERING', 'PRIVATE_SERVICE_ACCESS'])
      .meta({
        description:
          'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
      .exactOptional(),
    currentLocationId: z
      .string()
      .meta({
        description:
          'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
        readOnly: true,
      })
      .exactOptional(),
    customerManagedKey: z
      .string()
      .meta({
        description:
          'Optional. The KMS key reference that the customer provides when trying to create the instance.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'An arbitrary and optional user-provided name for the instance.' })
      .exactOptional(),
    host: z
      .string()
      .meta({
        description:
          'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource labels to represent user provided metadata' })
      .exactOptional(),
    locationId: z
      .string()
      .meta({
        description:
          'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
      })
      .exactOptional(),
    maintenancePolicy: MaintenancePolicySchema.meta({
      description:
        'Optional. The maintenance policy for the instance. If not provided, maintenance events can be performed at any time.',
    }).exactOptional(),
    maintenanceSchedule: MaintenanceScheduleSchema.meta({
      description:
        'Output only. Date and time of upcoming maintenance events which have been scheduled.',
      readOnly: true,
    }).exactOptional(),
    maintenanceVersion: z
      .string()
      .meta({
        description:
          'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
      })
      .exactOptional(),
    memorySizeGb: z
      .int32()
      .meta({ description: 'Required. Redis memory size in GiB.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
      })
      .exactOptional(),
    nodes: z
      .array(NodeInfoSchema)
      .meta({ description: 'Output only. Info per node.', readOnly: true })
      .exactOptional(),
    persistenceConfig: PersistenceConfigSchema.meta({
      description: 'Optional. Persistence configuration parameters',
    }).exactOptional(),
    persistenceIamIdentity: z
      .string()
      .meta({
        description:
          'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
        readOnly: true,
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({
        description: 'Output only. The port number of the exposed Redis endpoint.',
        readOnly: true,
      })
      .exactOptional(),
    readEndpoint: z
      .string()
      .meta({
        description:
          "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
        readOnly: true,
      })
      .exactOptional(),
    readEndpointPort: z
      .int32()
      .meta({
        description:
          "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
        readOnly: true,
      })
      .exactOptional(),
    readReplicasMode: z
      .enum(['READ_REPLICAS_MODE_UNSPECIFIED', 'READ_REPLICAS_DISABLED', 'READ_REPLICAS_ENABLED'])
      .meta({
        description:
          'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
      })
      .exactOptional(),
    redisConfigs: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
      })
      .exactOptional(),
    redisVersion: z
      .string()
      .meta({
        description:
          'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
      })
      .exactOptional(),
    replicaCount: z
      .int32()
      .meta({
        description:
          'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
      })
      .exactOptional(),
    reservedIpRange: z
      .string()
      .meta({
        description:
          'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
      })
      .exactOptional(),
    secondaryIpRange: z
      .string()
      .meta({
        description:
          'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
      })
      .exactOptional(),
    serverCaCerts: z
      .array(TlsCertificateSchema)
      .meta({
        description: 'Output only. List of server CA certificates for the instance.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'READY',
        'UPDATING',
        'DELETING',
        'REPAIRING',
        'MAINTENANCE',
        'IMPORTING',
        'FAILING_OVER',
      ])
      .meta({ description: 'Output only. The current state of this instance.', readOnly: true })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description:
          'Output only. Additional information about the current status of this instance, if available.',
        readOnly: true,
      })
      .exactOptional(),
    suspensionReasons: z
      .array(z.enum(['SUSPENSION_REASON_UNSPECIFIED', 'CUSTOMER_MANAGED_KEY_ISSUE']))
      .meta({ description: 'Optional. reasons that causes instance in "SUSPENDED" state.' })
      .exactOptional(),
    tier: z
      .enum(['TIER_UNSPECIFIED', 'BASIC', 'STANDARD_HA'])
      .meta({ description: 'Required. The service tier of the instance.' })
      .exactOptional(),
    transitEncryptionMode: z
      .enum(['TRANSIT_ENCRYPTION_MODE_UNSPECIFIED', 'SERVER_AUTHENTICATION', 'DISABLED'])
      .meta({
        description:
          'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Memorystore for Redis instance.' })

export type Instance = z.infer<typeof InstanceSchema>

export const InstanceAuthStringSchema = z
  .object({
    authString: z
      .string()
      .meta({ description: 'AUTH string set on the instance.' })
      .exactOptional(),
  })
  .meta({ description: 'Instance AUTH string details.' })

export type InstanceAuthString = z.infer<typeof InstanceAuthStringSchema>

export const ListInstancesResponseSchema = z
  .object({
    instances: z
      .array(InstanceSchema)
      .meta({
        description:
          'A list of Redis instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated. If in such an aggregated query a location is unavailable, a placeholder Redis entry is included in the response with the `name` field set to a value of the form `projects/{project_id}/locations/{location_id}/instances/`- and the `status` field set to ERROR and `status_message` field set to "location not available for ListInstances".',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListInstances.' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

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
      .meta({ description: 'Resource ID for the region. For example: "us-east1".' })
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
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by Compute Engine. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Full resource name for the region. For example: "projects/example-project/locations/us-east1".',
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
          '{ `createTime`: The time the operation was created. `endTime`: The time the operation finished running. `target`: Server-defined resource path for the target of the operation. `verb`: Name of the verb executed by the operation. `statusDetail`: Human-readable status of the operation, if any. `cancelRequested`: Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`. `apiVersion`: API version used to start the operation. }',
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

export const ReconciliationOperationMetadataSchema = z
  .object({
    deleteResource: z
      .boolean()
      .meta({ description: 'DEPRECATED. Use exclusive_action instead.' })
      .exactOptional(),
    exclusiveAction: z
      .enum(['UNKNOWN_REPAIR_ACTION', 'DELETE', 'RETRY'])
      .meta({ description: 'Excluisive action returned by the CLH.' })
      .exactOptional(),
  })
  .meta({
    description: 'Operation metadata returned by the CLH during resource state reconciliation.',
  })

export type ReconciliationOperationMetadata = z.infer<typeof ReconciliationOperationMetadataSchema>

export const RescheduleMaintenanceRequestSchema = z
  .object({
    rescheduleType: z
      .enum(['RESCHEDULE_TYPE_UNSPECIFIED', 'IMMEDIATE', 'NEXT_AVAILABLE_WINDOW', 'SPECIFIC_TIME'])
      .meta({
        description:
          'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
      })
      .exactOptional(),
    scheduleTime: z
      .string()
      .meta({
        description:
          'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for RescheduleMaintenance.' })

export type RescheduleMaintenanceRequest = z.infer<typeof RescheduleMaintenanceRequestSchema>

export const UpgradeInstanceRequestSchema = z
  .object({
    redisVersion: z
      .string()
      .meta({
        description: 'Required. Specifies the target version of Redis software to upgrade to.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for UpgradeInstance.' })

export type UpgradeInstanceRequest = z.infer<typeof UpgradeInstanceRequestSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1NameHandler = defineHandler({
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

export const patchV1NameHandler = defineHandler({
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
  json: InstanceSchema,
  response: OperationSchema,
})

export const getV1NameAuthStringHandler = defineHandler({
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
  response: InstanceAuthStringSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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

export const postV1NameExportHandler = defineHandler({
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
  json: ExportInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameFailoverHandler = defineHandler({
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
  json: FailoverInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameImportHandler = defineHandler({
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
  json: ImportInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameRescheduleMaintenanceHandler = defineHandler({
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
  json: RescheduleMaintenanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameUpgradeHandler = defineHandler({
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
  json: UpgradeInstanceRequestSchema,
  response: OperationSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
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
  response: ListInstancesResponseSchema,
})

export const postV1ParentInstancesHandler = defineHandler({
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
    instanceId: z.string().exactOptional(),
  }),
  json: InstanceSchema,
  response: OperationSchema,
})
