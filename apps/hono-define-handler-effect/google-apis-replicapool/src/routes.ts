import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this access configuration.' }),
  ),
  natIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An external IP address associated with this instance.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of this access configuration file. Currently only ONE_TO_ONE_NAT is supported.',
    }),
  ),
}).annotate({
  description:
    'A Compute Engine network accessConfig. Identical to the accessConfig on corresponding Compute Engine resource.',
})

export type AccessConfig = Schema.Schema.Type<typeof AccessConfigSchema>

export const EnvVariableSchema = Schema.Struct({
  hidden: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Deprecated, do not use.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the environment variable.' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the variable.' })),
}).annotate({ description: 'An environment variable to set for an action.' })

export type EnvVariable = Schema.Schema.Type<typeof EnvVariableSchema>

export const ActionSchema = Schema.Struct({
  commands: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of commands to run, one per line. If any command fails, the whole action is considered a failure and no further actions are run. This also marks the virtual machine or replica as a failure.',
    }),
  ),
  envVariables: Schema.optionalKey(
    Schema.Array(EnvVariableSchema).annotate({
      description: 'A list of environment variables to use for the commands in this action.',
    }),
  ),
  timeoutMilliSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "If an action's commands on a particular replica do not finish in the specified timeoutMilliSeconds, the replica is considered to be in a FAILING state. No efforts are made to stop any processes that were spawned or created as the result of running the action's commands. The default is the max allowed value, 1 hour (i.e. 3600000 milliseconds).",
    }),
  ),
}).annotate({ description: 'An action that gets executed during initialization of the replicas.' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const DiskAttachmentSchema = Schema.Struct({
  deviceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device name of this disk.' }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'A zero-based index to assign to this disk, where 0 is reserved for the boot disk. If not specified, this is assigned by the server.',
    }),
  ),
}).annotate({ description: 'Specifies how to attach a disk to a Replica.' })

export type DiskAttachment = Schema.Schema.Type<typeof DiskAttachmentSchema>

export const ExistingDiskSchema = Schema.Struct({
  attachment: Schema.optionalKey(
    DiskAttachmentSchema.annotate({ description: 'How the disk will be attached to the Replica.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Persistent Disk resource. The Persistent Disk resource must be in the same zone as the Pool.',
    }),
  ),
}).annotate({
  description:
    'A pre-existing persistent disk that will be attached to every Replica in the Pool in READ_ONLY mode.',
})

export type ExistingDisk = Schema.Schema.Type<typeof ExistingDiskSchema>

export const HealthCheckSchema = Schema.Struct({
  checkIntervalSec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How often (in seconds) to make HTTP requests for this healthcheck. The default value is 5 seconds.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description for this health check.' }),
  ),
  healthyThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of consecutive health check requests that need to succeed before the replica is considered healthy again. The default value is 2.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the host header in the HTTP health check request. If left empty (default value), the localhost IP 127.0.0.1 will be used.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this health check.' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The localhost request path to send this health check, in the format /path/to/use. For example, /healthcheck.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The TCP port for the health check requests.',
    }),
  ),
  timeoutSec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How long (in seconds) to wait before a timeout failure for this healthcheck. The default value is 5 seconds.',
    }),
  ),
  unhealthyThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of consecutive health check requests that need to fail in order to consider the replica unhealthy. The default value is 2.',
    }),
  ),
})

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const LabelSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'The key for this label.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of this label.' })),
}).annotate({ description: 'A label to apply to this replica pool.' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const MetadataItemSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'A metadata key.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A metadata value.' })),
}).annotate({
  description:
    'A Compute Engine metadata item, defined as a key:value pair. Identical to the metadata on the corresponding Compute Engine resource.',
})

export type MetadataItem = Schema.Schema.Type<typeof MetadataItemSchema>

export const MetadataSchema = Schema.Struct({
  fingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the metadata. Required for updating the metadata entries for this instance.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(MetadataItemSchema).annotate({ description: 'A list of metadata items.' }),
  ),
}).annotate({
  description:
    'A Compute Engine metadata entry. Identical to the metadata on the corresponding Compute Engine resource.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const NetworkInterfaceSchema = Schema.Struct({
  accessConfigs: Schema.optionalKey(
    Schema.Array(AccessConfigSchema).annotate({
      description:
        'An array of configurations for this interface. This specifies how this interface is configured to interact with other network services.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name the Network resource to which this interface applies.',
    }),
  ),
  networkIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional IPV4 internal network address to assign to the instance for this network interface.',
    }),
  ),
}).annotate({
  description:
    'A Compute Engine NetworkInterface resource. Identical to the NetworkInterface on the corresponding Compute Engine resource.',
})

