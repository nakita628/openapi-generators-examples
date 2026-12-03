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

export const AccessKeyCredentialsSchema = Type.Object(
  {
    accessKeyId: Type.Optional(Type.String({ description: 'AWS access key ID.' })),
    secretAccessKey: Type.Optional(
      Type.String({ description: 'Input only. AWS secret access key.' }),
    ),
    sessionToken: Type.Optional(
      Type.String({
        description:
          'Input only. AWS session token. Used only when AWS security token service (STS) is responsible for creating the temporary credentials.',
      }),
    ),
  },
  {
    ref: 'AccessKeyCredentials',
    description: 'Message describing AWS Credentials using access key id and secret.',
  },
)

export type AccessKeyCredentials = Static<typeof AccessKeyCredentialsSchema>

export const AdaptingOSStepSchema = Type.Object(
  {},
  { ref: 'AdaptingOSStep', description: 'AdaptingOSStep contains specific step details.' },
)

export type AdaptingOSStep = Static<typeof AdaptingOSStepSchema>

export const AddGroupMigrationRequestSchema = Type.Object(
  {
    migratingVm: Type.Optional(
      Type.String({ description: 'The full path name of the MigratingVm to add.' }),
    ),
  },
  {
    ref: 'AddGroupMigrationRequest',
    description: "Request message for 'AddGroupMigration' request.",
  },
)

export type AddGroupMigrationRequest = Static<typeof AddGroupMigrationRequestSchema>

export const ApplianceVersionSchema = Type.Object(
  {
    critical: Type.Optional(
      Type.Boolean({
        description: "Determine whether it's critical to upgrade the appliance to this version.",
      }),
    ),
    releaseNotesUri: Type.Optional(
      Type.String({ description: 'Link to a page that contains the version release notes.' }),
    ),
    uri: Type.Optional(Type.String({ description: 'A link for downloading the version.' })),
    version: Type.Optional(Type.String({ description: 'The appliance version.' })),
  },
  { ref: 'ApplianceVersion', description: 'Describes an appliance version.' },
)

export type ApplianceVersion = Static<typeof ApplianceVersionSchema>

export const AppliedLicenseSchema = Type.Object(
  {
    osLicense: Type.Optional(
      Type.String({ description: "The OS license returned from the adaptation module's report." }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('NONE'),
          Type.Literal('PAYG'),
          Type.Literal('BYOL'),
        ],
        { description: 'The license type that was used in OS adaptation.' },
      ),
    ),
  },
  {
    ref: 'AppliedLicense',
    description: 'AppliedLicense holds the license data returned by adaptation module report.',
  },
)

export type AppliedLicense = Static<typeof AppliedLicenseSchema>

export const AvailableUpdatesSchema = Type.Object(
  {
    inPlaceUpdate: Type.Optional(ApplianceVersionSchema),
    newDeployableAppliance: Type.Optional(ApplianceVersionSchema),
  },
  {
    ref: 'AvailableUpdates',
    description: 'Holds informatiom about the available versions for upgrade.',
  },
)

export type AvailableUpdates = Static<typeof AvailableUpdatesSchema>

export const AwsSecurityGroupSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The AWS security group id.' })),
    name: Type.Optional(Type.String({ description: 'The AWS security group name.' })),
  },
  {
    ref: 'AwsSecurityGroup',
    description: 'AwsSecurityGroup describes a security group of an AWS VM.',
  },
)

export type AwsSecurityGroup = Static<typeof AwsSecurityGroupSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key of tag.' })),
    value: Type.Optional(Type.String({ description: 'Value of tag.' })),
  },
  { ref: 'Tag', description: 'Tag is an AWS tag representation.' },
)

export type Tag = Static<typeof TagSchema>

export const AwsSourceDetailsSchema = Type.Object(
  {
    accessKeyCreds: Type.Optional(AccessKeyCredentialsSchema),
    awsRegion: Type.Optional(
      Type.String({
        description: 'Immutable. The AWS region that the source VMs will be migrated from.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    inventorySecurityGroupNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'AWS security group names to limit the scope of the source inventory.',
      }),
    ),
    inventoryTagList: Type.Optional(
      Type.Array(TagSchema, {
        description: 'AWS resource tags to limit the scope of the source inventory.',
      }),
    ),
    migrationResourcesUserTags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User specified tags to add to every M2VM generated resource in AWS. These tags will be set in addition to the default tags that are set as part of the migration process. The tags must not begin with the reserved prefix `m2vm`.',
      }),
    ),
    publicIp: Type.Optional(
      Type.String({
        description:
          "Output only. The source's public IP. All communication initiated by this source will originate from this IP.",
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('FAILED'),
          Type.Literal('ACTIVE'),
        ],
        {
          description: 'Output only. State of the source as determined by the health check.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'AwsSourceDetails',
    description:
      'AwsSourceDetails message describes a specific source details for the AWS source type.',
  },
)

export type AwsSourceDetails = Static<typeof AwsSourceDetailsSchema>

export const AwsSourceVmDetailsSchema = Type.Object(
  {
    committedStorageBytes: Type.Optional(
      Type.String({ description: 'The total size of the disks being migrated in bytes.' }),
    ),
    firmware: Type.Optional(
      Type.Union(
        [Type.Literal('FIRMWARE_UNSPECIFIED'), Type.Literal('EFI'), Type.Literal('BIOS')],
        { description: 'The firmware type of the source VM.' },
      ),
    ),
  },
  { ref: 'AwsSourceVmDetails', description: 'Represent the source AWS VM details.' },
)

export type AwsSourceVmDetails = Static<typeof AwsSourceVmDetailsSchema>

export const AwsVmDetailsSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union(
        [
          Type.Literal('VM_ARCHITECTURE_UNSPECIFIED'),
          Type.Literal('I386'),
          Type.Literal('X86_64'),
          Type.Literal('ARM64'),
          Type.Literal('X86_64_MAC'),
        ],
        { description: 'The CPU architecture.' },
      ),
    ),
    bootOption: Type.Optional(
      Type.Union(
        [Type.Literal('BOOT_OPTION_UNSPECIFIED'), Type.Literal('EFI'), Type.Literal('BIOS')],
        { description: 'The VM Boot Option.' },
      ),
    ),
    committedStorageMb: Type.Optional(
      Type.String({ description: 'The total size of the storage allocated to the VM in MB.' }),
    ),
    cpuCount: Type.Optional(Type.Integer({ description: 'The number of cpus the VM has.' })),
    diskCount: Type.Optional(Type.Integer({ description: 'The number of disks the VM has.' })),
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the VM. Note that this value is not necessarily unique.',
      }),
    ),
    instanceType: Type.Optional(Type.String({ description: 'The instance type of the VM.' })),
    memoryMb: Type.Optional(Type.Integer({ description: 'The memory size of the VM in MB.' })),
    osDescription: Type.Optional(Type.String({ description: "The VM's OS." })),
    powerState: Type.Optional(
      Type.Union(
        [
          Type.Literal('POWER_STATE_UNSPECIFIED'),
          Type.Literal('ON'),
          Type.Literal('OFF'),
          Type.Literal('SUSPENDED'),
          Type.Literal('PENDING'),
        ],
        {
          description: 'Output only. The power state of the VM at the moment list was taken.',
          readOnly: true,
        },
      ),
    ),
    securityGroups: Type.Optional(
      Type.Array(AwsSecurityGroupSchema, { description: 'The security groups the VM belongs to.' }),
    ),
    sourceDescription: Type.Optional(
      Type.String({
        description: "The descriptive name of the AWS's source this VM is connected to.",
      }),
    ),
    sourceId: Type.Optional(
      Type.String({ description: "The id of the AWS's source this VM is connected to." }),
    ),
    tags: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The tags of the VM.' }),
    ),
    virtualizationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('VM_VIRTUALIZATION_TYPE_UNSPECIFIED'),
          Type.Literal('HVM'),
          Type.Literal('PARAVIRTUAL'),
        ],
        { description: 'The virtualization type.' },
      ),
    ),
    vmId: Type.Optional(Type.String({ description: 'The VM ID in AWS.' })),
    vpcId: Type.Optional(Type.String({ description: 'The VPC ID the VM belongs to.' })),
    zone: Type.Optional(Type.String({ description: 'The AWS zone of the VM.' })),
  },
  { ref: 'AwsVmDetails', description: 'AwsVmDetails describes a VM in AWS.' },
)

