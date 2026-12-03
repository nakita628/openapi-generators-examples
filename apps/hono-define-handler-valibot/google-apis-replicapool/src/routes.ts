import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of this access configuration.')),
      natIp: v.pipe(
        v.string(),
        v.description('An external IP address associated with this instance.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of this access configuration file. Currently only ONE_TO_ONE_NAT is supported.',
        ),
      ),
    }),
  ),
  v.description(
    'A Compute Engine network accessConfig. Identical to the accessConfig on corresponding Compute Engine resource.',
  ),
)

export type AccessConfig = v.InferOutput<typeof AccessConfigSchema>

export const EnvVariableSchema = v.pipe(
  v.partial(
    v.object({
      hidden: v.pipe(v.boolean(), v.description('Deprecated, do not use.')),
      name: v.pipe(v.string(), v.description('The name of the environment variable.')),
      value: v.pipe(v.string(), v.description('The value of the variable.')),
    }),
  ),
  v.description('An environment variable to set for an action.'),
)

export type EnvVariable = v.InferOutput<typeof EnvVariableSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      commands: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of commands to run, one per line. If any command fails, the whole action is considered a failure and no further actions are run. This also marks the virtual machine or replica as a failure.',
        ),
      ),
      envVariables: v.pipe(
        v.array(EnvVariableSchema),
        v.description('A list of environment variables to use for the commands in this action.'),
      ),
      timeoutMilliSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "If an action's commands on a particular replica do not finish in the specified timeoutMilliSeconds, the replica is considered to be in a FAILING state. No efforts are made to stop any processes that were spawned or created as the result of running the action's commands. The default is the max allowed value, 1 hour (i.e. 3600000 milliseconds).",
        ),
      ),
    }),
  ),
  v.description('An action that gets executed during initialization of the replicas.'),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const DiskAttachmentSchema = v.pipe(
  v.partial(
    v.object({
      deviceName: v.pipe(v.string(), v.description('The device name of this disk.')),
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'A zero-based index to assign to this disk, where 0 is reserved for the boot disk. If not specified, this is assigned by the server.',
        ),
      ),
    }),
  ),
  v.description('Specifies how to attach a disk to a Replica.'),
)

export type DiskAttachment = v.InferOutput<typeof DiskAttachmentSchema>

export const ExistingDiskSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        DiskAttachmentSchema,
        v.description('How the disk will be attached to the Replica.'),
      ),
      source: v.pipe(
        v.string(),
        v.description(
          'The name of the Persistent Disk resource. The Persistent Disk resource must be in the same zone as the Pool.',
        ),
      ),
    }),
  ),
  v.description(
    'A pre-existing persistent disk that will be attached to every Replica in the Pool in READ_ONLY mode.',
  ),
)

export type ExistingDisk = v.InferOutput<typeof ExistingDiskSchema>

export const HealthCheckSchema = v.partial(
  v.object({
    checkIntervalSec: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'How often (in seconds) to make HTTP requests for this healthcheck. The default value is 5 seconds.',
      ),
    ),
    description: v.pipe(v.string(), v.description('The description for this health check.')),
    healthyThreshold: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of consecutive health check requests that need to succeed before the replica is considered healthy again. The default value is 2.',
      ),
    ),
    host: v.pipe(
      v.string(),
      v.description(
        'The value of the host header in the HTTP health check request. If left empty (default value), the localhost IP 127.0.0.1 will be used.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of this health check.')),
    path: v.pipe(
      v.string(),
      v.description(
        'The localhost request path to send this health check, in the format /path/to/use. For example, /healthcheck.',
      ),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The TCP port for the health check requests.'),
    ),
    timeoutSec: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'How long (in seconds) to wait before a timeout failure for this healthcheck. The default value is 5 seconds.',
      ),
    ),
    unhealthyThreshold: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The number of consecutive health check requests that need to fail in order to consider the replica unhealthy. The default value is 2.',
      ),
    ),
  }),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The key for this label.')),
      value: v.pipe(v.string(), v.description('The value of this label.')),
    }),
  ),
  v.description('A label to apply to this replica pool.'),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const MetadataItemSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('A metadata key.')),
      value: v.pipe(v.string(), v.description('A metadata value.')),
    }),
  ),
  v.description(
    'A Compute Engine metadata item, defined as a key:value pair. Identical to the metadata on the corresponding Compute Engine resource.',
  ),
)

