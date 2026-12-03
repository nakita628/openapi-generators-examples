import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessConfigSchema = type({
  'name?': type('string').describe('Name of this access configuration.'),
  'natIp?': type('string').describe('An external IP address associated with this instance.'),
  'type?': type('string').describe(
    'Type of this access configuration file. Currently only ONE_TO_ONE_NAT is supported.',
  ),
}).describe(
  'A Compute Engine network accessConfig. Identical to the accessConfig on corresponding Compute Engine resource.',
)

export type AccessConfig = typeof AccessConfigSchema.infer

export const EnvVariableSchema = type({
  'hidden?': type('boolean').describe('Deprecated, do not use.'),
  'name?': type('string').describe('The name of the environment variable.'),
  'value?': type('string').describe('The value of the variable.'),
}).describe('An environment variable to set for an action.')

export type EnvVariable = typeof EnvVariableSchema.infer

export const ActionSchema = type({
  'commands?': type('string[]').describe(
    'A list of commands to run, one per line. If any command fails, the whole action is considered a failure and no further actions are run. This also marks the virtual machine or replica as a failure.',
  ),
  'envVariables?': type(EnvVariableSchema)
    .array()
    .describe('A list of environment variables to use for the commands in this action.'),
  'timeoutMilliSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "If an action's commands on a particular replica do not finish in the specified timeoutMilliSeconds, the replica is considered to be in a FAILING state. No efforts are made to stop any processes that were spawned or created as the result of running the action's commands. The default is the max allowed value, 1 hour (i.e. 3600000 milliseconds).",
  ),
}).describe('An action that gets executed during initialization of the replicas.')

export type Action = typeof ActionSchema.infer

export const DiskAttachmentSchema = type({
  'deviceName?': type('string').describe('The device name of this disk.'),
  'index?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'A zero-based index to assign to this disk, where 0 is reserved for the boot disk. If not specified, this is assigned by the server.',
  ),
}).describe('Specifies how to attach a disk to a Replica.')

export type DiskAttachment = typeof DiskAttachmentSchema.infer

export const ExistingDiskSchema = type({
  'attachment?': DiskAttachmentSchema.describe('How the disk will be attached to the Replica.'),
  'source?': type('string').describe(
    'The name of the Persistent Disk resource. The Persistent Disk resource must be in the same zone as the Pool.',
  ),
}).describe(
  'A pre-existing persistent disk that will be attached to every Replica in the Pool in READ_ONLY mode.',
)

export type ExistingDisk = typeof ExistingDiskSchema.infer

export const HealthCheckSchema = type({
  'checkIntervalSec?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'How often (in seconds) to make HTTP requests for this healthcheck. The default value is 5 seconds.',
  ),
  'description?': type('string').describe('The description for this health check.'),
  'healthyThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of consecutive health check requests that need to succeed before the replica is considered healthy again. The default value is 2.',
  ),
  'host?': type('string').describe(
    'The value of the host header in the HTTP health check request. If left empty (default value), the localhost IP 127.0.0.1 will be used.',
  ),
  'name?': type('string').describe('The name of this health check.'),
  'path?': type('string').describe(
    'The localhost request path to send this health check, in the format /path/to/use. For example, /healthcheck.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The TCP port for the health check requests.',
  ),
  'timeoutSec?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How long (in seconds) to wait before a timeout failure for this healthcheck. The default value is 5 seconds.',
  ),
  'unhealthyThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of consecutive health check requests that need to fail in order to consider the replica unhealthy. The default value is 2.',
  ),
})

export type HealthCheck = typeof HealthCheckSchema.infer

export const LabelSchema = type({
  'key?': type('string').describe('The key for this label.'),
  'value?': type('string').describe('The value of this label.'),
}).describe('A label to apply to this replica pool.')

export type Label = typeof LabelSchema.infer

export const MetadataItemSchema = type({
  'key?': type('string').describe('A metadata key.'),
  'value?': type('string').describe('A metadata value.'),
}).describe(
  'A Compute Engine metadata item, defined as a key:value pair. Identical to the metadata on the corresponding Compute Engine resource.',
)

