import { t } from 'elysia'

export const AccessConfigSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of this access configuration.' })),
    natIp: t.Optional(
      t.String({ description: 'An external IP address associated with this instance.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Type of this access configuration file. Currently only ONE_TO_ONE_NAT is supported.',
      }),
    ),
  },
  {
    description:
      'A Compute Engine network accessConfig. Identical to the accessConfig on corresponding Compute Engine resource.',
  },
)

export const EnvVariableSchema = t.Object(
  {
    hidden: t.Optional(t.Boolean({ description: 'Deprecated, do not use.' })),
    name: t.Optional(t.String({ description: 'The name of the environment variable.' })),
    value: t.Optional(t.String({ description: 'The value of the variable.' })),
  },
  { description: 'An environment variable to set for an action.' },
)

export const ActionSchema = t.Object(
  {
    commands: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of commands to run, one per line. If any command fails, the whole action is considered a failure and no further actions are run. This also marks the virtual machine or replica as a failure.',
      }),
    ),
    envVariables: t.Optional(
      t.Array(EnvVariableSchema, {
        description: 'A list of environment variables to use for the commands in this action.',
      }),
    ),
    timeoutMilliSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If an action's commands on a particular replica do not finish in the specified timeoutMilliSeconds, the replica is considered to be in a FAILING state. No efforts are made to stop any processes that were spawned or created as the result of running the action's commands. The default is the max allowed value, 1 hour (i.e. 3600000 milliseconds).",
      }),
    ),
  },
  { description: 'An action that gets executed during initialization of the replicas.' },
)

export const DiskAttachmentSchema = t.Object(
  {
    deviceName: t.Optional(t.String({ description: 'The device name of this disk.' })),
    index: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'A zero-based index to assign to this disk, where 0 is reserved for the boot disk. If not specified, this is assigned by the server.',
      }),
    ),
  },
  { description: 'Specifies how to attach a disk to a Replica.' },
)

export const ExistingDiskSchema = t.Object(
  {
    attachment: t.Optional(DiskAttachmentSchema),
    source: t.Optional(
      t.String({
        description:
          'The name of the Persistent Disk resource. The Persistent Disk resource must be in the same zone as the Pool.',
      }),
    ),
  },
  {
    description:
      'A pre-existing persistent disk that will be attached to every Replica in the Pool in READ_ONLY mode.',
  },
)

export const HealthCheckSchema = t.Object({
  checkIntervalSec: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How often (in seconds) to make HTTP requests for this healthcheck. The default value is 5 seconds.',
    }),
  ),
  description: t.Optional(t.String({ description: 'The description for this health check.' })),
  healthyThreshold: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of consecutive health check requests that need to succeed before the replica is considered healthy again. The default value is 2.',
    }),
  ),
  host: t.Optional(
    t.String({
      description:
        'The value of the host header in the HTTP health check request. If left empty (default value), the localhost IP 127.0.0.1 will be used.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of this health check.' })),
  path: t.Optional(
    t.String({
      description:
        'The localhost request path to send this health check, in the format /path/to/use. For example, /healthcheck.',
    }),
  ),
  port: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The TCP port for the health check requests.',
    }),
  ),
  timeoutSec: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How long (in seconds) to wait before a timeout failure for this healthcheck. The default value is 5 seconds.',
    }),
  ),
  unhealthyThreshold: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of consecutive health check requests that need to fail in order to consider the replica unhealthy. The default value is 2.',
    }),
  ),
})

export const LabelSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The key for this label.' })),
    value: t.Optional(t.String({ description: 'The value of this label.' })),
  },
  { description: 'A label to apply to this replica pool.' },
)

export const MetadataItemSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'A metadata key.' })),
    value: t.Optional(t.String({ description: 'A metadata value.' })),
  },
  {
    description:
      'A Compute Engine metadata item, defined as a key:value pair. Identical to the metadata on the corresponding Compute Engine resource.',
  },
)

export const MetadataSchema = t.Object(
  {
    fingerPrint: t.Optional(
      t.String({
        description:
          'The fingerprint of the metadata. Required for updating the metadata entries for this instance.',
      }),
    ),
    items: t.Optional(t.Array(MetadataItemSchema, { description: 'A list of metadata items.' })),
  },
  {
    description:
      'A Compute Engine metadata entry. Identical to the metadata on the corresponding Compute Engine resource.',
  },
)

