import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessConfigSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of this access configuration.' })),
    natIp: Type.Optional(
      Type.String({ description: 'An external IP address associated with this instance.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of this access configuration file. Currently only ONE_TO_ONE_NAT is supported.',
      }),
    ),
  },
  {
    ref: 'AccessConfig',
    description:
      'A Compute Engine network accessConfig. Identical to the accessConfig on corresponding Compute Engine resource.',
  },
)

export type AccessConfig = Static<typeof AccessConfigSchema>

export const EnvVariableSchema = Type.Object(
  {
    hidden: Type.Optional(Type.Boolean({ description: 'Deprecated, do not use.' })),
    name: Type.Optional(Type.String({ description: 'The name of the environment variable.' })),
    value: Type.Optional(Type.String({ description: 'The value of the variable.' })),
  },
  { ref: 'EnvVariable', description: 'An environment variable to set for an action.' },
)

export type EnvVariable = Static<typeof EnvVariableSchema>

export const ActionSchema = Type.Object(
  {
    commands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of commands to run, one per line. If any command fails, the whole action is considered a failure and no further actions are run. This also marks the virtual machine or replica as a failure.',
      }),
    ),
    envVariables: Type.Optional(
      Type.Array(EnvVariableSchema, {
        description: 'A list of environment variables to use for the commands in this action.',
      }),
    ),
    timeoutMilliSeconds: Type.Optional(
      Type.Integer({
        description:
          "If an action's commands on a particular replica do not finish in the specified timeoutMilliSeconds, the replica is considered to be in a FAILING state. No efforts are made to stop any processes that were spawned or created as the result of running the action's commands. The default is the max allowed value, 1 hour (i.e. 3600000 milliseconds).",
      }),
    ),
  },
  {
    ref: 'Action',
    description: 'An action that gets executed during initialization of the replicas.',
  },
)

export type Action = Static<typeof ActionSchema>

export const DiskAttachmentSchema = Type.Object(
  {
    deviceName: Type.Optional(Type.String({ description: 'The device name of this disk.' })),
    index: Type.Optional(
      Type.Integer({
        description:
          'A zero-based index to assign to this disk, where 0 is reserved for the boot disk. If not specified, this is assigned by the server.',
      }),
    ),
  },
  { ref: 'DiskAttachment', description: 'Specifies how to attach a disk to a Replica.' },
)

export type DiskAttachment = Static<typeof DiskAttachmentSchema>

export const ExistingDiskSchema = Type.Object(
  {
    attachment: Type.Optional(DiskAttachmentSchema),
    source: Type.Optional(
      Type.String({
        description:
          'The name of the Persistent Disk resource. The Persistent Disk resource must be in the same zone as the Pool.',
      }),
    ),
  },
  {
    ref: 'ExistingDisk',
    description:
      'A pre-existing persistent disk that will be attached to every Replica in the Pool in READ_ONLY mode.',
  },
)

export type ExistingDisk = Static<typeof ExistingDiskSchema>

export const HealthCheckSchema = Type.Object(
  {
    checkIntervalSec: Type.Optional(
      Type.Integer({
        description:
          'How often (in seconds) to make HTTP requests for this healthcheck. The default value is 5 seconds.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description for this health check.' }),
    ),
    healthyThreshold: Type.Optional(
      Type.Integer({
        description:
          'The number of consecutive health check requests that need to succeed before the replica is considered healthy again. The default value is 2.',
      }),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'The value of the host header in the HTTP health check request. If left empty (default value), the localhost IP 127.0.0.1 will be used.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of this health check.' })),
    path: Type.Optional(
      Type.String({
        description:
          'The localhost request path to send this health check, in the format /path/to/use. For example, /healthcheck.',
      }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'The TCP port for the health check requests.' }),
    ),
    timeoutSec: Type.Optional(
      Type.Integer({
        description:
          'How long (in seconds) to wait before a timeout failure for this healthcheck. The default value is 5 seconds.',
      }),
    ),
    unhealthyThreshold: Type.Optional(
      Type.Integer({
        description:
          'The number of consecutive health check requests that need to fail in order to consider the replica unhealthy. The default value is 2.',
      }),
    ),
  },
  { ref: 'HealthCheck' },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const LabelSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key for this label.' })),
    value: Type.Optional(Type.String({ description: 'The value of this label.' })),
  },
  { ref: 'Label', description: 'A label to apply to this replica pool.' },
)