export type AwsVmDetails = Static<typeof AwsVmDetailsSchema>

export const AwsVmsDetailsSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(AwsVmDetailsSchema, { description: 'The details of the AWS VMs.' }),
    ),
  },
  { ref: 'AwsVmsDetails', description: 'AWSVmsDetails describes VMs in AWS.' },
)

export type AwsVmsDetails = Static<typeof AwsVmsDetailsSchema>

export const CancelCloneJobRequestSchema = Type.Object(
  {},
  { ref: 'CancelCloneJobRequest', description: "Request message for 'CancelCloneJob' request." },
)

export type CancelCloneJobRequest = Static<typeof CancelCloneJobRequestSchema>

export const CancelCutoverJobRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelCutoverJobRequest',
    description: "Request message for 'CancelCutoverJob' request.",
  },
)

export type CancelCutoverJobRequest = Static<typeof CancelCutoverJobRequestSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const SchedulingNodeAffinitySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The label key of Node resource to reference.' }),
    ),
    operator: Type.Optional(
      Type.Union(
        [Type.Literal('OPERATOR_UNSPECIFIED'), Type.Literal('IN'), Type.Literal('NOT_IN')],
        {
          description:
            'The operator to use for the node resources specified in the `values` parameter.',
        },
      ),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Corresponds to the label values of Node resource.',
      }),
    ),
  },
  {
    ref: 'SchedulingNodeAffinity',
    description:
      'Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled. Based on https://cloud.google.com/compute/docs/reference/rest/v1/instances/setScheduling',
  },
)

export type SchedulingNodeAffinity = Static<typeof SchedulingNodeAffinitySchema>

export const ComputeSchedulingSchema = Type.Object(
  {
    automaticRestart: Type.Optional(Type.Boolean()),
    minNodeCpus: Type.Optional(
      Type.Integer({
        description:
          'The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node. Ignored if no node_affinites are configured.',
      }),
    ),
    nodeAffinities: Type.Optional(
      Type.Array(SchedulingNodeAffinitySchema, {
        description:
          'A set of node affinity and anti-affinity configurations for sole tenant nodes.',
      }),
    ),
    onHostMaintenance: Type.Optional(
      Type.Union(
        [
          Type.Literal('ON_HOST_MAINTENANCE_UNSPECIFIED'),
          Type.Literal('TERMINATE'),
          Type.Literal('MIGRATE'),
        ],
        {
          description:
            'How the instance should behave when the host machine undergoes maintenance that may temporarily impact instance performance.',
        },
      ),
    ),
    restartType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESTART_TYPE_UNSPECIFIED'),
          Type.Literal('AUTOMATIC_RESTART'),
          Type.Literal('NO_AUTOMATIC_RESTART'),
        ],
        {
          description:
            'Whether the Instance should be automatically restarted whenever it is terminated by Compute Engine (not terminated by user). This configuration is identical to `automaticRestart` field in Compute Engine create instance under scheduling. It was changed to an enum (instead of a boolean) to match the default value in Compute Engine which is automatic restart.',
        },
      ),
    ),
  },
  {
    ref: 'ComputeScheduling',
    description:
      'Scheduling information for VM on maintenance/restart behaviour and node allocation in sole tenant nodes.',
  },
)