export const NetworkInterfaceSchema = t.Object(
  {
    accessConfigs: t.Optional(
      t.Array(AccessConfigSchema, {
        description:
          'An array of configurations for this interface. This specifies how this interface is configured to interact with other network services.',
      }),
    ),
    network: t.Optional(
      t.String({ description: 'Name the Network resource to which this interface applies.' }),
    ),
    networkIp: t.Optional(
      t.String({
        description:
          'An optional IPV4 internal network address to assign to the instance for this network interface.',
      }),
    ),
  },
  {
    description:
      'A Compute Engine NetworkInterface resource. Identical to the NetworkInterface on the corresponding Compute Engine resource.',
  },
)

export const NewDiskInitializeParamsSchema = t.Object(
  {
    diskSizeGb: t.Optional(t.String({ description: 'The size of the created disk in gigabytes.' })),
    diskType: t.Optional(
      t.String({
        description:
          "Name of the disk type resource describing which disk type to use to create the disk. For example 'pd-ssd' or 'pd-standard'. Default is 'pd-standard'",
      }),
    ),
    sourceImage: t.Optional(
      t.String({
        description:
          'The name or fully-qualified URL of a source image to use to create this disk. If you provide a name of the source image, Replica Pool will look for an image with that name in your project. If you are specifying an image provided by Compute Engine, you will need to provide the full URL with the correct project, such as:\nhttp://www.googleapis.com/compute/v1/projects/debian-cloud/ global/images/debian-wheezy-7-vYYYYMMDD',
      }),
    ),
  },
  { description: 'Initialization parameters for creating a new disk.' },
)

export const NewDiskSchema = t.Object(
  {
    attachment: t.Optional(DiskAttachmentSchema),
    autoDelete: t.Optional(
      t.Boolean({
        description:
          'If true, then this disk will be deleted when the instance is deleted. The default value is true.',
      }),
    ),
    boot: t.Optional(
      t.Boolean({ description: 'If true, indicates that this is the root persistent disk.' }),
    ),
    initializeParams: t.Optional(NewDiskInitializeParamsSchema),
  },
  {
    description:
      'A Persistent Disk resource that will be created and attached to each Replica in the Pool. Each Replica will have a unique persistent disk that is created and attached to that Replica in READ_WRITE mode.',
  },
)

export const ServiceAccountSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'The service account email address, for example: 123845678986@project.gserviceaccount.com',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of OAuth2 scopes to obtain for the service account, for example: https://www.googleapis.com/auth/devstorage.full_control',
      }),
    ),
  },
  { description: 'A Compute Engine service account, identical to the Compute Engine resource.' },
)

export const TagSchema = t.Object(
  {
    fingerPrint: t.Optional(
      t.String({
        description: 'The fingerprint of the tag. Required for updating the list of tags.',
      }),
    ),
    items: t.Optional(t.Array(t.String(), { description: 'Items contained in this tag.' })),
  },
  {
    description:
      'A Compute Engine Instance tag, identical to the tags on the corresponding Compute Engine Instance resource.',
  },
)