export type MetadataItem = typeof MetadataItemSchema.infer

export const MetadataSchema = type({
  'fingerPrint?': type('string').describe(
    'The fingerprint of the metadata. Required for updating the metadata entries for this instance.',
  ),
  'items?': type(MetadataItemSchema).array().describe('A list of metadata items.'),
}).describe(
  'A Compute Engine metadata entry. Identical to the metadata on the corresponding Compute Engine resource.',
)

export type Metadata = typeof MetadataSchema.infer

export const NetworkInterfaceSchema = type({
  'accessConfigs?': type(AccessConfigSchema)
    .array()
    .describe(
      'An array of configurations for this interface. This specifies how this interface is configured to interact with other network services.',
    ),
  'network?': type('string').describe('Name the Network resource to which this interface applies.'),
  'networkIp?': type('string').describe(
    'An optional IPV4 internal network address to assign to the instance for this network interface.',
  ),
}).describe(
  'A Compute Engine NetworkInterface resource. Identical to the NetworkInterface on the corresponding Compute Engine resource.',
)

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NewDiskInitializeParamsSchema = type({
  'diskSizeGb?': type('string').describe('The size of the created disk in gigabytes.'),
  'diskType?': type('string').describe(
    "Name of the disk type resource describing which disk type to use to create the disk. For example 'pd-ssd' or 'pd-standard'. Default is 'pd-standard'",
  ),
  'sourceImage?': type('string').describe(
    'The name or fully-qualified URL of a source image to use to create this disk. If you provide a name of the source image, Replica Pool will look for an image with that name in your project. If you are specifying an image provided by Compute Engine, you will need to provide the full URL with the correct project, such as:\nhttp://www.googleapis.com/compute/v1/projects/debian-cloud/ global/images/debian-wheezy-7-vYYYYMMDD',
  ),
}).describe('Initialization parameters for creating a new disk.')

export type NewDiskInitializeParams = typeof NewDiskInitializeParamsSchema.infer

export const NewDiskSchema = type({
  'attachment?': DiskAttachmentSchema.describe('How the disk will be attached to the Replica.'),
  'autoDelete?': type('boolean').describe(
    'If true, then this disk will be deleted when the instance is deleted. The default value is true.',
  ),
  'boot?': type('boolean').describe('If true, indicates that this is the root persistent disk.'),
  'initializeParams?': NewDiskInitializeParamsSchema.describe(
    'Create the new disk using these parameters. The name of the disk will be <instance_name>-<four_random_charactersgt;.',
  ),
}).describe(
  'A Persistent Disk resource that will be created and attached to each Replica in the Pool. Each Replica will have a unique persistent disk that is created and attached to that Replica in READ_WRITE mode.',
)

export type NewDisk = typeof NewDiskSchema.infer

export const ServiceAccountSchema = type({
  'email?': type('string').describe(
    'The service account email address, for example: 123845678986@project.gserviceaccount.com',
  ),
  'scopes?': type('string[]').describe(
    'The list of OAuth2 scopes to obtain for the service account, for example: https://www.googleapis.com/auth/devstorage.full_control',
  ),
}).describe('A Compute Engine service account, identical to the Compute Engine resource.')

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const TagSchema = type({
  'fingerPrint?': type('string').describe(
    'The fingerprint of the tag. Required for updating the list of tags.',
  ),
  'items?': type('string[]').describe('Items contained in this tag.'),
}).describe(
  'A Compute Engine Instance tag, identical to the tags on the corresponding Compute Engine Instance resource.',
)

export type Tag = typeof TagSchema.infer