export type ComputeScheduling = Static<typeof ComputeSchedulingSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    externalIp: Type.Optional(
      Type.String({ description: 'The external IP to define in the NIC.' }),
    ),
    internalIp: Type.Optional(
      Type.String({
        description:
          'The internal IP to define in the NIC. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
      }),
    ),
    network: Type.Optional(Type.String({ description: 'The network to connect the NIC to.' })),
    subnetwork: Type.Optional(
      Type.String({ description: 'The subnetwork to connect the NIC to.' }),
    ),
  },
  { ref: 'NetworkInterface', description: 'NetworkInterface represents a NIC of a VM.' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const ComputeEngineTargetDetailsSchema = Type.Object(
  {
    additionalLicenses: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional licenses to assign to the VM.' }),
    ),
    appliedLicense: Type.Optional(AppliedLicenseSchema),
    bootOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED'),
          Type.Literal('COMPUTE_ENGINE_BOOT_OPTION_EFI'),
          Type.Literal('COMPUTE_ENGINE_BOOT_OPTION_BIOS'),
        ],
        { description: 'The VM Boot Option, as set in the source vm.' },
      ),
    ),
    computeScheduling: Type.Optional(ComputeSchedulingSchema),
    diskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED'),
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_STANDARD'),
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_SSD'),
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_BALANCED'),
        ],
        { description: 'The disk type to use in the VM.' },
      ),
    ),
    hostname: Type.Optional(Type.String({ description: 'The hostname to assign to the VM.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of labels to associate with the VM.',
      }),
    ),
    licenseType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT'),
          Type.Literal('COMPUTE_ENGINE_LICENSE_TYPE_PAYG'),
          Type.Literal('COMPUTE_ENGINE_LICENSE_TYPE_BYOL'),
        ],
        { description: 'The license type to use in OS adaptation.' },
      ),
    ),
    machineType: Type.Optional(
      Type.String({ description: 'The machine type to create the VM with.' }),
    ),
    machineTypeSeries: Type.Optional(
      Type.String({ description: 'The machine type series to create the VM with.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The metadata key/value pairs to assign to the VM.',
      }),
    ),
    networkInterfaces: Type.Optional(
      Type.Array(NetworkInterfaceSchema, { description: 'List of NICs connected to this VM.' }),
    ),
    networkTags: Type.Optional(
      Type.Array(Type.String(), { description: 'A map of network tags to associate with the VM.' }),
    ),
    project: Type.Optional(
      Type.String({ description: 'The Google Cloud target project ID or project name.' }),
    ),
    secureBoot: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({ description: 'The service account to associate the VM with.' }),
    ),
    vmName: Type.Optional(Type.String({ description: 'The name of the VM to create.' })),
    zone: Type.Optional(Type.String({ description: 'The zone in which to create the VM.' })),
  },
  {
    ref: 'ComputeEngineTargetDetails',
    description:
      'ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.',
  },
)

export type ComputeEngineTargetDetails = Static<typeof ComputeEngineTargetDetailsSchema>

export const TargetVMDetailsSchema = Type.Object(
  {
    appliedLicense: Type.Optional(AppliedLicenseSchema),
    bootOption: Type.Optional(
      Type.Union(
        [Type.Literal('BOOT_OPTION_UNSPECIFIED'), Type.Literal('EFI'), Type.Literal('BIOS')],
        {
          description: 'Output only. The VM Boot Option, as set in the source vm.',
          readOnly: true,
        },
      ),
    ),
    computeScheduling: Type.Optional(ComputeSchedulingSchema),
    diskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISK_TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('BALANCED'),
          Type.Literal('SSD'),
        ],
        { description: 'The disk type to use in the VM.' },
      ),
    ),
    externalIp: Type.Optional(Type.String({ description: 'The external IP to define in the VM.' })),
    internalIp: Type.Optional(
      Type.String({
        description:
          'The internal IP to define in the VM. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of labels to associate with the VM.',
      }),
    ),
    licenseType: Type.Optional(
      Type.Union([Type.Literal('DEFAULT'), Type.Literal('PAYG'), Type.Literal('BYOL')], {
        description: 'The license type to use in OS adaptation.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({ description: 'The machine type to create the VM with.' }),
    ),
    machineTypeSeries: Type.Optional(
      Type.String({ description: 'The machine type series to create the VM with.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The metadata key/value pairs to assign to the VM.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the VM to create.' })),
    network: Type.Optional(Type.String({ description: 'The network to connect the VM to.' })),
    networkInterfaces: Type.Optional(
      Type.Array(NetworkInterfaceSchema, { description: 'List of NICs connected to this VM.' }),
    ),
    networkTags: Type.Optional(
      Type.Array(Type.String(), { description: 'A map of network tags to associate with the VM.' }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'Output only. The project in which to create the VM.',
        readOnly: true,
      }),
    ),
    secureBoot: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({ description: 'The service account to associate the VM with.' }),
    ),
    subnetwork: Type.Optional(Type.String({ description: 'The subnetwork to connect the VM to.' })),
    targetProject: Type.Optional(
      Type.String({
        description:
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
      }),
    ),
    zone: Type.Optional(Type.String({ description: 'The zone in which to create the VM.' })),
  },
  {
    ref: 'TargetVMDetails',
    description:
      'TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.',
  },
)

export type TargetVMDetails = Static<typeof TargetVMDetailsSchema>

export const InstantiatingMigratedVMStepSchema = Type.Object(
  {},
  {
    ref: 'InstantiatingMigratedVMStep',
    description: 'InstantiatingMigratedVMStep contains specific step details.',
  },
)

export type InstantiatingMigratedVMStep = Static<typeof InstantiatingMigratedVMStepSchema>

export const PreparingVMDisksStepSchema = Type.Object(
  {},
  {
    ref: 'PreparingVMDisksStep',
    description: 'PreparingVMDisksStep contains specific step details.',
  },
)

export type PreparingVMDisksStep = Static<typeof PreparingVMDisksStepSchema>

export const CloneStepSchema = Type.Object(
  {
    adaptingOs: Type.Optional(AdaptingOSStepSchema),
    endTime: Type.Optional(Type.String({ description: 'The time the step has ended.' })),
    instantiatingMigratedVm: Type.Optional(InstantiatingMigratedVMStepSchema),
    preparingVmDisks: Type.Optional(PreparingVMDisksStepSchema),
    startTime: Type.Optional(Type.String({ description: 'The time the step has started.' })),
  },
  { ref: 'CloneStep', description: 'CloneStep holds information about the clone step progress.' },
)

export type CloneStep = Static<typeof CloneStepSchema>

export const CloneJobSchema = Type.Object(
  {
    computeEngineTargetDetails: Type.Optional(ComputeEngineTargetDetailsSchema),
    computeEngineVmDetails: Type.Optional(TargetVMDetailsSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the clone job was ended.',
        readOnly: true,
      }),
    ),
    error: Type.Optional(StatusSchema),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the clone.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('CANCELLING'),
          Type.Literal('ADAPTING_OS'),
        ],
        { description: 'Output only. State of the clone job.', readOnly: true },
      ),
    ),
    stateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the state was last updated.',
        readOnly: true,
      }),
    ),
    steps: Type.Optional(
      Type.Array(CloneStepSchema, {
        description: 'Output only. The clone steps list representing its progress.',
        readOnly: true,
      }),
    ),
    targetDetails: Type.Optional(TargetVMDetailsSchema),
  },
  {
    ref: 'CloneJob',
    description:
      'CloneJob describes the process of creating a clone of a MigratingVM to the requested target based on the latest successful uploaded snapshots. While the migration cycles of a MigratingVm take place, it is possible to verify the uploaded VM can be started in the cloud, by creating a clone. The clone can be created without any downtime, and it is created using the latest snapshots which are already in the cloud. The cloneJob is only responsible for its work, not its products, which means once it is finished, it will never touch the instance it created. It will only delete it in case of the CloneJob being cancelled or upon failure to clone.',
  },
)