export type MetadataItem = v.InferOutput<typeof MetadataItemSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      fingerPrint: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the metadata. Required for updating the metadata entries for this instance.',
        ),
      ),
      items: v.pipe(v.array(MetadataItemSchema), v.description('A list of metadata items.')),
    }),
  ),
  v.description(
    'A Compute Engine metadata entry. Identical to the metadata on the corresponding Compute Engine resource.',
  ),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      accessConfigs: v.pipe(
        v.array(AccessConfigSchema),
        v.description(
          'An array of configurations for this interface. This specifies how this interface is configured to interact with other network services.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description('Name the Network resource to which this interface applies.'),
      ),
      networkIp: v.pipe(
        v.string(),
        v.description(
          'An optional IPV4 internal network address to assign to the instance for this network interface.',
        ),
      ),
    }),
  ),
  v.description(
    'A Compute Engine NetworkInterface resource. Identical to the NetworkInterface on the corresponding Compute Engine resource.',
  ),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NewDiskInitializeParamsSchema = v.pipe(
  v.partial(
    v.object({
      diskSizeGb: v.pipe(v.string(), v.description('The size of the created disk in gigabytes.')),
      diskType: v.pipe(
        v.string(),
        v.description(
          "Name of the disk type resource describing which disk type to use to create the disk. For example 'pd-ssd' or 'pd-standard'. Default is 'pd-standard'",
        ),
      ),
      sourceImage: v.pipe(
        v.string(),
        v.description(
          'The name or fully-qualified URL of a source image to use to create this disk. If you provide a name of the source image, Replica Pool will look for an image with that name in your project. If you are specifying an image provided by Compute Engine, you will need to provide the full URL with the correct project, such as:\nhttp://www.googleapis.com/compute/v1/projects/debian-cloud/ global/images/debian-wheezy-7-vYYYYMMDD',
        ),
      ),
    }),
  ),
  v.description('Initialization parameters for creating a new disk.'),
)

export type NewDiskInitializeParams = v.InferOutput<typeof NewDiskInitializeParamsSchema>

export const NewDiskSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        DiskAttachmentSchema,
        v.description('How the disk will be attached to the Replica.'),
      ),
      autoDelete: v.pipe(
        v.boolean(),
        v.description(
          'If true, then this disk will be deleted when the instance is deleted. The default value is true.',
        ),
      ),
      boot: v.pipe(
        v.boolean(),
        v.description('If true, indicates that this is the root persistent disk.'),
      ),
      initializeParams: v.pipe(
        NewDiskInitializeParamsSchema,
        v.description(
          'Create the new disk using these parameters. The name of the disk will be <instance_name>-<four_random_charactersgt;.',
        ),
      ),
    }),
  ),
  v.description(
    'A Persistent Disk resource that will be created and attached to each Replica in the Pool. Each Replica will have a unique persistent disk that is created and attached to that Replica in READ_WRITE mode.',
  ),
)

export type NewDisk = v.InferOutput<typeof NewDiskSchema>