export type Label = Static<typeof LabelSchema>

export const MetadataItemSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'A metadata key.' })),
    value: Type.Optional(Type.String({ description: 'A metadata value.' })),
  },
  {
    ref: 'MetadataItem',
    description:
      'A Compute Engine metadata item, defined as a key:value pair. Identical to the metadata on the corresponding Compute Engine resource.',
  },
)

export type MetadataItem = Static<typeof MetadataItemSchema>

export const MetadataSchema = Type.Object(
  {
    fingerPrint: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the metadata. Required for updating the metadata entries for this instance.',
      }),
    ),
    items: Type.Optional(
      Type.Array(MetadataItemSchema, { description: 'A list of metadata items.' }),
    ),
  },
  {
    ref: 'Metadata',
    description:
      'A Compute Engine metadata entry. Identical to the metadata on the corresponding Compute Engine resource.',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    accessConfigs: Type.Optional(
      Type.Array(AccessConfigSchema, {
        description:
          'An array of configurations for this interface. This specifies how this interface is configured to interact with other network services.',
      }),
    ),
    network: Type.Optional(
      Type.String({ description: 'Name the Network resource to which this interface applies.' }),
    ),
    networkIp: Type.Optional(
      Type.String({
        description:
          'An optional IPV4 internal network address to assign to the instance for this network interface.',
      }),
    ),
  },
  {
    ref: 'NetworkInterface',
    description:
      'A Compute Engine NetworkInterface resource. Identical to the NetworkInterface on the corresponding Compute Engine resource.',
  },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NewDiskInitializeParamsSchema = Type.Object(
  {
    diskSizeGb: Type.Optional(
      Type.String({ description: 'The size of the created disk in gigabytes.' }),
    ),
    diskType: Type.Optional(
      Type.String({
        description:
          "Name of the disk type resource describing which disk type to use to create the disk. For example 'pd-ssd' or 'pd-standard'. Default is 'pd-standard'",
      }),
    ),
    sourceImage: Type.Optional(
      Type.String({
        description:
          'The name or fully-qualified URL of a source image to use to create this disk. If you provide a name of the source image, Replica Pool will look for an image with that name in your project. If you are specifying an image provided by Compute Engine, you will need to provide the full URL with the correct project, such as:\nhttp://www.googleapis.com/compute/v1/projects/debian-cloud/ global/images/debian-wheezy-7-vYYYYMMDD',
      }),
    ),
  },
  {
    ref: 'NewDiskInitializeParams',
    description: 'Initialization parameters for creating a new disk.',
  },
)

export type NewDiskInitializeParams = Static<typeof NewDiskInitializeParamsSchema>

export const NewDiskSchema = Type.Object(
  {
    attachment: Type.Optional(DiskAttachmentSchema),
    autoDelete: Type.Optional(
      Type.Boolean({
        description:
          'If true, then this disk will be deleted when the instance is deleted. The default value is true.',
      }),
    ),
    boot: Type.Optional(
      Type.Boolean({ description: 'If true, indicates that this is the root persistent disk.' }),
    ),
    initializeParams: Type.Optional(NewDiskInitializeParamsSchema),
  },
  {
    ref: 'NewDisk',
    description:
      'A Persistent Disk resource that will be created and attached to each Replica in the Pool. Each Replica will have a unique persistent disk that is created and attached to that Replica in READ_WRITE mode.',
  },
)

export type NewDisk = Static<typeof NewDiskSchema>