export type NetworkInterface = Schema.Schema.Type<typeof NetworkInterfaceSchema>

export const NewDiskInitializeParamsSchema = Schema.Struct({
  diskSizeGb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of the created disk in gigabytes.' }),
  ),
  diskType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the disk type resource describing which disk type to use to create the disk. For example 'pd-ssd' or 'pd-standard'. Default is 'pd-standard'",
    }),
  ),
  sourceImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name or fully-qualified URL of a source image to use to create this disk. If you provide a name of the source image, Replica Pool will look for an image with that name in your project. If you are specifying an image provided by Compute Engine, you will need to provide the full URL with the correct project, such as:\nhttp://www.googleapis.com/compute/v1/projects/debian-cloud/ global/images/debian-wheezy-7-vYYYYMMDD',
    }),
  ),
}).annotate({ description: 'Initialization parameters for creating a new disk.' })

export type NewDiskInitializeParams = Schema.Schema.Type<typeof NewDiskInitializeParamsSchema>

export const NewDiskSchema = Schema.Struct({
  attachment: Schema.optionalKey(
    DiskAttachmentSchema.annotate({ description: 'How the disk will be attached to the Replica.' }),
  ),
  autoDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, then this disk will be deleted when the instance is deleted. The default value is true.',
    }),
  ),
  boot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, indicates that this is the root persistent disk.',
    }),
  ),
  initializeParams: Schema.optionalKey(
    NewDiskInitializeParamsSchema.annotate({
      description:
        'Create the new disk using these parameters. The name of the disk will be <instance_name>-<four_random_charactersgt;.',
    }),
  ),
}).annotate({
  description:
    'A Persistent Disk resource that will be created and attached to each Replica in the Pool. Each Replica will have a unique persistent disk that is created and attached to that Replica in READ_WRITE mode.',
})

export type NewDisk = Schema.Schema.Type<typeof NewDiskSchema>

export const ServiceAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The service account email address, for example: 123845678986@project.gserviceaccount.com',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of OAuth2 scopes to obtain for the service account, for example: https://www.googleapis.com/auth/devstorage.full_control',
    }),
  ),
}).annotate({
  description: 'A Compute Engine service account, identical to the Compute Engine resource.',
})

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const TagSchema = Schema.Struct({
  fingerPrint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fingerprint of the tag. Required for updating the list of tags.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Items contained in this tag.' }),
  ),
}).annotate({
  description:
    'A Compute Engine Instance tag, identical to the tags on the corresponding Compute Engine Instance resource.',
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const VmParamsSchema = Schema.Struct({
  baseInstanceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Please use baseInstanceName instead.' }),
  ),
  canIpForward: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enables IP Forwarding, which allows this instance to receive packets destined for a different IP address, and send packets with a different source IP. See IP Forwarding for more information.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional textual description of the instance.' }),
  ),
  disksToAttach: Schema.optionalKey(
    Schema.Array(ExistingDiskSchema).annotate({
      description:
        'A list of existing Persistent Disk resources to attach to each replica in the pool. Each disk will be attached in read-only mode to every replica.',
    }),
  ),
  disksToCreate: Schema.optionalKey(
    Schema.Array(NewDiskSchema).annotate({
      description:
        'A list of Disk resources to create and attach to each Replica in the Pool. Currently, you can only define one disk and it must be a root persistent disk. Note that Replica Pool will create a root persistent disk for each replica.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The machine type for this instance. The resource name (e.g. n1-standard-1).',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description: 'The metadata key/value pairs assigned to this instance.',
    }),
  ),
  networkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterfaceSchema).annotate({
      description:
        'A list of network interfaces for the instance. Currently only one interface is supported by Google Compute Engine, ONE_TO_ONE_NAT.',
    }),
  ),
  onHostMaintenance: Schema.optionalKey(Schema.String),
  serviceAccounts: Schema.optionalKey(
    Schema.Array(ServiceAccountSchema).annotate({
      description: 'A list of Service Accounts to enable for this instance.',
    }),
  ),
  tags: Schema.optionalKey(
    TagSchema.annotate({
      description:
        'A list of tags to apply to the Google Compute Engine instance to identify resources.',
    }),
  ),
}).annotate({
  description:
    'Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.',
})

export type VmParams = Schema.Schema.Type<typeof VmParamsSchema>