export type CloneJob = Static<typeof CloneJobSchema>

export const ComputeEngineTargetDefaultsSchema = Type.Object(
  {
    additionalLicenses: Type.Optional(
      Type.Array(Type.String(), { description: 'Additional licenses to assign to the VM.' }),
    ),
    appliedLicense: Type.Optional(AppliedLicenseSchema),
    bootOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED'),
          Type.Literal('COMPUTE_ENGINE_BOOT_OPTION_EFI'),
          Type.Literal('COMPUTE_ENGINE_BOOT_OPTION_BIOS'),
        ],
        {
          description: 'Output only. The VM Boot Option, as set in the source vm.',
          readOnly: true,
        },
      ),
    ),
    computeScheduling: Type.Optional(ComputeSchedulingSchema),
    diskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED'),
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_STANDARD'),
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_SSD'),
          Type.Literal('COMPUTE_ENGINE_DISK_TYPE_BALANCED'),
        ],
        { description: 'The disk type to use in the VM.' },
      ),
    ),
    hostname: Type.Optional(Type.String({ description: 'The hostname to assign to the VM.' })),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of labels to associate with the VM.',
      }),
    ),
    licenseType: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT'),
          Type.Literal('COMPUTE_ENGINE_LICENSE_TYPE_PAYG'),
          Type.Literal('COMPUTE_ENGINE_LICENSE_TYPE_BYOL'),
        ],
        { description: 'The license type to use in OS adaptation.' },
      ),
    ),
    machineType: Type.Optional(
      Type.String({ description: 'The machine type to create the VM with.' }),
    ),
    machineTypeSeries: Type.Optional(
      Type.String({ description: 'The machine type series to create the VM with.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The metadata key/value pairs to assign to the VM.',
      }),
    ),
    networkInterfaces: Type.Optional(
      Type.Array(NetworkInterfaceSchema, { description: 'List of NICs connected to this VM.' }),
    ),
    networkTags: Type.Optional(
      Type.Array(Type.String(), { description: 'A map of network tags to associate with the VM.' }),
    ),
    secureBoot: Type.Optional(
      Type.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({ description: 'The service account to associate the VM with.' }),
    ),
    targetProject: Type.Optional(
      Type.String({
        description:
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
      }),
    ),
    vmName: Type.Optional(Type.String({ description: 'The name of the VM to create.' })),
    zone: Type.Optional(Type.String({ description: 'The zone in which to create the VM.' })),
  },
  {
    ref: 'ComputeEngineTargetDefaults',
    description:
      'ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.',
  },
)

export type ComputeEngineTargetDefaults = Static<typeof ComputeEngineTargetDefaultsSchema>

export const CutoverForecastSchema = Type.Object(
  {
    estimatedCutoverJobDuration: Type.Optional(
      Type.String({
        description: 'Output only. Estimation of the CutoverJob duration.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CutoverForecast',
    description: 'CutoverForecast holds information about future CutoverJobs of a MigratingVm.',
  },
)

export type CutoverForecast = Static<typeof CutoverForecastSchema>

export const InitializingReplicationStepSchema = Type.Object(
  {},
  {
    ref: 'InitializingReplicationStep',
    description: 'InitializingReplicationStep contains specific step details.',
  },
)

export type InitializingReplicationStep = Static<typeof InitializingReplicationStepSchema>

export const PostProcessingStepSchema = Type.Object(
  {},
  { ref: 'PostProcessingStep', description: 'PostProcessingStep contains specific step details.' },
)

export type PostProcessingStep = Static<typeof PostProcessingStepSchema>

export const ReplicatingStepSchema = Type.Object(
  {
    lastThirtyMinutesAverageBytesPerSecond: Type.Optional(
      Type.String({
        description:
          'The source disks replication rate for the last 30 minutes in bytes per second.',
      }),
    ),
    lastTwoMinutesAverageBytesPerSecond: Type.Optional(
      Type.String({
        description:
          'The source disks replication rate for the last 2 minutes in bytes per second.',
      }),
    ),
    replicatedBytes: Type.Optional(Type.String({ description: 'Replicated bytes in the step.' })),
    totalBytes: Type.Optional(
      Type.String({ description: 'Total bytes to be handled in the step.' }),
    ),
  },
  { ref: 'ReplicatingStep', description: 'ReplicatingStep contains specific step details.' },
)

export type ReplicatingStep = Static<typeof ReplicatingStepSchema>

export const CycleStepSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'The time the cycle step has ended.' })),
    initializingReplication: Type.Optional(InitializingReplicationStepSchema),
    postProcessing: Type.Optional(PostProcessingStepSchema),
    replicating: Type.Optional(ReplicatingStepSchema),
    startTime: Type.Optional(Type.String({ description: 'The time the cycle step has started.' })),
  },
  { ref: 'CycleStep', description: 'CycleStep holds information about a step progress.' },
)

export type CycleStep = Static<typeof CycleStepSchema>

export const LocalizedMessageSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({
        description:
          'The locale used following the specification defined at https://www.rfc-editor.org/rfc/bcp/bcp47.txt. Examples are: "en-US", "fr-CH", "es-MX"',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'The localized error message in the above locale.' }),
    ),
  },
  {
    ref: 'LocalizedMessage',
    description:
      'Provides a localized error message that is safe to return to the user which can be attached to an RPC error.',
  },
)

export type LocalizedMessage = Static<typeof LocalizedMessageSchema>

export const LinkSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Describes what the link offers.' })),
    url: Type.Optional(Type.String({ description: 'The URL of the link.' })),
  },
  { ref: 'Link', description: 'Describes a URL link.' },
)

export type Link = Static<typeof LinkSchema>