export const ServiceAccountSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'The service account email address, for example: 123845678986@project.gserviceaccount.com',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of OAuth2 scopes to obtain for the service account, for example: https://www.googleapis.com/auth/devstorage.full_control',
      }),
    ),
  },
  {
    ref: 'ServiceAccount',
    description: 'A Compute Engine service account, identical to the Compute Engine resource.',
  },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const TagSchema = Type.Object(
  {
    fingerPrint: Type.Optional(
      Type.String({
        description: 'The fingerprint of the tag. Required for updating the list of tags.',
      }),
    ),
    items: Type.Optional(
      Type.Array(Type.String(), { description: 'Items contained in this tag.' }),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A Compute Engine Instance tag, identical to the tags on the corresponding Compute Engine Instance resource.',
  },
)

export type Tag = Static<typeof TagSchema>

export const VmParamsSchema = Type.Object(
  {
    baseInstanceName: Type.Optional(
      Type.String({ description: 'Deprecated. Please use baseInstanceName instead.' }),
    ),
    canIpForward: Type.Optional(
      Type.Boolean({
        description:
          'Enables IP Forwarding, which allows this instance to receive packets destined for a different IP address, and send packets with a different source IP. See IP Forwarding for more information.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional textual description of the instance.' }),
    ),
    disksToAttach: Type.Optional(
      Type.Array(ExistingDiskSchema, {
        description:
          'A list of existing Persistent Disk resources to attach to each replica in the pool. Each disk will be attached in read-only mode to every replica.',
      }),
    ),
    disksToCreate: Type.Optional(
      Type.Array(NewDiskSchema, {
        description:
          'A list of Disk resources to create and attach to each Replica in the Pool. Currently, you can only define one disk and it must be a root persistent disk. Note that Replica Pool will create a root persistent disk for each replica.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description: 'The machine type for this instance. The resource name (e.g. n1-standard-1).',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    networkInterfaces: Type.Optional(
      Type.Array(NetworkInterfaceSchema, {
        description:
          'A list of network interfaces for the instance. Currently only one interface is supported by Google Compute Engine, ONE_TO_ONE_NAT.',
      }),
    ),
    onHostMaintenance: Type.Optional(Type.String()),
    serviceAccounts: Type.Optional(
      Type.Array(ServiceAccountSchema, {
        description: 'A list of Service Accounts to enable for this instance.',
      }),
    ),
    tags: Type.Optional(TagSchema),
  },
  {
    ref: 'VmParams',
    description:
      'Parameters for creating a Compute Engine Instance resource. Most fields are identical to the corresponding Compute Engine resource.',
  },
)

export type VmParams = Static<typeof VmParamsSchema>

export const TemplateSchema = Type.Object(
  {
    action: Type.Optional(ActionSchema),
    healthChecks: Type.Optional(
      Type.Array(HealthCheckSchema, {
        description:
          'A list of HTTP Health Checks to configure for this replica pool and all virtual machines in this replica pool.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'A free-form string describing the version of this template. You can provide any versioning string you would like. For example, version1 or template-v1.',
      }),
    ),
    vmParams: Type.Optional(VmParamsSchema),
  },
  { ref: 'Template', description: 'The template used for creating replicas in the pool.' },
)

export type Template = Static<typeof TemplateSchema>

export const PoolSchema = Type.Object(
  {
    autoRestart: Type.Optional(
      Type.Boolean({
        description:
          'Whether replicas in this pool should be restarted if they experience a failure. The default value is true.',
      }),
    ),
    baseInstanceName: Type.Optional(
      Type.String({
        description:
          'The base instance name to use for the replicas in this pool. This must match the regex [a-z]([-a-z0-9]*[a-z0-9])?. If specified, the instances in this replica pool will be named in the format <base-instance-name>-<ID>. The <ID> postfix will be a four character alphanumeric identifier generated by the service.\n\nIf this is not specified by the user, a random base instance name is generated by the service.',
      }),
    ),
    currentNumReplicas: Type.Optional(
      Type.Integer({ description: '[Output Only] The current number of replicas in the pool.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional description of the replica pool.' }),
    ),
    healthChecks: Type.Optional(
      Type.Array(HealthCheckSchema, {
        description: 'Deprecated. Please use template[].healthChecks instead.',
      }),
    ),
    initialNumReplicas: Type.Optional(
      Type.Integer({
        description:
          'The initial number of replicas this pool should have. You must provide a value greater than or equal to 0.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description:
          'A list of labels to attach to this replica pool and all created virtual machines in this replica pool.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the replica pool. Must follow the regex [a-z]([-a-z0-9]*[a-z0-9])? and be 1-28 characters long.',
      }),
    ),
    numReplicas: Type.Optional(
      Type.Integer({ description: 'Deprecated! Use initial_num_replicas instead.' }),
    ),
    resourceViews: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of resource views that should be updated with all the replicas that are managed by this pool.',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: '[Output Only] A self-link to the replica pool.' }),
    ),
    targetPool: Type.Optional(
      Type.String({ description: 'Deprecated, please use target_pools instead.' }),
    ),
    targetPools: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of target pools to update with the replicas that are managed by this pool. If specified, the replicas in this replica pool will be added to the specified target pools for load balancing purposes. The replica pool must live in the same region as the specified target pools. These values must be the target pool resource names, and not fully qualified URLs.',
      }),
    ),
    template: Type.Optional(TemplateSchema),
    type: Type.Optional(Type.String({ description: 'Deprecated! Do not set.' })),
  },
  { ref: 'Pool' },
)