export const ServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'The service account email address, for example: 123845678986@project.gserviceaccount.com',
        ),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of OAuth2 scopes to obtain for the service account, for example: https://www.googleapis.com/auth/devstorage.full_control',
        ),
      ),
    }),
  ),
  v.description('A Compute Engine service account, identical to the Compute Engine resource.'),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      fingerPrint: v.pipe(
        v.string(),
        v.description('The fingerprint of the tag. Required for updating the list of tags.'),
      ),
      items: v.pipe(v.array(v.string()), v.description('Items contained in this tag.')),
    }),
  ),
  v.description(
    'A Compute Engine Instance tag, identical to the tags on the corresponding Compute Engine Instance resource.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const VmParamsSchema = v.pipe(
  v.partial(
    v.object({
      baseInstanceName: v.pipe(
        v.string(),
        v.description('Deprecated. Please use baseInstanceName instead.'),
      ),
      canIpForward: v.pipe(
        v.boolean(),
        v.description(
          'Enables IP Forwarding, which allows this instance to receive packets destined for a different IP address, and send packets with a different source IP. See IP Forwarding for more information.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('An optional textual description of the instance.'),
      ),
      disksToAttach: v.pipe(
        v.array(ExistingDiskSchema),
        v.description(
          'A list of existing Persistent Disk resources to attach to each replica in the pool. Each disk will be attached in read-only mode to every replica.',
        ),
      ),
      disksToCreate: v.pipe(
        v.array(NewDiskSchema),
        v.description(
          'A list of Disk resources to create and attach to each Replica in the Pool. Currently, you can only define one disk and it must be a root persistent disk. Note that Replica Pool will create a root persistent disk for each replica.',
        ),
      ),
      machineType: v.pipe(
        v.string(),
        v.description(
          'The machine type for this instance. The resource name (e.g. n1-standard-1).',
        ),
      ),
      metadata: v.pipe(
        MetadataSchema,
        v.description('The metadata key/value pairs assigned to this instance.'),
      ),
      networkInterfaces: v.pipe(
        v.array(NetworkInterfaceSchema),
        v.description(
          'A list of network interfaces for the instance. Currently only one interface is supported by Google Compute Engine, ONE_TO_ONE_NAT.',
        ),
      ),
      onHostMaintenance: v.string(),
      serviceAccounts: v.pipe(
        v.array(ServiceAccountSchema),
        v.description('A list of Service Accounts to enable for this instance.'),
      ),
      tags: v.pipe(
        TagSchema,
        v.description(
          'A list of tags to apply to the Google Compute Engine instance to identify resources.',
        ),
      ),
    }),
  ),
  v.description(
    'Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.',
  ),
)

export type VmParams = v.InferOutput<typeof VmParamsSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        ActionSchema,
        v.description(
          'An action to run during initialization of your replicas. An action is run as shell commands which are executed one after the other in the same bash shell, so any state established by one command is inherited by later commands.',
        ),
      ),
      healthChecks: v.pipe(
        v.array(HealthCheckSchema),
        v.description(
          'A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.',
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.',
        ),
      ),
      vmParams: v.pipe(
        VmParamsSchema,
        v.description(
          'The virtual machine parameters to use for creating replicas. You can define settings such as the machine type and the image of replicas in this pool. This is required if replica type is SMART_VM.',
        ),
      ),
    }),
  ),
  v.description('The template used for creating replicas in the pool.'),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const PoolSchema = v.partial(
  v.object({
    autoRestart: v.pipe(
      v.boolean(),
      v.description(
        'Whether replicas in this pool should be restarted if they experience a failure. The default value is true.',
      ),
    ),
    baseInstanceName: v.pipe(
      v.string(),
      v.description(
        'The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.',
      ),
    ),
    currentNumReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('[Output Only] The current number of replicas in the pool.'),
    ),
    description: v.pipe(v.string(), v.description('An optional description of the replica pool.')),
    healthChecks: v.pipe(
      v.array(HealthCheckSchema),
      v.description('Deprecated. Please use template[].healthChecks instead.'),
    ),
    initialNumReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.',
      ),
    ),
    labels: v.pipe(
      v.array(LabelSchema),
      v.description(
        'A list of labels to attach to this replica pool and all created virtual machines in this replica pool.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.',
      ),
    ),
    numReplicas: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Deprecated! Use initial_num_replicas instead.'),
    ),
    resourceViews: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of resource views that should be updated with all the replicas that are managed by this pool.',
      ),
    ),
    selfLink: v.pipe(v.string(), v.description('[Output Only] A self-link to the replica pool.')),
    targetPool: v.pipe(v.string(), v.description('Deprecated, please use target_pools instead.')),
    targetPools: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.',
      ),
    ),
    template: v.pipe(
      TemplateSchema,
      v.description(
        'The template to use when creating replicas in this pool. This template is used during initial instance creation of the pool, when growing the pool in size, or when a replica restarts.',
      ),
    ),
    type: v.pipe(v.string(), v.description('Deprecated! Do not set.')),
  }),
)

