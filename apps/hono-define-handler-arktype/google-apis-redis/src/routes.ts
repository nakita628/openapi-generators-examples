import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const GcsDestinationSchema = type({
  'uri?': type('string').describe(
    "Required. Data destination URI (e.g. 'gs://my_bucket/my_object'). Existing files will be overwritten.",
  ),
}).describe('The Cloud Storage location for the output content')

export type GcsDestination = typeof GcsDestinationSchema.infer

export const OutputConfigSchema = type({
  'gcsDestination?': GcsDestinationSchema.describe(
    'Google Cloud Storage destination for output content.',
  ),
}).describe('The output content')

export type OutputConfig = typeof OutputConfigSchema.infer

export const ExportInstanceRequestSchema = type({
  'outputConfig?': OutputConfigSchema.describe('Required. Specify data to be exported.'),
}).describe('Request for Export.')

export type ExportInstanceRequest = typeof ExportInstanceRequestSchema.infer

export const FailoverInstanceRequestSchema = type({
  'dataProtectionMode?': type(
    "'DATA_PROTECTION_MODE_UNSPECIFIED' | 'LIMITED_DATA_LOSS' | 'FORCE_DATA_LOSS'",
  ).describe(
    "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
  ),
}).describe('Request for Failover.')

export type FailoverInstanceRequest = typeof FailoverInstanceRequestSchema.infer

export const GcsSourceSchema = type({
  'uri?': type('string').describe("Required. Source data URI. (e.g. 'gs://my_bucket/my_object')."),
}).describe('The Cloud Storage location for the input content')

export type GcsSource = typeof GcsSourceSchema.infer

export const GoogleCloudRedisV1ZoneMetadataSchema = type({}).describe(
  'Defines specific information for a particular zone. Currently empty and reserved for future use only.',
)

export type GoogleCloudRedisV1ZoneMetadata = typeof GoogleCloudRedisV1ZoneMetadataSchema.infer

export const GoogleCloudRedisV1LocationMetadataSchema = type({
  'availableZones?': type({ '[string]': GoogleCloudRedisV1ZoneMetadataSchema }).describe(
    'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
  ),
}).describe(
  'This location metadata represents additional configuration options for a given location where a Redis instance may be created. All fields are output only. It is returned as content of the `google.cloud.location.Location.metadata` field.',
)

export type GoogleCloudRedisV1LocationMetadata =
  typeof GoogleCloudRedisV1LocationMetadataSchema.infer

export const GoogleCloudRedisV1OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('API version.'),
  'cancelRequested?': type('boolean').describe(
    'Specifies if cancellation was requested for the operation.',
  ),
  'createTime?': type('string').describe('Creation timestamp.'),
  'endTime?': type('string').describe('End timestamp.'),
  'statusDetail?': type('string').describe('Operation status details.'),
  'target?': type('string').describe('Operation target.'),
  'verb?': type('string').describe('Operation verb.'),
}).describe('Represents the v1 metadata of the long-running operation.')

export type GoogleCloudRedisV1OperationMetadata =
  typeof GoogleCloudRedisV1OperationMetadataSchema.infer

export const InputConfigSchema = type({
  'gcsSource?': GcsSourceSchema.describe(
    'Google Cloud Storage location where input content is located.',
  ),
}).describe('The input content')

export type InputConfig = typeof InputConfigSchema.infer

export const ImportInstanceRequestSchema = type({
  'inputConfig?': InputConfigSchema.describe('Required. Specify data to be imported.'),
}).describe('Request for Import.')

export type ImportInstanceRequest = typeof ImportInstanceRequestSchema.infer

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
}).describe(
  'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
)

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const WeeklyMaintenanceWindowSchema = type({
  'day?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Required. The day of week that maintenance updates occur.'),
  'duration?': type('string').describe(
    'Output only. Duration of the maintenance window. The current window is fixed at 1 hour.',
  ),
  'startTime?': TimeOfDaySchema.describe('Required. Start time of the window in UTC time.'),
}).describe(
  'Time window in which disruptive maintenance updates occur. Non-disruptive updates can occur inside or outside this window.',
)

export type WeeklyMaintenanceWindow = typeof WeeklyMaintenanceWindowSchema.infer

export const MaintenancePolicySchema = type({
  'createTime?': type('string').describe('Output only. The time when the policy was created.'),
  'description?': type('string').describe(
    'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
  ),
  'updateTime?': type('string').describe('Output only. The time when the policy was last updated.'),
  'weeklyMaintenanceWindow?': type(WeeklyMaintenanceWindowSchema)
    .array()
    .describe(
      'Optional. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_window is expected to be one.',
    ),
}).describe('Maintenance policy for an instance.')

export type MaintenancePolicy = typeof MaintenancePolicySchema.infer

