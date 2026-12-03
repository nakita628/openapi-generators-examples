import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  InputConfigSchema,
  InstanceAuthStringSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  MaintenancePolicySchema,
  MaintenanceScheduleSchema,
  NodeInfoSchema,
  OperationSchema,
  OutputConfigSchema,
  PersistenceConfigSchema,
  TlsCertificateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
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
        'memorySizeGb?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Required. Redis memory size in GiB.'),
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
        ).describe(
          'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
        ),
        'redisConfigs?': type({ '[string]': 'string' }).describe(
          'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
        ),
        'redisVersion?': type('string').describe(
          'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
        ),
        'replicaCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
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
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameAuthString: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(InstanceAuthStringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'outputConfig?': OutputConfigSchema.describe('Required. Specify data to be exported.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameFailover: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'dataProtectionMode?': type(
          "'DATA_PROTECTION_MODE_UNSPECIFIED' | 'LIMITED_DATA_LOSS' | 'FORCE_DATA_LOSS'",
        ).describe(
          "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameImport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'inputConfig?': InputConfigSchema.describe('Required. Specify data to be imported.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRescheduleMaintenance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'rescheduleType?': type(
          "'RESCHEDULE_TYPE_UNSPECIFIED' | 'IMMEDIATE' | 'NEXT_AVAILABLE_WINDOW' | 'SPECIFIC_TIME'",
        ).describe(
          'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
        ),
        'scheduleTime?': type('string').describe(
          'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUpgrade: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'redisVersion?': type('string').describe(
          'Required. Specifies the target version of Redis software to upgrade to.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'instanceId?': 'string',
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
        'memorySizeGb?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Required. Redis memory size in GiB.'),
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
        ).describe(
          'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
        ),
        'redisConfigs?': type({ '[string]': 'string' }).describe(
          'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
        ),
        'redisVersion?': type('string').describe(
          'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
        ),
        'replicaCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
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
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