export type Pool = Static<typeof PoolSchema>

export const PoolsDeleteRequestSchema = Type.Object(
  {
    abandonInstances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "If there are instances you would like to keep, you can specify them here. These instances won't be deleted, but the associated replica objects will be removed.",
      }),
    ),
  },
  { ref: 'PoolsDeleteRequest' },
)

export type PoolsDeleteRequest = Static<typeof PoolsDeleteRequestSchema>

export const PoolsListResponseSchema = Type.Object(
  { nextPageToken: Type.Optional(Type.String()), resources: Type.Optional(Type.Array(PoolSchema)) },
  { ref: 'PoolsListResponse' },
)

export type PoolsListResponse = Static<typeof PoolsListResponseSchema>

export const ReplicaStatusSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description: '[Output Only] Human-readable details about the current state of the replica',
      }),
    ),
    state: Type.Optional(Type.String({ description: '[Output Only] The state of the Replica.' })),
    templateVersion: Type.Optional(
      Type.String({ description: '[Output Only] The template used to build the replica.' }),
    ),
    vmLink: Type.Optional(
      Type.String({
        description: '[Output Only] Link to the virtual machine that this Replica represents.',
      }),
    ),
    vmStartTime: Type.Optional(
      Type.String({
        description:
          '[Output Only] The time that this Replica got to the RUNNING state, in RFC 3339 format. If the start time is unknown, UNKNOWN is returned.',
      }),
    ),
  },
  { ref: 'ReplicaStatus', description: 'The current status of a Replica.' },
)

export type ReplicaStatus = Static<typeof ReplicaStatusSchema>

export const ReplicaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: '[Output Only] The name of the Replica object.' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: '[Output Only] The self-link of the Replica.' }),
    ),
    status: Type.Optional(ReplicaStatusSchema),
  },
  {
    ref: 'Replica',
    description:
      'An individual Replica within a Pool. Replicas are automatically created by the replica pool, using the template provided by the user. You cannot directly create replicas.',
  },
)

export type Replica = Static<typeof ReplicaSchema>

export const ReplicasDeleteRequestSchema = Type.Object(
  {
    abandonInstance: Type.Optional(
      Type.Boolean({
        description:
          'Whether the instance resource represented by this replica should be deleted or abandoned. If abandoned, the replica will be deleted but the virtual machine instance will remain. By default, this is set to false and the instance will be deleted along with the replica.',
      }),
    ),
  },
  { ref: 'ReplicasDeleteRequest' },
)

export type ReplicasDeleteRequest = Static<typeof ReplicasDeleteRequestSchema>

export const ReplicasListResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String()),
    resources: Type.Optional(Type.Array(ReplicaSchema)),
  },
  { ref: 'ReplicasListResponse' },
)

export type ReplicasListResponse = Static<typeof ReplicasListResponseSchema>

export const AltParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Literal('json', { default: 'json' }))),
)
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