export const MigrationWarningSchema = Type.Object(
  {
    actionItem: Type.Optional(LocalizedMessageSchema),
    code: Type.Optional(
      Type.Union([Type.Literal('WARNING_CODE_UNSPECIFIED'), Type.Literal('ADAPTATION_WARNING')], {
        description: 'The warning code.',
      }),
    ),
    helpLinks: Type.Optional(
      Type.Array(LinkSchema, {
        description: 'URL(s) pointing to additional information on handling the current warning.',
      }),
    ),
    warningMessage: Type.Optional(LocalizedMessageSchema),
    warningTime: Type.Optional(Type.String({ description: 'The time the warning occurred.' })),
  },
  {
    ref: 'MigrationWarning',
    description:
      'Represents migration resource warning information that can be used with google.rpc.Status message. MigrationWarning is used to present the user with warning information in migration operations.',
  },
)

export type MigrationWarning = Static<typeof MigrationWarningSchema>

export const ReplicationCycleSchema = Type.Object(
  {
    cycleNumber: Type.Optional(Type.Integer({ description: "The cycle's ordinal number." })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the replication cycle has ended.' }),
    ),
    error: Type.Optional(StatusSchema),
    name: Type.Optional(Type.String({ description: 'The identifier of the ReplicationCycle.' })),
    progress: Type.Optional(
      Type.Integer({ description: 'The current progress in percentage of this cycle.' }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          "The current progress in percentage of this cycle. Was replaced by 'steps' field, which breaks down the cycle progression more accurately.",
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time the replication cycle has started.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('PAUSED'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
        ],
        { description: 'State of the ReplicationCycle.' },
      ),
    ),
    steps: Type.Optional(
      Type.Array(CycleStepSchema, {
        description: "The cycle's steps list representing its progress.",
      }),
    ),
    totalPauseDuration: Type.Optional(
      Type.String({ description: 'The accumulated duration the replication cycle was paused.' }),
    ),
    warnings: Type.Optional(
      Type.Array(MigrationWarningSchema, {
        description: 'Output only. Warnings that occurred during the cycle.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ReplicationCycle',
    description:
      'ReplicationCycle contains information about the current replication cycle status.',
  },
)

export type ReplicationCycle = Static<typeof ReplicationCycleSchema>

export const ShuttingDownSourceVMStepSchema = Type.Object(
  {},
  {
    ref: 'ShuttingDownSourceVMStep',
    description: 'ShuttingDownSourceVMStep contains specific step details.',
  },
)

export type ShuttingDownSourceVMStep = Static<typeof ShuttingDownSourceVMStepSchema>

export const CutoverStepSchema = Type.Object(
  {
    endTime: Type.Optional(Type.String({ description: 'The time the step has ended.' })),
    finalSync: Type.Optional(ReplicationCycleSchema),
    instantiatingMigratedVm: Type.Optional(InstantiatingMigratedVMStepSchema),
    preparingVmDisks: Type.Optional(PreparingVMDisksStepSchema),
    previousReplicationCycle: Type.Optional(ReplicationCycleSchema),
    shuttingDownSourceVm: Type.Optional(ShuttingDownSourceVMStepSchema),
    startTime: Type.Optional(Type.String({ description: 'The time the step has started.' })),
  },
  {
    ref: 'CutoverStep',
    description: 'CutoverStep holds information about the cutover step progress.',
  },
)

export type CutoverStep = Static<typeof CutoverStepSchema>

export const CutoverJobSchema = Type.Object(
  {
    computeEngineTargetDetails: Type.Optional(ComputeEngineTargetDetailsSchema),
    computeEngineVmDetails: Type.Optional(TargetVMDetailsSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the cutover job had finished.',
        readOnly: true,
      }),
    ),
    error: Type.Optional(StatusSchema),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the cutover job.', readOnly: true }),
    ),
    progress: Type.Optional(
      Type.Integer({
        description: 'Output only. The current progress in percentage of the cutover job.',
        readOnly: true,
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description: 'Output only. The current progress in percentage of the cutover job.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('CANCELLED'),
          Type.Literal('CANCELLING'),
          Type.Literal('ACTIVE'),
          Type.Literal('ADAPTING_OS'),
        ],
        { description: 'Output only. State of the cutover job.', readOnly: true },
      ),
    ),
    stateMessage: Type.Optional(
      Type.String({
        description:
          'Output only. A message providing possible extra details about the current state.',
        readOnly: true,
      }),
    ),
    stateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the state was last updated.',
        readOnly: true,
      }),
    ),
    steps: Type.Optional(
      Type.Array(CutoverStepSchema, {
        description: 'Output only. The cutover steps list representing its progress.',
        readOnly: true,
      }),
    ),
    targetDetails: Type.Optional(TargetVMDetailsSchema),
  },
  {
    ref: 'CutoverJob',
    description:
      'CutoverJob message describes a cutover of a migrating VM. The CutoverJob is the operation of shutting down the VM, creating a snapshot and clonning the VM using the replicated snapshot.',
  },
)

export type CutoverJob = Static<typeof CutoverJobSchema>

export const UpgradeStatusSchema = Type.Object(
  {
    error: Type.Optional(StatusSchema),
    previousVersion: Type.Optional(
      Type.String({ description: 'The version from which we upgraded.' }),
    ),
    startTime: Type.Optional(Type.String({ description: 'The time the operation was started.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('RUNNING'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
        ],
        { description: 'The state of the upgradeAppliance operation.' },
      ),
    ),
    version: Type.Optional(Type.String({ description: 'The version to upgrade to.' })),
  },
  {
    ref: 'UpgradeStatus',
    description: 'UpgradeStatus contains information about upgradeAppliance operation.',
  },
)

export type UpgradeStatus = Static<typeof UpgradeStatusSchema>

export const DatacenterConnectorSchema = Type.Object(
  {
    applianceInfrastructureVersion: Type.Optional(
      Type.String({
        description:
          'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
        readOnly: true,
      }),
    ),
    applianceSoftwareVersion: Type.Optional(
      Type.String({
        description:
          'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
        readOnly: true,
      }),
    ),
    availableVersions: Type.Optional(AvailableUpdatesSchema),
    bucket: Type.Optional(
      Type.String({
        description:
          'Output only. The communication channel between the datacenter connector and Google Cloud.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the connector was created (as an API call, not when it was actually installed).',
        readOnly: true,
      }),
    ),
    error: Type.Optional(StatusSchema),
    name: Type.Optional(
      Type.String({ description: "Output only. The connector's name.", readOnly: true }),
    ),
    registrationId: Type.Optional(
      Type.String({
        description:
          'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'The service account to use in the connector when communicating with the cloud.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('OFFLINE'),
          Type.Literal('FAILED'),
          Type.Literal('ACTIVE'),
        ],
        {
          description:
            'Output only. State of the DatacenterConnector, as determined by the health checks.',
          readOnly: true,
        },
      ),
    ),
    stateTime: Type.Optional(
      Type.String({ description: 'Output only. The time the state was last set.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time the connector was updated with an API call.',
        readOnly: true,
      }),
    ),
    upgradeStatus: Type.Optional(UpgradeStatusSchema),
    version: Type.Optional(
      Type.String({
        description:
          'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
      }),
    ),
  },
  {
    ref: 'DatacenterConnector',
    description:
      'DatacenterConnector message describes a connector between the Source and Google Cloud, which is installed on a vmware datacenter (an OVA vm installed by the user) to connect the Datacenter to Google Cloud and support vm migration data transfer.',
  },
)