export const VmParamsSchema = type({
  'baseInstanceName?': type('string').describe('Deprecated. Please use baseInstanceName instead.'),
  'canIpForward?': type('boolean').describe(
    'Enables IP Forwarding, which allows this instance to receive packets destined for a different IP address, and send packets with a different source IP. See IP Forwarding for more information.',
  ),
  'description?': type('string').describe('An optional textual description of the instance.'),
  'disksToAttach?': type(ExistingDiskSchema)
    .array()
    .describe(
      'A list of existing Persistent Disk resources to attach to each replica in the pool. Each disk will be attached in read-only mode to every replica.',
    ),
  'disksToCreate?': type(NewDiskSchema)
    .array()
    .describe(
      'A list of Disk resources to create and attach to each Replica in the Pool. Currently, you can only define one disk and it must be a root persistent disk. Note that Replica Pool will create a root persistent disk for each replica.',
    ),
  'machineType?': type('string').describe(
    'The machine type for this instance. The resource name (e.g. n1-standard-1).',
  ),
  'metadata?': MetadataSchema.describe('The metadata key/value pairs assigned to this instance.'),
  'networkInterfaces?': type(NetworkInterfaceSchema)
    .array()
    .describe(
      'A list of network interfaces for the instance. Currently only one interface is supported by Google Compute Engine, ONE_TO_ONE_NAT.',
    ),
  'onHostMaintenance?': 'string',
  'serviceAccounts?': type(ServiceAccountSchema)
    .array()
    .describe('A list of Service Accounts to enable for this instance.'),
  'tags?': TagSchema.describe(
    'A list of tags to apply to the Google Compute Engine instance to identify resources.',
  ),
}).describe(
  'Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.',
)

export type VmParams = typeof VmParamsSchema.infer

export const TemplateSchema = type({
  'action?': ActionSchema.describe(
    'An action to run during initialization of your replicas. An action is run as shell commands which are executed one after the other in the same bash shell, so any state established by one command is inherited by later commands.',
  ),
  'healthChecks?': type(HealthCheckSchema)
    .array()
    .describe(
      'A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.',
    ),
  'version?': type('string').describe(
    'A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.',
  ),
  'vmParams?': VmParamsSchema.describe(
    'The virtual machine parameters to use for creating replicas. You can define settings such as the machine type and the image of replicas in this pool. This is required if replica type is SMART_VM.',
  ),
}).describe('The template used for creating replicas in the pool.')

export type Template = typeof TemplateSchema.infer

export const PoolSchema = type({
  'autoRestart?': type('boolean').describe(
    'Whether replicas in this pool should be restarted if they experience a failure. The default value is true.',
  ),
  'baseInstanceName?': type('string').describe(
    'The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.',
  ),
  'currentNumReplicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('[Output Only] The current number of replicas in the pool.'),
  'description?': type('string').describe('An optional description of the replica pool.'),
  'healthChecks?': type(HealthCheckSchema)
    .array()
    .describe('Deprecated. Please use template[].healthChecks instead.'),
  'initialNumReplicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.',
  ),
  'labels?': type(LabelSchema)
    .array()
    .describe(
      'A list of labels to attach to this replica pool and all created virtual machines in this replica pool.',
    ),
  'name?': type('string').describe(
    'The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.',
  ),
  'numReplicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deprecated! Use initial_num_replicas instead.',
  ),
  'resourceViews?': type('string[]').describe(
    'The list of resource views that should be updated with all the replicas that are managed by this pool.',
  ),
  'selfLink?': type('string').describe('[Output Only] A self-link to the replica pool.'),
  'targetPool?': type('string').describe('Deprecated, please use target_pools instead.'),
  'targetPools?': type('string[]').describe(
    'A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.',
  ),
  'template?': TemplateSchema.describe(
    'The template to use when creating replicas in this pool. This template is used during initial instance creation of the pool, when growing the pool in size, or when a replica restarts.',
  ),
  'type?': type('string').describe('Deprecated! Do not set.'),
})

export type Pool = typeof PoolSchema.infer

export const PoolsDeleteRequestSchema = type({
  'abandonInstances?': type('string[]').describe(
    "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
  ),
})

export type PoolsDeleteRequest = typeof PoolsDeleteRequestSchema.infer