export const TemplateSchema = Schema.Struct({
  action: Schema.optionalKey(
    ActionSchema.annotate({
      description:
        'An action to run during initialization of your replicas. An action is run as shell commands which are executed one after the other in the same bash shell, so any state established by one command is inherited by later commands.',
    }),
  ),
  healthChecks: Schema.optionalKey(
    Schema.Array(HealthCheckSchema).annotate({
      description:
        'A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.',
    }),
  ),
  vmParams: Schema.optionalKey(
    VmParamsSchema.annotate({
      description:
        'The virtual machine parameters to use for creating replicas. You can define settings such as the machine type and the image of replicas in this pool. This is required if replica type is SMART_VM.',
    }),
  ),
}).annotate({ description: 'The template used for creating replicas in the pool.' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const PoolSchema = Schema.Struct({
  autoRestart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether replicas in this pool should be restarted if they experience a failure. The default value is true.',
    }),
  ),
  baseInstanceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.',
    }),
  ),
  currentNumReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '[Output Only] The current number of replicas in the pool.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description of the replica pool.' }),
  ),
  healthChecks: Schema.optionalKey(
    Schema.Array(HealthCheckSchema).annotate({
      description: 'Deprecated. Please use template[].healthChecks instead.',
    }),
  ),
  initialNumReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description:
        'A list of labels to attach to this replica pool and all created virtual machines in this replica pool.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.',
    }),
  ),
  numReplicas: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Deprecated! Use initial_num_replicas instead.',
    }),
  ),
  resourceViews: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of resource views that should be updated with all the replicas that are managed by this pool.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output Only] A self-link to the replica pool.' }),
  ),
  targetPool: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated, please use target_pools instead.' }),
  ),
  targetPools: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.',
    }),
  ),
  template: Schema.optionalKey(
    TemplateSchema.annotate({
      description:
        'The template to use when creating replicas in this pool. This template is used during initial instance creation of the pool, when growing the pool in size, or when a replica restarts.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated! Do not set.' })),
})

export type Pool = Schema.Schema.Type<typeof PoolSchema>

export const PoolsDeleteRequestSchema = Schema.Struct({
  abandonInstances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
    }),
  ),
})

export type PoolsDeleteRequest = Schema.Schema.Type<typeof PoolsDeleteRequestSchema>

export const PoolsListResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String),
  resources: Schema.optionalKey(Schema.Array(PoolSchema)),
})

export type PoolsListResponse = Schema.Schema.Type<typeof PoolsListResponseSchema>

export const ReplicaStatusSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Output Only] Human-readable details about the current state of the replica',
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output Only] The state of the Replica.' }),
  ),
  templateVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Output Only] The template used to build the replica.',
    }),
  ),
  vmLink: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Output Only] Link to the virtual machine that this Replica represents.',
    }),
  ),
  vmStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The time that this Replica got to the RUNNING state, in RFC 3339 format. If the start time is unknown, UNKNOWN is returned.',
    }),
  ),
}).annotate({ description: 'The current status of a Replica.' })

export type ReplicaStatus = Schema.Schema.Type<typeof ReplicaStatusSchema>

export const ReplicaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output Only] The name of the Replica object.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output Only] The self-link of the Replica.' }),
  ),
  status: Schema.optionalKey(
    ReplicaStatusSchema.annotate({
      description: '[Output Only] Last known status of the Replica.',
    }),
  ),
}).annotate({
  description:
    'An individual Replica within a Pool. Replicas are automatically created by the replica pool, using the template provided by the user. You cannot directly create replicas.',
})

export type Replica = Schema.Schema.Type<typeof ReplicaSchema>

export const ReplicasDeleteRequestSchema = Schema.Struct({
  abandonInstance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.',
    }),
  ),
})

export type ReplicasDeleteRequest = Schema.Schema.Type<typeof ReplicasDeleteRequestSchema>

export const ReplicasListResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String),
  resources: Schema.optionalKey(Schema.Array(ReplicaSchema)),
})

export type ReplicasListResponse = Schema.Schema.Type<typeof ReplicasListResponseSchema>

export const AltParamsSchema = Schema.Literal('json').pipe(
  Schema.withDecodingDefaultType(Effect.succeed('json')),
)
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProjectNameZonesZonePoolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PoolSchema),
})

export const getProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProjectNameZonesZonePoolsPoolNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PoolsDeleteRequestSchema),
})

export const getProjectNameZonesZonePoolsPoolNameReplicasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectName: Schema.String,
      zone: Schema.String,
      poolName: Schema.String,
      replicaName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectName: Schema.String,
      zone: Schema.String,
      poolName: Schema.String,
      replicaName: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReplicasDeleteRequestSchema),
})

export const postProjectNameZonesZonePoolsPoolNameReplicasReplicaNameRestartHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectName: Schema.String,
        zone: Schema.String,
        poolName: Schema.String,
        replicaName: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  },
)

export const postProjectNameZonesZonePoolsPoolNameResizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      numReplicas: Schema.optionalKey(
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
    }),
  ),
})

export const postProjectNameZonesZonePoolsPoolNameUpdateTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateSchema),
})
