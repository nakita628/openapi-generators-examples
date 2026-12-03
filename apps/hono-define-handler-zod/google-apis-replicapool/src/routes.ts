import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessConfigSchema = z
  .object({
    name: z.string().meta({ description: 'Name of this access configuration.' }).exactOptional(),
    natIp: z
      .string()
      .meta({ description: 'An external IP address associated with this instance.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of this access configuration file. Currently only ONE_TO_ONE_NAT is supported.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Compute Engine network accessConfig. Identical to the accessConfig on corresponding Compute Engine resource.',
  })

export type AccessConfig = z.infer<typeof AccessConfigSchema>

export const EnvVariableSchema = z
  .object({
    hidden: z.boolean().meta({ description: 'Deprecated, do not use.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the environment variable.' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the variable.' }).exactOptional(),
  })
  .meta({ description: 'An environment variable to set for an action.' })

export type EnvVariable = z.infer<typeof EnvVariableSchema>

export const ActionSchema = z
  .object({
    commands: z
      .array(z.string())
      .meta({
        description:
          'A list of commands to run, one per line. If any command fails, the whole action is considered a failure and no further actions are run. This also marks the virtual machine or replica as a failure.',
      })
      .exactOptional(),
    envVariables: z
      .array(EnvVariableSchema)
      .meta({
        description: 'A list of environment variables to use for the commands in this action.',
      })
      .exactOptional(),
    timeoutMilliSeconds: z
      .int32()
      .meta({
        description:
          "If an action's commands on a particular replica do not finish in the specified timeoutMilliSeconds, the replica is considered to be in a FAILING state. No efforts are made to stop any processes that were spawned or created as the result of running the action's commands. The default is the max allowed value, 1 hour (i.e. 3600000 milliseconds).",
      })
      .exactOptional(),
  })
  .meta({ description: 'An action that gets executed during initialization of the replicas.' })

export type Action = z.infer<typeof ActionSchema>

export const DiskAttachmentSchema = z
  .object({
    deviceName: z.string().meta({ description: 'The device name of this disk.' }).exactOptional(),
    index: z
      .uint32()
      .meta({
        description:
          'A zero-based index to assign to this disk, where 0 is reserved for the boot disk. If not specified, this is assigned by the server.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies how to attach a disk to a Replica.' })

export type DiskAttachment = z.infer<typeof DiskAttachmentSchema>

export const ExistingDiskSchema = z
  .object({
    attachment: DiskAttachmentSchema.meta({
      description: 'How the disk will be attached to the Replica.',
    }).exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The name of the Persistent Disk resource. The Persistent Disk resource must be in the same zone as the Pool.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A pre-existing persistent disk that will be attached to every Replica in the Pool in READ_ONLY mode.',
  })

export type ExistingDisk = z.infer<typeof ExistingDiskSchema>

export const HealthCheckSchema = z.object({
  checkIntervalSec: z
    .int32()
    .meta({
      description:
        'How often (in seconds) to make HTTP requests for this healthcheck. The default value is 5 seconds.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description for this health check.' })
    .exactOptional(),
  healthyThreshold: z
    .int32()
    .meta({
      description:
        'The number of consecutive health check requests that need to succeed before the replica is considered healthy again. The default value is 2.',
    })
    .exactOptional(),
  host: z
    .string()
    .meta({
      description:
        'The value of the host header in the HTTP health check request. If left empty (default value), the localhost IP 127.0.0.1 will be used.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of this health check.' }).exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The localhost request path to send this health check, in the format /path/to/use. For example, /healthcheck.',
    })
    .exactOptional(),
  port: z
    .int32()
    .meta({ description: 'The TCP port for the health check requests.' })
    .exactOptional(),
  timeoutSec: z
    .int32()
    .meta({
      description:
        'How long (in seconds) to wait before a timeout failure for this healthcheck. The default value is 5 seconds.',
    })
    .exactOptional(),
  unhealthyThreshold: z
    .int32()
    .meta({
      description:
        'The number of consecutive health check requests that need to fail in order to consider the replica unhealthy. The default value is 2.',
    })
    .exactOptional(),
})

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const LabelSchema = z
  .object({
    key: z.string().meta({ description: 'The key for this label.' }).exactOptional(),
    value: z.string().meta({ description: 'The value of this label.' }).exactOptional(),
  })
  .meta({ description: 'A label to apply to this replica pool.' })

export type Label = z.infer<typeof LabelSchema>

export const MetadataItemSchema = z
  .object({
    key: z.string().meta({ description: 'A metadata key.' }).exactOptional(),
    value: z.string().meta({ description: 'A metadata value.' }).exactOptional(),
  })
  .meta({
    description:
      'A Compute Engine metadata item, defined as a key:value pair. Identical to the metadata on the corresponding Compute Engine resource.',
  })

export type MetadataItem = z.infer<typeof MetadataItemSchema>

export const MetadataSchema = z
  .object({
    fingerPrint: z
      .string()
      .meta({
        description:
          'The fingerprint of the metadata. Required for updating the metadata entries for this instance.',
      })
      .exactOptional(),
    items: z
      .array(MetadataItemSchema)
      .meta({ description: 'A list of metadata items.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Compute Engine metadata entry. Identical to the metadata on the corresponding Compute Engine resource.',
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const NetworkInterfaceSchema = z
  .object({
    accessConfigs: z
      .array(AccessConfigSchema)
      .meta({
        description:
          'An array of configurations for this interface. This specifies how this interface is configured to interact with other network services.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({ description: 'Name the Network resource to which this interface applies.' })
      .exactOptional(),
    networkIp: z
      .string()
      .meta({
        description:
          'An optional IPV4 internal network address to assign to the instance for this network interface.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Compute Engine NetworkInterface resource. Identical to the NetworkInterface on the corresponding Compute Engine resource.',
  })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NewDiskInitializeParamsSchema = z
  .object({
    diskSizeGb: z
      .string()
      .meta({ description: 'The size of the created disk in gigabytes.' })
      .exactOptional(),
    diskType: z
      .string()
      .meta({
        description:
          "Name of the disk type resource describing which disk type to use to create the disk. For example 'pd-ssd' or 'pd-standard'. Default is 'pd-standard'",
      })
      .exactOptional(),
    sourceImage: z
      .string()
      .meta({
        description:
          'The name or fully-qualified URL of a source image to use to create this disk. If you provide a name of the source image, Replica Pool will look for an image with that name in your project. If you are specifying an image provided by Compute Engine, you will need to provide the full URL with the correct project, such as:\nhttp://www.googleapis.com/compute/v1/projects/debian-cloud/ global/images/debian-wheezy-7-vYYYYMMDD',
      })
      .exactOptional(),
  })
  .meta({ description: 'Initialization parameters for creating a new disk.' })

export type NewDiskInitializeParams = z.infer<typeof NewDiskInitializeParamsSchema>

export const NewDiskSchema = z
  .object({
    attachment: DiskAttachmentSchema.meta({
      description: 'How the disk will be attached to the Replica.',
    }).exactOptional(),
    autoDelete: z
      .boolean()
      .meta({
        description:
          'If true, then this disk will be deleted when the instance is deleted. The default value is true.',
      })
      .exactOptional(),
    boot: z
      .boolean()
      .meta({ description: 'If true, indicates that this is the root persistent disk.' })
      .exactOptional(),
    initializeParams: NewDiskInitializeParamsSchema.meta({
      description:
        'Create the new disk using these parameters. The name of the disk will be <instance_name>-<four_random_charactersgt;.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Persistent Disk resource that will be created and attached to each Replica in the Pool. Each Replica will have a unique persistent disk that is created and attached to that Replica in READ_WRITE mode.',
  })

export type NewDisk = z.infer<typeof NewDiskSchema>

export const ServiceAccountSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'The service account email address, for example: 123845678986@project.gserviceaccount.com',
      })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'The list of OAuth2 scopes to obtain for the service account, for example: https://www.googleapis.com/auth/devstorage.full_control',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A Compute Engine service account, identical to the Compute Engine resource.',
  })

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const TagSchema = z
  .object({
    fingerPrint: z
      .string()
      .meta({ description: 'The fingerprint of the tag. Required for updating the list of tags.' })
      .exactOptional(),
    items: z
      .array(z.string())
      .meta({ description: 'Items contained in this tag.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Compute Engine Instance tag, identical to the tags on the corresponding Compute Engine Instance resource.',
  })

export type Tag = z.infer<typeof TagSchema>

export const VmParamsSchema = z
  .object({
    baseInstanceName: z
      .string()
      .meta({ description: 'Deprecated. Please use baseInstanceName instead.' })
      .exactOptional(),
    canIpForward: z
      .boolean()
      .meta({
        description:
          'Enables IP Forwarding, which allows this instance to receive packets destined for a different IP address, and send packets with a different source IP. See IP Forwarding for more information.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'An optional textual description of the instance.' })
      .exactOptional(),
    disksToAttach: z
      .array(ExistingDiskSchema)
      .meta({
        description:
          'A list of existing Persistent Disk resources to attach to each replica in the pool. Each disk will be attached in read-only mode to every replica.',
      })
      .exactOptional(),
    disksToCreate: z
      .array(NewDiskSchema)
      .meta({
        description:
          'A list of Disk resources to create and attach to each Replica in the Pool. Currently, you can only define one disk and it must be a root persistent disk. Note that Replica Pool will create a root persistent disk for each replica.',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description: 'The machine type for this instance. The resource name (e.g. n1-standard-1).',
      })
      .exactOptional(),
    metadata: MetadataSchema.meta({
      description: 'The metadata key/value pairs assigned to this instance.',
    }).exactOptional(),
    networkInterfaces: z
      .array(NetworkInterfaceSchema)
      .meta({
        description:
          'A list of network interfaces for the instance. Currently only one interface is supported by Google Compute Engine, ONE_TO_ONE_NAT.',
      })
      .exactOptional(),
    onHostMaintenance: z.string().exactOptional(),
    serviceAccounts: z
      .array(ServiceAccountSchema)
      .meta({ description: 'A list of Service Accounts to enable for this instance.' })
      .exactOptional(),
    tags: TagSchema.meta({
      description:
        'A list of tags to apply to the Google Compute Engine instance to identify resources.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.',
  })

export type VmParams = z.infer<typeof VmParamsSchema>

export const TemplateSchema = z
  .object({
    action: ActionSchema.meta({
      description:
        'An action to run during initialization of your replicas. An action is run as shell commands which are executed one after the other in the same bash shell, so any state established by one command is inherited by later commands.',
    }).exactOptional(),
    healthChecks: z
      .array(HealthCheckSchema)
      .meta({
        description:
          'A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.',
      })
      .exactOptional(),
    vmParams: VmParamsSchema.meta({
      description:
        'The virtual machine parameters to use for creating replicas. You can define settings such as the machine type and the image of replicas in this pool. This is required if replica type is SMART_VM.',
    }).exactOptional(),
  })
  .meta({ description: 'The template used for creating replicas in the pool.' })

export type Template = z.infer<typeof TemplateSchema>

export const PoolSchema = z.object({
  autoRestart: z
    .boolean()
    .meta({
      description:
        'Whether replicas in this pool should be restarted if they experience a failure. The default value is true.',
    })
    .exactOptional(),
  baseInstanceName: z
    .string()
    .meta({
      description:
        'The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.',
    })
    .exactOptional(),
  currentNumReplicas: z
    .int32()
    .meta({ description: '[Output Only] The current number of replicas in the pool.' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'An optional description of the replica pool.' })
    .exactOptional(),
  healthChecks: z
    .array(HealthCheckSchema)
    .meta({ description: 'Deprecated. Please use template[].healthChecks instead.' })
    .exactOptional(),
  initialNumReplicas: z
    .int32()
    .meta({
      description:
        'The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.',
    })
    .exactOptional(),
  labels: z
    .array(LabelSchema)
    .meta({
      description:
        'A list of labels to attach to this replica pool and all created virtual machines in this replica pool.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.',
    })
    .exactOptional(),
  numReplicas: z
    .int32()
    .meta({ description: 'Deprecated! Use initial_num_replicas instead.' })
    .exactOptional(),
  resourceViews: z
    .array(z.string())
    .meta({
      description:
        'The list of resource views that should be updated with all the replicas that are managed by this pool.',
    })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({ description: '[Output Only] A self-link to the replica pool.' })
    .exactOptional(),
  targetPool: z
    .string()
    .meta({ description: 'Deprecated, please use target_pools instead.' })
    .exactOptional(),
  targetPools: z
    .array(z.string())
    .meta({
      description:
        'A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.',
    })
    .exactOptional(),
  template: TemplateSchema.meta({
    description:
      'The template to use when creating replicas in this pool. This template is used during initial instance creation of the pool, when growing the pool in size, or when a replica restarts.',
  }).exactOptional(),
  type: z.string().meta({ description: 'Deprecated! Do not set.' }).exactOptional(),
})

export type Pool = z.infer<typeof PoolSchema>

export const PoolsDeleteRequestSchema = z.object({
  abandonInstances: z
    .array(z.string())
    .meta({
      description:
        "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
    })
    .exactOptional(),
})

export type PoolsDeleteRequest = z.infer<typeof PoolsDeleteRequestSchema>

export const PoolsListResponseSchema = z.object({
  nextPageToken: z.string().exactOptional(),
  resources: z.array(PoolSchema).exactOptional(),
})

export type PoolsListResponse = z.infer<typeof PoolsListResponseSchema>

export const ReplicaStatusSchema = z
  .object({
    details: z
      .string()
      .meta({
        description: '[Output Only] Human-readable details about the current state of the replica',
      })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: '[Output Only] The state of the Replica.' })
      .exactOptional(),
    templateVersion: z
      .string()
      .meta({ description: '[Output Only] The template used to build the replica.' })
      .exactOptional(),
    vmLink: z
      .string()
      .meta({
        description: '[Output Only] Link to the virtual machine that this Replica represents.',
      })
      .exactOptional(),
    vmStartTime: z
      .string()
      .meta({
        description:
          '[Output Only] The time that this Replica got to the RUNNING state, in RFC 3339 format. If the start time is unknown, UNKNOWN is returned.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The current status of a Replica.' })

export type ReplicaStatus = z.infer<typeof ReplicaStatusSchema>

export const ReplicaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: '[Output Only] The name of the Replica object.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: '[Output Only] The self-link of the Replica.' })
      .exactOptional(),
    status: ReplicaStatusSchema.meta({
      description: '[Output Only] Last known status of the Replica.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An individual Replica within a Pool. Replicas are automatically created by the replica pool, using the template provided by the user. You cannot directly create replicas.',
  })

export type Replica = z.infer<typeof ReplicaSchema>

export const ReplicasDeleteRequestSchema = z.object({
  abandonInstance: z
    .boolean()
    .meta({
      description:
        'Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.',
    })
    .exactOptional(),
})

export type ReplicasDeleteRequest = z.infer<typeof ReplicasDeleteRequestSchema>

export const ReplicasListResponseSchema = z.object({
  nextPageToken: z.string().exactOptional(),
  resources: z.array(ReplicaSchema).exactOptional(),
})

export type ReplicasListResponse = z.infer<typeof ReplicasListResponseSchema>

export const AltParamsSchema = z.literal('json').default('json')
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool().default(true)
export const QuotaUserParamsSchema = z.string()
export const UserIpParamsSchema = z.string()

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
  param: z.object({ projectName: z.string(), zone: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .default(500)
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
})

export const postProjectNameZonesZonePoolsHandler = defineHandler({
  param: z.object({ projectName: z.string(), zone: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: PoolSchema,
})

export const getProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const postProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: PoolsDeleteRequestSchema,
})

export const getProjectNameZonesZonePoolsPoolNameReplicasHandler = defineHandler({
  param: z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(1000),
      )
      .default(500)
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
})

export const getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: z.object({
    projectName: z.string(),
    zone: z.string(),
    poolName: z.string(),
    replicaName: z.string(),
  }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: z.object({
    projectName: z.string(),
    zone: z.string(),
    poolName: z.string(),
    replicaName: z.string(),
  }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: ReplicasDeleteRequestSchema,
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartHandler = defineHandler(
  {
    param: z.object({
      projectName: z.string(),
      zone: z.string(),
      poolName: z.string(),
      replicaName: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').default('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().default(true).exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  },
)

export const postProjectNameZonesZonePoolsPoolNameResizeHandler = defineHandler({
  param: z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    numReplicas: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postProjectNameZonesZonePoolsPoolNameUpdateTemplateHandler = defineHandler({
  param: z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
  query: z.object({
    alt: z.literal('json').default('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().default(true).exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: TemplateSchema,
})