export const MaintenanceScheduleSchema = type({
  'canReschedule?': type('boolean').describe(
    'If the scheduled maintenance can be rescheduled, default is true.',
  ),
  'endTime?': type('string').describe(
    'Output only. The end time of any upcoming scheduled maintenance for this instance.',
  ),
  'scheduleDeadlineTime?': type('string').describe(
    'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
  ),
  'startTime?': type('string').describe(
    'Output only. The start time of any upcoming scheduled maintenance for this instance.',
  ),
}).describe(
  'Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.',
)

export type MaintenanceSchedule = typeof MaintenanceScheduleSchema.infer

export const NodeInfoSchema = type({
  'id?': type('string').describe("Output only. Node identifying string. e.g. 'node-0', 'node-1'"),
  'zone?': type('string').describe('Output only. Location of the node.'),
}).describe('Node specific properties.')

export type NodeInfo = typeof NodeInfoSchema.infer

export const PersistenceConfigSchema = type({
  'persistenceMode?': type("'PERSISTENCE_MODE_UNSPECIFIED' | 'DISABLED' | 'RDB'").describe(
    'Optional. Controls whether Persistence features are enabled. If not provided, the existing value will be used.',
  ),
  'rdbNextSnapshotTime?': type('string').describe(
    'Output only. The next time that a snapshot attempt is scheduled to occur.',
  ),
  'rdbSnapshotPeriod?': type(
    "'SNAPSHOT_PERIOD_UNSPECIFIED' | 'ONE_HOUR' | 'SIX_HOURS' | 'TWELVE_HOURS' | 'TWENTY_FOUR_HOURS'",
  ).describe(
    'Optional. Period between RDB snapshots. Snapshots will be attempted every period starting from the provided snapshot start time. For example, a start time of 01/01/2033 06:45 and SIX_HOURS snapshot period will do nothing until 01/01/2033, and then trigger snapshots every day at 06:45, 12:45, 18:45, and 00:45 the next day, and so on. If not provided, TWENTY_FOUR_HOURS will be used as default.',
  ),
  'rdbSnapshotStartTime?': type('string').describe(
    'Optional. Date and time that the first snapshot was/will be attempted, and to which future snapshots will be aligned. If not provided, the current time will be used.',
  ),
}).describe('Configuration of the persistence functionality.')

export type PersistenceConfig = typeof PersistenceConfigSchema.infer

export const TlsCertificateSchema = type({
  'cert?': type('string').describe('PEM representation.'),
  'createTime?': type('string').describe(
    'Output only. The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
  ),
  'expireTime?': type('string').describe(
    'Output only. The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
  ),
  'serialNumber?': type('string').describe('Serial number, as extracted from the certificate.'),
  'sha1Fingerprint?': type('string').describe('Sha1 Fingerprint of the certificate.'),
}).describe('TlsCertificate Resource')

export type TlsCertificate = typeof TlsCertificateSchema.infer

export const InstanceSchema = type({
  'alternativeLocationId?': type('string').describe(
    'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
  ),
  'authEnabled?': type('boolean').describe(
    'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
  ),
  'authorizedNetwork?': type('string').describe(
    'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
  ),
  'availableMaintenanceVersions?': type('string[]').describe(
    'Optional. The available maintenance versions that an instance could update to.',
  ),
  'connectMode?': type(
    "'CONNECT_MODE_UNSPECIFIED' | 'DIRECT_PEERING' | 'PRIVATE_SERVICE_ACCESS'",
  ).describe(
    'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
  ),
  'createTime?': type('string').describe('Output only. The time the instance was created.'),
  'currentLocationId?': type('string').describe(
    'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
  ),
  'customerManagedKey?': type('string').describe(
    'Optional. The KMS key reference that the customer provides when trying to create the instance.',
  ),
  'displayName?': type('string').describe(
    'An arbitrary and optional user-provided name for the instance.',
  ),
  'host?': type('string').describe(
    'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user provided metadata',
  ),
  'locationId?': type('string').describe(
    'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
  ),
  'maintenancePolicy?': MaintenancePolicySchema.describe(
    'Optional. The maintenance policy for the instance. If not provided, maintenance events can be performed at any time.',
  ),
  'maintenanceSchedule?': MaintenanceScheduleSchema.describe(
    'Output only. Date and time of upcoming maintenance events which have been scheduled.',
  ),
  'maintenanceVersion?': type('string').describe(
    'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
  ),
  'memorySizeGb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required. Redis memory size in GiB.',
  ),
  'name?': type('string').describe(
    'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
  ),
  'nodes?': type(NodeInfoSchema).array().describe('Output only. Info per node.'),
  'persistenceConfig?': PersistenceConfigSchema.describe(
    'Optional. Persistence configuration parameters',
  ),
  'persistenceIamIdentity?': type('string').describe(
    'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The port number of the exposed Redis endpoint.',
  ),
  'readEndpoint?': type('string').describe(
    "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
  ),
  'readEndpointPort?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
  ),
  'readReplicasMode?': type(
    "'READ_REPLICAS_MODE_UNSPECIFIED' | 'READ_REPLICAS_DISABLED' | 'READ_REPLICAS_ENABLED'",
  ).describe('Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.'),
  'redisConfigs?': type({ '[string]': 'string' }).describe(
    'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
  ),
  'redisVersion?': type('string').describe(
    'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
  ),
  'replicaCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
  ),
  'reservedIpRange?': type('string').describe(
    'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
  ),
  'secondaryIpRange?': type('string').describe(
    'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
  ),
  'serverCaCerts?': type(TlsCertificateSchema)
    .array()
    .describe('Output only. List of server CA certificates for the instance.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'UPDATING' | 'DELETING' | 'REPAIRING' | 'MAINTENANCE' | 'IMPORTING' | 'FAILING_OVER'",
  ).describe('Output only. The current state of this instance.'),
  'statusMessage?': type('string').describe(
    'Output only. Additional information about the current status of this instance, if available.',
  ),
  'suspensionReasons?': type("'SUSPENSION_REASON_UNSPECIFIED' | 'CUSTOMER_MANAGED_KEY_ISSUE'")
    .array()
    .describe('Optional. reasons that causes instance in "SUSPENDED" state.'),
  'tier?': type("'TIER_UNSPECIFIED' | 'BASIC' | 'STANDARD_HA'").describe(
    'Required. The service tier of the instance.',
  ),
  'transitEncryptionMode?': type(
    "'TRANSIT_ENCRYPTION_MODE_UNSPECIFIED' | 'SERVER_AUTHENTICATION' | 'DISABLED'",
  ).describe(
    'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
  ),
}).describe('A Memorystore for Redis instance.')