export type DatacenterConnector = Static<typeof DatacenterConnectorSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const VmwareVmDetailsSchema = Type.Object(
  {
    bootOption: Type.Optional(
      Type.Union(
        [Type.Literal('BOOT_OPTION_UNSPECIFIED'), Type.Literal('EFI'), Type.Literal('BIOS')],
        { description: 'Output only. The VM Boot Option.', readOnly: true },
      ),
    ),
    committedStorage: Type.Optional(
      Type.String({ description: 'The total size of the storage allocated to the VM in MB.' }),
    ),
    committedStorageMb: Type.Optional(
      Type.String({ description: 'The total size of the storage allocated to the VM in MB.' }),
    ),
    cpuCount: Type.Optional(Type.Integer({ description: 'The number of cpus in the VM.' })),
    datacenterDescription: Type.Optional(
      Type.String({
        description: "The descriptive name of the vCenter's datacenter this VM is contained in.",
      }),
    ),
    datacenterId: Type.Optional(
      Type.String({ description: "The id of the vCenter's datacenter this VM is contained in." }),
    ),
    diskCount: Type.Optional(Type.Integer({ description: 'The number of disks the VM has.' })),
    displayName: Type.Optional(
      Type.String({
        description: 'The display name of the VM. Note that this is not necessarily unique.',
      }),
    ),
    guestDescription: Type.Optional(
      Type.String({
        description:
          "The VM's OS. See for example https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html for types of strings this might hold.",
      }),
    ),
    memoryMb: Type.Optional(
      Type.Integer({ description: 'The size of the memory of the VM in MB.' }),
    ),
    powerState: Type.Optional(
      Type.Union(
        [
          Type.Literal('POWER_STATE_UNSPECIFIED'),
          Type.Literal('ON'),
          Type.Literal('OFF'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'The power state of the VM at the moment list was taken.' },
      ),
    ),
    uuid: Type.Optional(
      Type.String({ description: 'The unique identifier of the VM in vCenter.' }),
    ),
    vmId: Type.Optional(
      Type.String({
        description:
          "The VM's id in the source (note that this is not the MigratingVm's id). This is the moref id of the VM.",
      }),
    ),
  },
  { ref: 'VmwareVmDetails', description: 'VmwareVmDetails describes a VM in vCenter.' },
)

export type VmwareVmDetails = Static<typeof VmwareVmDetailsSchema>

export const VmwareVmsDetailsSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(VmwareVmDetailsSchema, { description: 'The details of the vmware VMs.' }),
    ),
  },
  { ref: 'VmwareVmsDetails', description: 'VmwareVmsDetails describes VMs in vCenter.' },
)

export type VmwareVmsDetails = Static<typeof VmwareVmsDetailsSchema>

export const FetchInventoryResponseSchema = Type.Object(
  {
    awsVms: Type.Optional(AwsVmsDetailsSchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp when the source was last queried (if the result is from the cache).',
        readOnly: true,
      }),
    ),
    vmwareVms: Type.Optional(VmwareVmsDetailsSchema),
  },
  { ref: 'FetchInventoryResponse', description: 'Response message for fetchInventory.' },
)

export type FetchInventoryResponse = Static<typeof FetchInventoryResponseSchema>

export const FinalizeMigrationRequestSchema = Type.Object(
  {},
  {
    ref: 'FinalizeMigrationRequest',
    description: "Request message for 'FinalizeMigration' request.",
  },
)

export type FinalizeMigrationRequest = Static<typeof FinalizeMigrationRequestSchema>

export const GroupSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The create time timestamp.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User-provided description of the group.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'Display name is a user defined name for this group which can be updated.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The Group name.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The update time timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'Group',
    description:
      "Describes message for 'Group' resource. The Group is a collections of several MigratingVms.",
  },
)

export type Group = Static<typeof GroupSchema>