export const PoolsListResponseSchema = type({
  'nextPageToken?': 'string',
  'resources?': type(PoolSchema).array(),
})

export type PoolsListResponse = typeof PoolsListResponseSchema.infer

export const ReplicaStatusSchema = type({
  'details?': type('string').describe(
    '[Output Only] Human-readable details about the current state of the replica',
  ),
  'state?': type('string').describe('[Output Only] The state of the Replica.'),
  'templateVersion?': type('string').describe(
    '[Output Only] The template used to build the replica.',
  ),
  'vmLink?': type('string').describe(
    '[Output Only] Link to the virtual machine that this Replica represents.',
  ),
  'vmStartTime?': type('string').describe(
    '[Output Only] The time that this Replica got to the RUNNING state, in RFC 3339 format. If the start time is unknown, UNKNOWN is returned.',
  ),
}).describe('The current status of a Replica.')

export type ReplicaStatus = typeof ReplicaStatusSchema.infer

export const ReplicaSchema = type({
  'name?': type('string').describe('[Output Only] The name of the Replica object.'),
  'selfLink?': type('string').describe('[Output Only] The self-link of the Replica.'),
  'status?': ReplicaStatusSchema.describe('[Output Only] Last known status of the Replica.'),
}).describe(
  'An individual Replica within a Pool. Replicas are automatically created by the replica pool, using the template provided by the user. You cannot directly create replicas.',
)

export type Replica = typeof ReplicaSchema.infer

export const ReplicasDeleteRequestSchema = type({
  'abandonInstance?': type('boolean').describe(
    'Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.',
  ),
})

export type ReplicasDeleteRequest = typeof ReplicasDeleteRequestSchema.infer

export const ReplicasListResponseSchema = type({
  'nextPageToken?': 'string',
  'resources?': type(ReplicaSchema).array(),
})

export type ReplicasListResponse = typeof ReplicasListResponseSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/ndev.cloudman':
          'View and manage your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/ndev.cloudman.readonly':
          'View your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/replicapool': 'View and manage replica pools',
        'https://www.googleapis.com/auth/replicapool.readonly': 'View replica pools',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 accessCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/ndev.cloudman':
          'View and manage your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/ndev.cloudman.readonly':
          'View your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/replicapool': 'View and manage replica pools',
        'https://www.googleapis.com/auth/replicapool.readonly': 'View replica pools',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getProjectNameZonesZonePoolsHandler = defineHandler({
  param: { '~standard': type({ projectName: 'string', zone: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
    })['~standard'],
  },
})

export const postProjectNameZonesZonePoolsHandler = defineHandler({
  param: { '~standard': type({ projectName: 'string', zone: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': PoolSchema['~standard'] },
})

export const getProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: {
    '~standard': type({ projectName: 'string', zone: 'string', poolName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const postProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: {
    '~standard': type({ projectName: 'string', zone: 'string', poolName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': PoolsDeleteRequestSchema['~standard'] },
})

export const getProjectNameZonesZonePoolsPoolNameReplicasHandler = defineHandler({
  param: {
    '~standard': type({ projectName: 'string', zone: 'string', poolName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'pageToken?': 'string',
    })['~standard'],
  },
})

export const getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: 'string',
      zone: 'string',
      poolName: 'string',
      replicaName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: {
    '~standard': type({
      projectName: 'string',
      zone: 'string',
      poolName: 'string',
      replicaName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReplicasDeleteRequestSchema['~standard'] },
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartHandler = defineHandler(
  {
    param: {
      '~standard': type({
        projectName: 'string',
        zone: 'string',
        poolName: 'string',
        replicaName: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  },
)

export const postProjectNameZonesZonePoolsPoolNameResizeHandler = defineHandler({
  param: {
    '~standard': type({ projectName: 'string', zone: 'string', poolName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'numReplicas?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postProjectNameZonesZonePoolsPoolNameUpdateTemplateHandler = defineHandler({
  param: {
    '~standard': type({ projectName: 'string', zone: 'string', poolName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': TemplateSchema['~standard'] },
})