export type Instance = typeof InstanceSchema.infer

export const InstanceAuthStringSchema = type({
  'authString?': type('string').describe('AUTH string set on the instance.'),
}).describe('Instance AUTH string details.')

export type InstanceAuthString = typeof InstanceAuthStringSchema.infer

export const ListInstancesResponseSchema = type({
  'instances?': type(InstanceSchema)
    .array()
    .describe(
      'A list of Redis instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated. If in such an aggregated query a location is unavailable, a placeholder Redis entry is included in the response with the `name` field set to a value of the form `projects/{project_id}/locations/{location_id}/instances/`- and the `status` field set to ERROR and `status_message` field set to "location not available for ListInstances".',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('Response for ListInstances.')

export type ListInstancesResponse = typeof ListInstancesResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe('Resource ID for the region. For example: "us-east1".'),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by Compute Engine. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
  ),
  'name?': type('string').describe(
    'Full resource name for the region. For example: "projects/example-project/locations/us-east1".',
  ),
}).describe('A resource that represents Google Cloud Platform location.')

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
}).describe('The response message for Locations.ListLocations.')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const StatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    '{ `createTime`: The time the operation was created. `endTime`: The time the operation finished running. `target`: Server-defined resource path for the target of the operation. `verb`: Name of the verb executed by the operation. `statusDetail`: Human-readable status of the operation, if any. `cancelRequested`: Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`. `apiVersion`: API version used to start the operation. }',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const ReconciliationOperationMetadataSchema = type({
  'deleteResource?': type('boolean').describe('DEPRECATED. Use exclusive_action instead.'),
  'exclusiveAction?': type("'UNKNOWN_REPAIR_ACTION' | 'DELETE' | 'RETRY'").describe(
    'Excluisive action returned by the CLH.',
  ),
}).describe('Operation metadata returned by the CLH during resource state reconciliation.')

export type ReconciliationOperationMetadata = typeof ReconciliationOperationMetadataSchema.infer

export const RescheduleMaintenanceRequestSchema = type({
  'rescheduleType?': type(
    "'RESCHEDULE_TYPE_UNSPECIFIED' | 'IMMEDIATE' | 'NEXT_AVAILABLE_WINDOW' | 'SPECIFIC_TIME'",
  ).describe('Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.'),
  'scheduleTime?': type('string').describe(
    'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
  ),
}).describe('Request for RescheduleMaintenance.')

export type RescheduleMaintenanceRequest = typeof RescheduleMaintenanceRequestSchema.infer

export const UpgradeInstanceRequestSchema = type({
  'redisVersion?': type('string').describe(
    'Required. Specifies the target version of Redis software to upgrade to.',
  ),
}).describe('Request for UpgradeInstance.')

export type UpgradeInstanceRequest = typeof UpgradeInstanceRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1NameAuthStringHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': InstanceAuthStringSchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameExportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1NameFailoverHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FailoverInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1NameImportHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImportInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1NameRescheduleMaintenanceHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RescheduleMaintenanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1NameUpgradeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpgradeInstanceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListInstancesResponseSchema['~standard'] },
})

export const postV1ParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'instanceId?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