export const ListCloneJobsResponseSchema = Type.Object(
  {
    cloneJobs: Type.Optional(
      Type.Array(CloneJobSchema, {
        description: 'Output only. The list of clone jobs response.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ListCloneJobsResponse', description: "Response message for 'ListCloneJobs' request." },
)

export type ListCloneJobsResponse = Static<typeof ListCloneJobsResponseSchema>

export const ListCutoverJobsResponseSchema = Type.Object(
  {
    cutoverJobs: Type.Optional(
      Type.Array(CutoverJobSchema, {
        description: 'Output only. The list of cutover jobs response.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListCutoverJobsResponse',
    description: "Response message for 'ListCutoverJobs' request.",
  },
)

export type ListCutoverJobsResponse = Static<typeof ListCutoverJobsResponseSchema>

export const ListDatacenterConnectorsResponseSchema = Type.Object(
  {
    datacenterConnectors: Type.Optional(
      Type.Array(DatacenterConnectorSchema, {
        description: 'Output only. The list of sources response.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListDatacenterConnectorsResponse',
    description: "Response message for 'ListDatacenterConnectors' request.",
  },
)

export type ListDatacenterConnectorsResponse = Static<typeof ListDatacenterConnectorsResponseSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(GroupSchema, {
        description: 'Output only. The list of groups response.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ListGroupsResponse', description: "Response message for 'ListGroups' request." },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const ReplicationSyncSchema = Type.Object(
  {
    lastSyncTime: Type.Optional(
      Type.String({
        description:
          'The most updated snapshot created time in the source that finished replication.',
      }),
    ),
  },
  {
    ref: 'ReplicationSync',
    description: 'ReplicationSync contain information about the last replica sync to the cloud.',
  },
)

export type ReplicationSync = Static<typeof ReplicationSyncSchema>

export const SchedulePolicySchema = Type.Object(
  {
    idleDuration: Type.Optional(
      Type.String({ description: 'The idle duration between replication stages.' }),
    ),
    skipOsAdaptation: Type.Optional(
      Type.Boolean({
        description:
          "A flag to indicate whether to skip OS adaptation during the replication sync. OS adaptation is a process where the VM's operating system undergoes changes and adaptations to fully function on Compute Engine.",
      }),
    ),
  },
  { ref: 'SchedulePolicy', description: 'A policy for scheduling replications.' },
)

export type SchedulePolicy = Static<typeof SchedulePolicySchema>

export const MigratingVmSchema = Type.Object(
  {
    awsSourceVmDetails: Type.Optional(AwsSourceVmDetailsSchema),
    computeEngineTargetDefaults: Type.Optional(ComputeEngineTargetDefaultsSchema),
    computeEngineVmDefaults: Type.Optional(TargetVMDetailsSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
        readOnly: true,
      }),
    ),
    currentSyncInfo: Type.Optional(ReplicationCycleSchema),
    cutoverForecast: Type.Optional(CutoverForecastSchema),
    description: Type.Optional(
      Type.String({ description: 'The description attached to the migrating VM by the user.' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The display name attached to the MigratingVm by the user.' }),
    ),
    error: Type.Optional(StatusSchema),
    group: Type.Optional(
      Type.String({
        description:
          'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The labels of the migrating VM.' }),
    ),
    lastReplicationCycle: Type.Optional(ReplicationCycleSchema),
    lastSync: Type.Optional(ReplicationSyncSchema),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The identifier of the MigratingVm.',
        readOnly: true,
      }),
    ),
    policy: Type.Optional(SchedulePolicySchema),
    recentCloneJobs: Type.Optional(
      Type.Array(CloneJobSchema, {
        description:
          'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        readOnly: true,
      }),
    ),
    recentCutoverJobs: Type.Optional(
      Type.Array(CutoverJobSchema, {
        description:
          'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        readOnly: true,
      }),
    ),
    sourceVmId: Type.Optional(
      Type.String({
        description:
          "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('READY'),
          Type.Literal('FIRST_SYNC'),
          Type.Literal('ACTIVE'),
          Type.Literal('CUTTING_OVER'),
          Type.Literal('CUTOVER'),
          Type.Literal('FINAL_SYNC'),
          Type.Literal('PAUSED'),
          Type.Literal('FINALIZING'),
          Type.Literal('FINALIZED'),
          Type.Literal('ERROR'),
        ],
        { description: 'Output only. State of the MigratingVm.', readOnly: true },
      ),
    ),
    stateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time the migrating VM state was updated.',
        readOnly: true,
      }),
    ),
    targetDefaults: Type.Optional(TargetVMDetailsSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time the migrating VM resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MigratingVm',
    description:
      'MigratingVm describes the VM that will be migrated from a Source environment and its replication state.',
  },
)

export type MigratingVm = Static<typeof MigratingVmSchema>

export const ListMigratingVmsResponseSchema = Type.Object(
  {
    migratingVms: Type.Optional(
      Type.Array(MigratingVmSchema, {
        description: 'Output only. The list of Migrating VMs response.',
        readOnly: true,
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListMigratingVmsResponse',
    description: "Response message for 'ListMigratingVms' request.",
  },
)

export type ListMigratingVmsResponse = Static<typeof ListMigratingVmsResponseSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const ListReplicationCyclesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    replicationCycles: Type.Optional(
      Type.Array(ReplicationCycleSchema, {
        description: 'Output only. The list of replication cycles response.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListReplicationCyclesResponse',
    description: "Response message for 'ListReplicationCycles' request.",
  },
)

export type ListReplicationCyclesResponse = Static<typeof ListReplicationCyclesResponseSchema>

export const VmwareSourceDetailsSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description:
          'Input only. The credentials password. This is write only and can not be read in a GET operation.',
      }),
    ),
    thumbprint: Type.Optional(
      Type.String({ description: 'The thumbprint representing the certificate for the vcenter.' }),
    ),
    username: Type.Optional(Type.String({ description: 'The credentials username.' })),
    vcenterIp: Type.Optional(
      Type.String({ description: 'The ip address of the vcenter this Source represents.' }),
    ),
  },
  {
    ref: 'VmwareSourceDetails',
    description:
      'VmwareSourceDetails message describes a specific source details for the vmware source type.',
  },
)

export type VmwareSourceDetails = Static<typeof VmwareSourceDetailsSchema>

export const SourceSchema = Type.Object(
  {
    aws: Type.Optional(AwsSourceDetailsSchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The create time timestamp.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User-provided description of the source.' }),
    ),
    error: Type.Optional(StatusSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The labels of the source.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The Source name.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The update time timestamp.', readOnly: true }),
    ),
    vmware: Type.Optional(VmwareSourceDetailsSchema),
  },
  {
    ref: 'Source',
    description:
      'Source message describes a specific vm migration Source resource. It contains the source environment information.',
  },
)

export type Source = Static<typeof SourceSchema>

export const ListSourcesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    sources: Type.Optional(
      Type.Array(SourceSchema, {
        description: 'Output only. The list of sources response.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ListSourcesResponse', description: "Response message for 'ListSources' request." },
)

export type ListSourcesResponse = Static<typeof ListSourcesResponseSchema>

export const TargetProjectSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: "The target project's description." })),
    name: Type.Optional(
      Type.String({ description: 'Output only. The name of the target project.', readOnly: true }),
    ),
    project: Type.Optional(
      Type.String({ description: 'The target project ID (number) or project name.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time the target project resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TargetProject',
    description:
      'TargetProject message represents a target Compute Engine project for a migration or a clone.',
  },
)

export type TargetProject = Static<typeof TargetProjectSchema>

export const ListTargetProjectsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    targetProjects: Type.Optional(
      Type.Array(TargetProjectSchema, {
        description: 'Output only. The list of target response.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListTargetProjectsResponse',
    description: "Response message for 'ListTargetProjects' call.",
  },
)

export type ListTargetProjectsResponse = Static<typeof ListTargetProjectsResponseSchema>

export const VmUtilizationMetricsSchema = Type.Object(
  {
    cpuAverage: Type.Optional(Type.Integer({ description: 'Average CPU usage, percent.' })),
    cpuAveragePercent: Type.Optional(Type.Integer({ description: 'Average CPU usage, percent.' })),
    cpuMax: Type.Optional(Type.Integer({ description: 'Max CPU usage, percent.' })),
    cpuMaxPercent: Type.Optional(Type.Integer({ description: 'Max CPU usage, percent.' })),
    diskIoRateAverage: Type.Optional(
      Type.String({ description: 'Average disk IO rate, in kilobytes per second.' }),
    ),
    diskIoRateAverageKbps: Type.Optional(
      Type.String({ description: 'Average disk IO rate, in kilobytes per second.' }),
    ),
    diskIoRateMax: Type.Optional(
      Type.String({ description: 'Max disk IO rate, in kilobytes per second.' }),
    ),
    diskIoRateMaxKbps: Type.Optional(
      Type.String({ description: 'Max disk IO rate, in kilobytes per second.' }),
    ),
    memoryAverage: Type.Optional(Type.Integer({ description: 'Average memory usage, percent.' })),
    memoryAveragePercent: Type.Optional(
      Type.Integer({ description: 'Average memory usage, percent.' }),
    ),
    memoryMax: Type.Optional(Type.Integer({ description: 'Max memory usage, percent.' })),
    memoryMaxPercent: Type.Optional(Type.Integer({ description: 'Max memory usage, percent.' })),
    networkThroughputAverage: Type.Optional(
      Type.String({
        description:
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
    networkThroughputAverageKbps: Type.Optional(
      Type.String({
        description:
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
    networkThroughputMax: Type.Optional(
      Type.String({
        description:
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
    networkThroughputMaxKbps: Type.Optional(
      Type.String({
        description:
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
  },
  { ref: 'VmUtilizationMetrics', description: 'Utilization metrics values for a single VM.' },
)

export type VmUtilizationMetrics = Static<typeof VmUtilizationMetricsSchema>

export const VmUtilizationInfoSchema = Type.Object(
  {
    utilization: Type.Optional(VmUtilizationMetricsSchema),
    vmId: Type.Optional(Type.String({ description: "The VM's ID in the source." })),
    vmwareVmDetails: Type.Optional(VmwareVmDetailsSchema),
  },
  { ref: 'VmUtilizationInfo', description: 'Utilization information of a single VM.' },
)

export type VmUtilizationInfo = Static<typeof VmUtilizationInfoSchema>

export const UtilizationReportSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The report display name, as assigned by the user.' }),
    ),
    error: Type.Optional(StatusSchema),
    frameEndTime: Type.Optional(
      Type.String({
        description:
          'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The report unique name.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. Current state of the report.', readOnly: true },
      ),
    ),
    stateTime: Type.Optional(
      Type.String({ description: 'Output only. The time the state was last set.', readOnly: true }),
    ),
    timeFrame: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIME_FRAME_UNSPECIFIED'),
          Type.Literal('WEEK'),
          Type.Literal('MONTH'),
          Type.Literal('YEAR'),
        ],
        { description: 'Time frame of the report.' },
      ),
    ),
    vmCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Total number of VMs included in the report.',
        readOnly: true,
      }),
    ),
    vms: Type.Optional(
      Type.Array(VmUtilizationInfoSchema, {
        description:
          'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
      }),
    ),
    vmsCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Total number of VMs included in the report.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UtilizationReport',
    description:
      'Utilization report details the utilization (CPU, memory, etc.) of selected source VMs.',
  },
)

export type UtilizationReport = Static<typeof UtilizationReportSchema>

export const ListUtilizationReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
    utilizationReports: Type.Optional(
      Type.Array(UtilizationReportSchema, {
        description: 'Output only. The list of reports.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ListUtilizationReportsResponse',
    description: "Response message for 'ListUtilizationReports' request.",
  },
)

export type ListUtilizationReportsResponse = Static<typeof ListUtilizationReportsResponseSchema>

export const MigrationErrorSchema = Type.Object(
  {
    actionItem: Type.Optional(LocalizedMessageSchema),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('ERROR_CODE_UNSPECIFIED'),
          Type.Literal('UNKNOWN_ERROR'),
          Type.Literal('SOURCE_VALIDATION_ERROR'),
          Type.Literal('SOURCE_REPLICATION_ERROR'),
          Type.Literal('TARGET_REPLICATION_ERROR'),
          Type.Literal('OS_ADAPTATION_ERROR'),
          Type.Literal('CLONE_ERROR'),
          Type.Literal('CUTOVER_ERROR'),
          Type.Literal('UTILIZATION_REPORT_ERROR'),
          Type.Literal('APPLIANCE_UPGRADE_ERROR'),
        ],
        { description: 'Output only. The error code.', readOnly: true },
      ),
    ),
    errorMessage: Type.Optional(LocalizedMessageSchema),
    errorTime: Type.Optional(
      Type.String({ description: 'Output only. The time the error occurred.', readOnly: true }),
    ),
    helpLinks: Type.Optional(
      Type.Array(LinkSchema, {
        description:
          'Output only. URL(s) pointing to additional information on handling the current error.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MigrationError',
    description:
      'Represents migration resource error information that can be used with google.rpc.Status message. MigrationError is used to present the user with error information in migration operations.',
  },
)

export type MigrationError = Static<typeof MigrationErrorSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PauseMigrationRequestSchema = Type.Object(
  {},
  { ref: 'PauseMigrationRequest', description: "Request message for 'PauseMigration' request." },
)

export type PauseMigrationRequest = Static<typeof PauseMigrationRequestSchema>

export const RemoveGroupMigrationRequestSchema = Type.Object(
  { migratingVm: Type.Optional(Type.String({ description: 'The MigratingVm to remove.' })) },
  {
    ref: 'RemoveGroupMigrationRequest',
    description: "Request message for 'RemoveMigration' request.",
  },
)

export type RemoveGroupMigrationRequest = Static<typeof RemoveGroupMigrationRequestSchema>

export const ResumeMigrationRequestSchema = Type.Object(
  {},
  { ref: 'ResumeMigrationRequest', description: "Request message for 'ResumeMigration' request." },
)

export type ResumeMigrationRequest = Static<typeof ResumeMigrationRequestSchema>

export const StartMigrationRequestSchema = Type.Object(
  {},
  {
    ref: 'StartMigrationRequest',
    description: "Request message for 'StartMigrationRequest' request.",
  },
)

export type StartMigrationRequest = Static<typeof StartMigrationRequestSchema>

export const UpgradeApplianceRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  {
    ref: 'UpgradeApplianceRequest',
    description: "Request message for 'UpgradeAppliance' request.",
  },
)

export type UpgradeApplianceRequest = Static<typeof UpgradeApplianceRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