export type Pool = v.InferOutput<typeof PoolSchema>

export const PoolsDeleteRequestSchema = v.partial(
  v.object({
    abandonInstances: v.pipe(
      v.array(v.string()),
      v.description(
        "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
      ),
    ),
  }),
)

export type PoolsDeleteRequest = v.InferOutput<typeof PoolsDeleteRequestSchema>

export const PoolsListResponseSchema = v.partial(
  v.object({ nextPageToken: v.string(), resources: v.array(PoolSchema) }),
)

export type PoolsListResponse = v.InferOutput<typeof PoolsListResponseSchema>

export const ReplicaStatusSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description(
          '[Output Only] Human-readable details about the current state of the replica',
        ),
      ),
      state: v.pipe(v.string(), v.description('[Output Only] The state of the Replica.')),
      templateVersion: v.pipe(
        v.string(),
        v.description('[Output Only] The template used to build the replica.'),
      ),
      vmLink: v.pipe(
        v.string(),
        v.description('[Output Only] Link to the virtual machine that this Replica represents.'),
      ),
      vmStartTime: v.pipe(
        v.string(),
        v.description(
          '[Output Only] The time that this Replica got to the RUNNING state, in RFC 3339 format. If the start time is unknown, UNKNOWN is returned.',
        ),
      ),
    }),
  ),
  v.description('The current status of a Replica.'),
)

export type ReplicaStatus = v.InferOutput<typeof ReplicaStatusSchema>

export const ReplicaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('[Output Only] The name of the Replica object.')),
      selfLink: v.pipe(v.string(), v.description('[Output Only] The self-link of the Replica.')),
      status: v.pipe(
        ReplicaStatusSchema,
        v.description('[Output Only] Last known status of the Replica.'),
      ),
    }),
  ),
  v.description(
    'An individual Replica within a Pool. Replicas are automatically created by the replica pool, using the template provided by the user. You cannot directly create replicas.',
  ),
)

export type Replica = v.InferOutput<typeof ReplicaSchema>

export const ReplicasDeleteRequestSchema = v.partial(
  v.object({
    abandonInstance: v.pipe(
      v.boolean(),
      v.description(
        'Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.',
      ),
    ),
  }),
)

export type ReplicasDeleteRequest = v.InferOutput<typeof ReplicasDeleteRequestSchema>

export const ReplicasListResponseSchema = v.partial(
  v.object({ nextPageToken: v.string(), resources: v.array(ReplicaSchema) }),
)

export type ReplicasListResponse = v.InferOutput<typeof ReplicasListResponseSchema>

export const AltParamsSchema = v.optional(v.literal('json'), 'json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'true',
)
export const QuotaUserParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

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
  param: v.object({ projectName: v.string(), zone: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    pageToken: v.optional(v.string()),
  }),
})

export const postProjectNameZonesZonePoolsHandler = defineHandler({
  param: v.object({ projectName: v.string(), zone: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
  }),
  json: PoolSchema,
})

export const getProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
  }),
})

export const postProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
  }),
  json: PoolsDeleteRequestSchema,
})

export const getProjectNameZonesZonePoolsPoolNameReplicasHandler = defineHandler({
  param: v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    maxResults: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    pageToken: v.optional(v.string()),
  }),
})

export const getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: v.object({
    projectName: v.string(),
    zone: v.string(),
    poolName: v.string(),
    replicaName: v.string(),
  }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
  }),
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: v.object({
    projectName: v.string(),
    zone: v.string(),
    poolName: v.string(),
    replicaName: v.string(),
  }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
  }),
  json: ReplicasDeleteRequestSchema,
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartHandler = defineHandler(
  {
    param: v.object({
      projectName: v.string(),
      zone: v.string(),
      poolName: v.string(),
      replicaName: v.string(),
    }),
    query: v.object({
      alt: v.optional(v.literal('json'), 'json'),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  },
)

export const postProjectNameZonesZonePoolsPoolNameResizeHandler = defineHandler({
  param: v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    numReplicas: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const postProjectNameZonesZonePoolsPoolNameUpdateTemplateHandler = defineHandler({
  param: v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json'), 'json'),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
  }),
  json: TemplateSchema,
})