export const VmParamsSchema = t.Object(
  {
    baseInstanceName: t.Optional(
      t.String({ description: 'Deprecated. Please use baseInstanceName instead.' }),
    ),
    canIpForward: t.Optional(
      t.Boolean({
        description:
          'Enables IP Forwarding, which allows this instance to receive packets destined for a different IP address, and send packets with a different source IP. See IP Forwarding for more information.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'An optional textual description of the instance.' }),
    ),
    disksToAttach: t.Optional(
      t.Array(ExistingDiskSchema, {
        description:
          'A list of existing Persistent Disk resources to attach to each replica in the pool. Each disk will be attached in read-only mode to every replica.',
      }),
    ),
    disksToCreate: t.Optional(
      t.Array(NewDiskSchema, {
        description:
          'A list of Disk resources to create and attach to each Replica in the Pool. Currently, you can only define one disk and it must be a root persistent disk. Note that Replica Pool will create a root persistent disk for each replica.',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description: 'The machine type for this instance. The resource name (e.g. n1-standard-1).',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    networkInterfaces: t.Optional(
      t.Array(NetworkInterfaceSchema, {
        description:
          'A list of network interfaces for the instance. Currently only one interface is supported by Google Compute Engine, ONE_TO_ONE_NAT.',
      }),
    ),
    onHostMaintenance: t.Optional(t.String()),
    serviceAccounts: t.Optional(
      t.Array(ServiceAccountSchema, {
        description: 'A list of Service Accounts to enable for this instance.',
      }),
    ),
    tags: t.Optional(TagSchema),
  },
  {
    description:
      'Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.',
  },
)

export const TemplateSchema = t.Object(
  {
    action: t.Optional(ActionSchema),
    healthChecks: t.Optional(
      t.Array(HealthCheckSchema, {
        description:
          'A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.',
      }),
    ),
    vmParams: t.Optional(VmParamsSchema),
  },
  { description: 'The template used for creating replicas in the pool.' },
)

export const PoolSchema = t.Object({
  autoRestart: t.Optional(
    t.Boolean({
      description:
        'Whether replicas in this pool should be restarted if they experience a failure. The default value is true.',
    }),
  ),
  baseInstanceName: t.Optional(
    t.String({
      description:
        'The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.',
    }),
  ),
  currentNumReplicas: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '[Output Only] The current number of replicas in the pool.',
    }),
  ),
  description: t.Optional(
    t.String({ description: 'An optional description of the replica pool.' }),
  ),
  healthChecks: t.Optional(
    t.Array(HealthCheckSchema, {
      description: 'Deprecated. Please use template[].healthChecks instead.',
    }),
  ),
  initialNumReplicas: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.',
    }),
  ),
  labels: t.Optional(
    t.Array(LabelSchema, {
      description:
        'A list of labels to attach to this replica pool and all created virtual machines in this replica pool.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.',
    }),
  ),
  numReplicas: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Deprecated! Use initial_num_replicas instead.',
    }),
  ),
  resourceViews: t.Optional(
    t.Array(t.String(), {
      description:
        'The list of resource views that should be updated with all the replicas that are managed by this pool.',
    }),
  ),
  selfLink: t.Optional(t.String({ description: '[Output Only] A self-link to the replica pool.' })),
  targetPool: t.Optional(t.String({ description: 'Deprecated, please use target_pools instead.' })),
  targetPools: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.',
    }),
  ),
  template: t.Optional(TemplateSchema),
  type: t.Optional(t.String({ description: 'Deprecated! Do not set.' })),
})

export const PoolsDeleteRequestSchema = t.Object({
  abandonInstances: t.Optional(
    t.Array(t.String(), {
      description:
        "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
    }),
  ),
})

export const PoolsListResponseSchema = t.Object({
  nextPageToken: t.Optional(t.String()),
  resources: t.Optional(t.Array(PoolSchema)),
})

export const ReplicaStatusSchema = t.Object(
  {
    details: t.Optional(
      t.String({
        description: '[Output Only] Human-readable details about the current state of the replica',
      }),
    ),
    state: t.Optional(t.String({ description: '[Output Only] The state of the Replica.' })),
    templateVersion: t.Optional(
      t.String({ description: '[Output Only] The template used to build the replica.' }),
    ),
    vmLink: t.Optional(
      t.String({
        description: '[Output Only] Link to the virtual machine that this Replica represents.',
      }),
    ),
    vmStartTime: t.Optional(
      t.String({
        description:
          '[Output Only] The time that this Replica got to the RUNNING state, in RFC 3339 format. If the start time is unknown, UNKNOWN is returned.',
      }),
    ),
  },
  { description: 'The current status of a Replica.' },
)

export const ReplicaSchema = t.Object(
  {
    name: t.Optional(t.String({ description: '[Output Only] The name of the Replica object.' })),
    selfLink: t.Optional(t.String({ description: '[Output Only] The self-link of the Replica.' })),
    status: t.Optional(ReplicaStatusSchema),
  },
  {
    description:
      'An individual Replica within a Pool. Replicas are automatically created by the replica pool, using the template provided by the user. You cannot directly create replicas.',
  },
)

export const ReplicasDeleteRequestSchema = t.Object({
  abandonInstance: t.Optional(
    t.Boolean({
      description:
        'Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.',
    }),
  ),
})

export const ReplicasListResponseSchema = t.Object({
  nextPageToken: t.Optional(t.String()),
  resources: t.Optional(t.Array(ReplicaSchema)),
})
