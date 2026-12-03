import { t } from 'elysia'

export const AccessKeyCredentialsSchema = t.Object(
  {
    accessKeyId: t.Optional(t.String({ description: 'AWS access key ID.' })),
    secretAccessKey: t.Optional(t.String({ description: 'Input only. AWS secret access key.' })),
    sessionToken: t.Optional(
      t.String({
        description:
          'Input only. AWS session token. Used only when AWS security token service (STS) is responsible for creating the temporary credentials.',
      }),
    ),
  },
  { description: 'Message describing AWS Credentials using access key id and secret.' },
)

export const AdaptingOSStepSchema = t.Object(
  {},
  { description: 'AdaptingOSStep contains specific step details.' },
)

export const AddGroupMigrationRequestSchema = t.Object(
  {
    migratingVm: t.Optional(
      t.String({ description: 'The full path name of the MigratingVm to add.' }),
    ),
  },
  { description: "Request message for 'AddGroupMigration' request." },
)

export const ApplianceVersionSchema = t.Object(
  {
    critical: t.Optional(
      t.Boolean({
        description: "Determine whether it's critical to upgrade the appliance to this version.",
      }),
    ),
    releaseNotesUri: t.Optional(
      t.String({ description: 'Link to a page that contains the version release notes.' }),
    ),
    uri: t.Optional(t.String({ description: 'A link for downloading the version.' })),
    version: t.Optional(t.String({ description: 'The appliance version.' })),
  },
  { description: 'Describes an appliance version.' },
)

export const AppliedLicenseSchema = t.Object(
  {
    osLicense: t.Optional(
      t.String({ description: "The OS license returned from the adaptation module's report." }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'NONE', 'PAYG', 'BYOL'], {
        description: 'The license type that was used in OS adaptation.',
        default: undefined,
      }),
    ),
  },
  { description: 'AppliedLicense holds the license data returned by adaptation module report.' },
)

export const AvailableUpdatesSchema = t.Object(
  {
    inPlaceUpdate: t.Optional(ApplianceVersionSchema),
    newDeployableAppliance: t.Optional(ApplianceVersionSchema),
  },
  { description: 'Holds informatiom about the available versions for upgrade.' },
)

export const AwsSecurityGroupSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The AWS security group id.' })),
    name: t.Optional(t.String({ description: 'The AWS security group name.' })),
  },
  { description: 'AwsSecurityGroup describes a security group of an AWS VM.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const TagSchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key of tag.' })),
    value: t.Optional(t.String({ description: 'Value of tag.' })),
  },
  { description: 'Tag is an AWS tag representation.' },
)

export const AwsSourceDetailsSchema = t.Object(
  {
    accessKeyCreds: t.Optional(AccessKeyCredentialsSchema),
    awsRegion: t.Optional(
      t.String({
        description: 'Immutable. The AWS region that the source VMs will be migrated from.',
      }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    inventorySecurityGroupNames: t.Optional(
      t.Array(t.String(), {
        description: 'AWS security group names to limit the scope of the source inventory.',
      }),
    ),
    inventoryTagList: t.Optional(
      t.Array(TagSchema, {
        description: 'AWS resource tags to limit the scope of the source inventory.',
      }),
    ),
    migrationResourcesUserTags: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User specified tags to add to every M2VM generated resource in AWS. These tags will be set in addition to the default tags that are set as part of the migration process. The tags must not begin with the reserved prefix `m2vm`.',
      }),
    ),
    publicIp: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The source's public IP. All communication initiated by this source will originate from this IP.",
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'FAILED', 'ACTIVE'], {
        description: 'Output only. State of the source as determined by the health check.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  {
    description:
      'AwsSourceDetails message describes a specific source details for the AWS source type.',
  },
)

export const AwsSourceVmDetailsSchema = t.Object(
  {
    committedStorageBytes: t.Optional(
      t.String({ description: 'The total size of the disks being migrated in bytes.' }),
    ),
    firmware: t.Optional(
      t.UnionEnum(['FIRMWARE_UNSPECIFIED', 'EFI', 'BIOS'], {
        description: 'The firmware type of the source VM.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represent the source AWS VM details.' },
)

export const AwsVmDetailsSchema = t.Object(
  {
    architecture: t.Optional(
      t.UnionEnum(['VM_ARCHITECTURE_UNSPECIFIED', 'I386', 'X86_64', 'ARM64', 'X86_64_MAC'], {
        description: 'The CPU architecture.',
        default: undefined,
      }),
    ),
    bootOption: t.Optional(
      t.UnionEnum(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS'], {
        description: 'The VM Boot Option.',
        default: undefined,
      }),
    ),
    committedStorageMb: t.Optional(
      t.String({ description: 'The total size of the storage allocated to the VM in MB.' }),
    ),
    cpuCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of cpus the VM has.',
      }),
    ),
    diskCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of disks the VM has.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'The display name of the VM. Note that this value is not necessarily unique.',
      }),
    ),
    instanceType: t.Optional(t.String({ description: 'The instance type of the VM.' })),
    memoryMb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The memory size of the VM in MB.',
      }),
    ),
    osDescription: t.Optional(t.String({ description: "The VM's OS." })),
    powerState: t.ReadonlyOptional(
      t.UnionEnum(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED', 'PENDING'], {
        description: 'Output only. The power state of the VM at the moment list was taken.',
        readOnly: true,
        default: undefined,
      }),
    ),
    securityGroups: t.Optional(
      t.Array(AwsSecurityGroupSchema, { description: 'The security groups the VM belongs to.' }),
    ),
    sourceDescription: t.Optional(
      t.String({
        description: "The descriptive name of the AWS's source this VM is connected to.",
      }),
    ),
    sourceId: t.Optional(
      t.String({ description: "The id of the AWS's source this VM is connected to." }),
    ),
    tags: t.Optional(t.Record(t.String(), t.String(), { description: 'The tags of the VM.' })),
    virtualizationType: t.Optional(
      t.UnionEnum(['VM_VIRTUALIZATION_TYPE_UNSPECIFIED', 'HVM', 'PARAVIRTUAL'], {
        description: 'The virtualization type.',
        default: undefined,
      }),
    ),
    vmId: t.Optional(t.String({ description: 'The VM ID in AWS.' })),
    vpcId: t.Optional(t.String({ description: 'The VPC ID the VM belongs to.' })),
    zone: t.Optional(t.String({ description: 'The AWS zone of the VM.' })),
  },
  { description: 'AwsVmDetails describes a VM in AWS.' },
)

export const AwsVmsDetailsSchema = t.Object(
  {
    details: t.Optional(
      t.Array(AwsVmDetailsSchema, { description: 'The details of the AWS VMs.' }),
    ),
  },
  { description: 'AWSVmsDetails describes VMs in AWS.' },
)

export const CancelCloneJobRequestSchema = t.Object(
  {},
  { description: "Request message for 'CancelCloneJob' request." },
)

export const CancelCutoverJobRequestSchema = t.Object(
  {},
  { description: "Request message for 'CancelCutoverJob' request." },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const SchedulingNodeAffinitySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'The label key of Node resource to reference.' })),
    operator: t.Optional(
      t.UnionEnum(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN'], {
        description:
          'The operator to use for the node resources specified in the `values` parameter.',
        default: undefined,
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), { description: 'Corresponds to the label values of Node resource.' }),
    ),
  },
  {
    description:
      'Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled. Based on https://cloud.google.com/compute/docs/reference/rest/v1/instances/setScheduling',
  },
)

export const ComputeSchedulingSchema = t.Object(
  {
    automaticRestart: t.Optional(t.Boolean()),
    minNodeCpus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node. Ignored if no node_affinites are configured.',
      }),
    ),
    nodeAffinities: t.Optional(
      t.Array(SchedulingNodeAffinitySchema, {
        description:
          'A set of node affinity and anti-affinity configurations for sole tenant nodes.',
      }),
    ),
    onHostMaintenance: t.Optional(
      t.UnionEnum(['ON_HOST_MAINTENANCE_UNSPECIFIED', 'TERMINATE', 'MIGRATE'], {
        description:
          'How the instance should behave when the host machine undergoes maintenance that may temporarily impact instance performance.',
        default: undefined,
      }),
    ),
    restartType: t.Optional(
      t.UnionEnum(['RESTART_TYPE_UNSPECIFIED', 'AUTOMATIC_RESTART', 'NO_AUTOMATIC_RESTART'], {
        description:
          'Whether the Instance should be automatically restarted whenever it is terminated by Compute Engine (not terminated by user). This configuration is identical to `automaticRestart` field in Compute Engine create instance under scheduling. It was changed to an enum (instead of a boolean) to match the default value in Compute Engine which is automatic restart.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Scheduling information for VM on maintenance/restart behaviour and node allocation in sole tenant nodes.',
  },
)

export const NetworkInterfaceSchema = t.Object(
  {
    externalIp: t.Optional(t.String({ description: 'The external IP to define in the NIC.' })),
    internalIp: t.Optional(
      t.String({
        description:
          'The internal IP to define in the NIC. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
      }),
    ),
    network: t.Optional(t.String({ description: 'The network to connect the NIC to.' })),
    subnetwork: t.Optional(t.String({ description: 'The subnetwork to connect the NIC to.' })),
  },
  { description: 'NetworkInterface represents a NIC of a VM.' },
)

export const ComputeEngineTargetDetailsSchema = t.Object(
  {
    additionalLicenses: t.Optional(
      t.Array(t.String(), { description: 'Additional licenses to assign to the VM.' }),
    ),
    appliedLicense: t.Optional(AppliedLicenseSchema),
    bootOption: t.Optional(
      t.UnionEnum(
        [
          'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
          'COMPUTE_ENGINE_BOOT_OPTION_EFI',
          'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
        ],
        { description: 'The VM Boot Option, as set in the source vm.', default: undefined },
      ),
    ),
    computeScheduling: t.Optional(ComputeSchedulingSchema),
    diskType: t.Optional(
      t.UnionEnum(
        [
          'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
          'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
          'COMPUTE_ENGINE_DISK_TYPE_SSD',
          'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
        ],
        { description: 'The disk type to use in the VM.', default: undefined },
      ),
    ),
    hostname: t.Optional(t.String({ description: 'The hostname to assign to the VM.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of labels to associate with the VM.',
      }),
    ),
    licenseType: t.Optional(
      t.UnionEnum(
        [
          'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
          'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
          'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
        ],
        { description: 'The license type to use in OS adaptation.', default: undefined },
      ),
    ),
    machineType: t.Optional(t.String({ description: 'The machine type to create the VM with.' })),
    machineTypeSeries: t.Optional(
      t.String({ description: 'The machine type series to create the VM with.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The metadata key/value pairs to assign to the VM.',
      }),
    ),
    networkInterfaces: t.Optional(
      t.Array(NetworkInterfaceSchema, { description: 'List of NICs connected to this VM.' }),
    ),
    networkTags: t.Optional(
      t.Array(t.String(), { description: 'A map of network tags to associate with the VM.' }),
    ),
    project: t.Optional(
      t.String({ description: 'The Google Cloud target project ID or project name.' }),
    ),
    secureBoot: t.Optional(
      t.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({ description: 'The service account to associate the VM with.' }),
    ),
    vmName: t.Optional(t.String({ description: 'The name of the VM to create.' })),
    zone: t.Optional(t.String({ description: 'The zone in which to create the VM.' })),
  },
  {
    description:
      'ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.',
  },
)

export const TargetVMDetailsSchema = t.Object(
  {
    appliedLicense: t.ReadonlyOptional(AppliedLicenseSchema),
    bootOption: t.ReadonlyOptional(
      t.UnionEnum(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS'], {
        description: 'Output only. The VM Boot Option, as set in the source vm.',
        readOnly: true,
        default: undefined,
      }),
    ),
    computeScheduling: t.Optional(ComputeSchedulingSchema),
    diskType: t.Optional(
      t.UnionEnum(['DISK_TYPE_UNSPECIFIED', 'STANDARD', 'BALANCED', 'SSD'], {
        description: 'The disk type to use in the VM.',
        default: undefined,
      }),
    ),
    externalIp: t.Optional(t.String({ description: 'The external IP to define in the VM.' })),
    internalIp: t.Optional(
      t.String({
        description:
          'The internal IP to define in the VM. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of labels to associate with the VM.',
      }),
    ),
    licenseType: t.Optional(
      t.UnionEnum(['DEFAULT', 'PAYG', 'BYOL'], {
        description: 'The license type to use in OS adaptation.',
        default: undefined,
      }),
    ),
    machineType: t.Optional(t.String({ description: 'The machine type to create the VM with.' })),
    machineTypeSeries: t.Optional(
      t.String({ description: 'The machine type series to create the VM with.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The metadata key/value pairs to assign to the VM.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the VM to create.' })),
    network: t.Optional(t.String({ description: 'The network to connect the VM to.' })),
    networkInterfaces: t.Optional(
      t.Array(NetworkInterfaceSchema, { description: 'List of NICs connected to this VM.' }),
    ),
    networkTags: t.Optional(
      t.Array(t.String(), { description: 'A map of network tags to associate with the VM.' }),
    ),
    project: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The project in which to create the VM.',
        readOnly: true,
      }),
    ),
    secureBoot: t.Optional(
      t.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({ description: 'The service account to associate the VM with.' }),
    ),
    subnetwork: t.Optional(t.String({ description: 'The subnetwork to connect the VM to.' })),
    targetProject: t.Optional(
      t.String({
        description:
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
      }),
    ),
    zone: t.Optional(t.String({ description: 'The zone in which to create the VM.' })),
  },
  {
    description:
      'TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.',
  },
)

export const InstantiatingMigratedVMStepSchema = t.Object(
  {},
  { description: 'InstantiatingMigratedVMStep contains specific step details.' },
)

export const PreparingVMDisksStepSchema = t.Object(
  {},
  { description: 'PreparingVMDisksStep contains specific step details.' },
)

export const CloneStepSchema = t.Object(
  {
    adaptingOs: t.Optional(AdaptingOSStepSchema),
    endTime: t.Optional(t.String({ description: 'The time the step has ended.' })),
    instantiatingMigratedVm: t.Optional(InstantiatingMigratedVMStepSchema),
    preparingVmDisks: t.Optional(PreparingVMDisksStepSchema),
    startTime: t.Optional(t.String({ description: 'The time the step has started.' })),
  },
  { description: 'CloneStep holds information about the clone step progress.' },
)

export const CloneJobSchema = t.Object(
  {
    computeEngineTargetDetails: t.ReadonlyOptional(ComputeEngineTargetDetailsSchema),
    computeEngineVmDetails: t.ReadonlyOptional(TargetVMDetailsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the clone job was ended.', readOnly: true }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the clone.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'ACTIVE',
          'FAILED',
          'SUCCEEDED',
          'CANCELLED',
          'CANCELLING',
          'ADAPTING_OS',
        ],
        { description: 'Output only. State of the clone job.', readOnly: true, default: undefined },
      ),
    ),
    stateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the state was last updated.',
        readOnly: true,
      }),
    ),
    steps: t.ReadonlyOptional(
      t.Array(CloneStepSchema, {
        description: 'Output only. The clone steps list representing its progress.',
        readOnly: true,
      }),
    ),
    targetDetails: t.ReadonlyOptional(TargetVMDetailsSchema),
  },
  {
    description:
      'CloneJob describes the process of creating a clone of a MigratingVM to the requested target based on the latest successful uploaded snapshots. While the migration cycles of a MigratingVm take place, it is possible to verify the uploaded VM can be started in the cloud, by creating a clone. The clone can be created without any downtime, and it is created using the latest snapshots which are already in the cloud. The cloneJob is only responsible for its work, not its products, which means once it is finished, it will never touch the instance it created. It will only delete it in case of the CloneJob being cancelled or upon failure to clone.',
  },
)

export const ComputeEngineTargetDefaultsSchema = t.Object(
  {
    additionalLicenses: t.Optional(
      t.Array(t.String(), { description: 'Additional licenses to assign to the VM.' }),
    ),
    appliedLicense: t.ReadonlyOptional(AppliedLicenseSchema),
    bootOption: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
          'COMPUTE_ENGINE_BOOT_OPTION_EFI',
          'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
        ],
        {
          description: 'Output only. The VM Boot Option, as set in the source vm.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    computeScheduling: t.Optional(ComputeSchedulingSchema),
    diskType: t.Optional(
      t.UnionEnum(
        [
          'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
          'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
          'COMPUTE_ENGINE_DISK_TYPE_SSD',
          'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
        ],
        { description: 'The disk type to use in the VM.', default: undefined },
      ),
    ),
    hostname: t.Optional(t.String({ description: 'The hostname to assign to the VM.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of labels to associate with the VM.',
      }),
    ),
    licenseType: t.Optional(
      t.UnionEnum(
        [
          'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
          'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
          'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
        ],
        { description: 'The license type to use in OS adaptation.', default: undefined },
      ),
    ),
    machineType: t.Optional(t.String({ description: 'The machine type to create the VM with.' })),
    machineTypeSeries: t.Optional(
      t.String({ description: 'The machine type series to create the VM with.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The metadata key/value pairs to assign to the VM.',
      }),
    ),
    networkInterfaces: t.Optional(
      t.Array(NetworkInterfaceSchema, { description: 'List of NICs connected to this VM.' }),
    ),
    networkTags: t.Optional(
      t.Array(t.String(), { description: 'A map of network tags to associate with the VM.' }),
    ),
    secureBoot: t.Optional(
      t.Boolean({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({ description: 'The service account to associate the VM with.' }),
    ),
    targetProject: t.Optional(
      t.String({
        description:
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
      }),
    ),
    vmName: t.Optional(t.String({ description: 'The name of the VM to create.' })),
    zone: t.Optional(t.String({ description: 'The zone in which to create the VM.' })),
  },
  {
    description:
      'ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.',
  },
)

export const CutoverForecastSchema = t.Object(
  {
    estimatedCutoverJobDuration: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Estimation of the CutoverJob duration.',
        readOnly: true,
      }),
    ),
  },
  { description: 'CutoverForecast holds information about future CutoverJobs of a MigratingVm.' },
)

export const InitializingReplicationStepSchema = t.Object(
  {},
  { description: 'InitializingReplicationStep contains specific step details.' },
)

export const PostProcessingStepSchema = t.Object(
  {},
  { description: 'PostProcessingStep contains specific step details.' },
)

export const ReplicatingStepSchema = t.Object(
  {
    lastThirtyMinutesAverageBytesPerSecond: t.Optional(
      t.String({
        description:
          'The source disks replication rate for the last 30 minutes in bytes per second.',
      }),
    ),
    lastTwoMinutesAverageBytesPerSecond: t.Optional(
      t.String({
        description:
          'The source disks replication rate for the last 2 minutes in bytes per second.',
      }),
    ),
    replicatedBytes: t.Optional(t.String({ description: 'Replicated bytes in the step.' })),
    totalBytes: t.Optional(t.String({ description: 'Total bytes to be handled in the step.' })),
  },
  { description: 'ReplicatingStep contains specific step details.' },
)

export const CycleStepSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The time the cycle step has ended.' })),
    initializingReplication: t.Optional(InitializingReplicationStepSchema),
    postProcessing: t.Optional(PostProcessingStepSchema),
    replicating: t.Optional(ReplicatingStepSchema),
    startTime: t.Optional(t.String({ description: 'The time the cycle step has started.' })),
  },
  { description: 'CycleStep holds information about a step progress.' },
)

export const LocalizedMessageSchema = t.Object(
  {
    locale: t.Optional(
      t.String({
        description:
          'The locale used following the specification defined at https://www.rfc-editor.org/rfc/bcp/bcp47.txt. Examples are: "en-US", "fr-CH", "es-MX"',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'The localized error message in the above locale.' }),
    ),
  },
  {
    description:
      'Provides a localized error message that is safe to return to the user which can be attached to an RPC error.',
  },
)

export const LinkSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Describes what the link offers.' })),
    url: t.Optional(t.String({ description: 'The URL of the link.' })),
  },
  { description: 'Describes a URL link.' },
)

export const MigrationWarningSchema = t.Object(
  {
    actionItem: t.Optional(LocalizedMessageSchema),
    code: t.Optional(
      t.UnionEnum(['WARNING_CODE_UNSPECIFIED', 'ADAPTATION_WARNING'], {
        description: 'The warning code.',
        default: undefined,
      }),
    ),
    helpLinks: t.Optional(
      t.Array(LinkSchema, {
        description: 'URL(s) pointing to additional information on handling the current warning.',
      }),
    ),
    warningMessage: t.Optional(LocalizedMessageSchema),
    warningTime: t.Optional(t.String({ description: 'The time the warning occurred.' })),
  },
  {
    description:
      'Represents migration resource warning information that can be used with google.rpc.Status message. MigrationWarning is used to present the user with warning information in migration operations.',
  },
)

export const ReplicationCycleSchema = t.Object(
  {
    cycleNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "The cycle's ordinal number.",
      }),
    ),
    endTime: t.Optional(t.String({ description: 'The time the replication cycle has ended.' })),
    error: t.Optional(StatusSchema),
    name: t.Optional(t.String({ description: 'The identifier of the ReplicationCycle.' })),
    progress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current progress in percentage of this cycle.',
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The current progress in percentage of this cycle. Was replaced by 'steps' field, which breaks down the cycle progression more accurately.",
      }),
    ),
    startTime: t.Optional(t.String({ description: 'The time the replication cycle has started.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'FAILED', 'SUCCEEDED'], {
        description: 'State of the ReplicationCycle.',
        default: undefined,
      }),
    ),
    steps: t.Optional(
      t.Array(CycleStepSchema, {
        description: "The cycle's steps list representing its progress.",
      }),
    ),
    totalPauseDuration: t.Optional(
      t.String({ description: 'The accumulated duration the replication cycle was paused.' }),
    ),
    warnings: t.ReadonlyOptional(
      t.Array(MigrationWarningSchema, {
        description: 'Output only. Warnings that occurred during the cycle.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'ReplicationCycle contains information about the current replication cycle status.',
  },
)

export const ShuttingDownSourceVMStepSchema = t.Object(
  {},
  { description: 'ShuttingDownSourceVMStep contains specific step details.' },
)

export const CutoverStepSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The time the step has ended.' })),
    finalSync: t.Optional(ReplicationCycleSchema),
    instantiatingMigratedVm: t.Optional(InstantiatingMigratedVMStepSchema),
    preparingVmDisks: t.Optional(PreparingVMDisksStepSchema),
    previousReplicationCycle: t.Optional(ReplicationCycleSchema),
    shuttingDownSourceVm: t.Optional(ShuttingDownSourceVMStepSchema),
    startTime: t.Optional(t.String({ description: 'The time the step has started.' })),
  },
  { description: 'CutoverStep holds information about the cutover step progress.' },
)

export const CutoverJobSchema = t.Object(
  {
    computeEngineTargetDetails: t.ReadonlyOptional(ComputeEngineTargetDetailsSchema),
    computeEngineVmDetails: t.ReadonlyOptional(TargetVMDetailsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the cutover job had finished.',
        readOnly: true,
      }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the cutover job.', readOnly: true }),
    ),
    progress: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The current progress in percentage of the cutover job.',
        readOnly: true,
      }),
    ),
    progressPercent: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The current progress in percentage of the cutover job.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'FAILED',
          'SUCCEEDED',
          'CANCELLED',
          'CANCELLING',
          'ACTIVE',
          'ADAPTING_OS',
        ],
        {
          description: 'Output only. State of the cutover job.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    stateMessage: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A message providing possible extra details about the current state.',
        readOnly: true,
      }),
    ),
    stateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the state was last updated.',
        readOnly: true,
      }),
    ),
    steps: t.ReadonlyOptional(
      t.Array(CutoverStepSchema, {
        description: 'Output only. The cutover steps list representing its progress.',
        readOnly: true,
      }),
    ),
    targetDetails: t.ReadonlyOptional(TargetVMDetailsSchema),
  },
  {
    description:
      'CutoverJob message describes a cutover of a migrating VM. The CutoverJob is the operation of shutting down the VM, creating a snapshot and clonning the VM using the replicated snapshot.',
  },
)

export const UpgradeStatusSchema = t.Object(
  {
    error: t.Optional(StatusSchema),
    previousVersion: t.Optional(t.String({ description: 'The version from which we upgraded.' })),
    startTime: t.Optional(t.String({ description: 'The time the operation was started.' })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'RUNNING', 'FAILED', 'SUCCEEDED'], {
        description: 'The state of the upgradeAppliance operation.',
        default: undefined,
      }),
    ),
    version: t.Optional(t.String({ description: 'The version to upgrade to.' })),
  },
  { description: 'UpgradeStatus contains information about upgradeAppliance operation.' },
)

export const DatacenterConnectorSchema = t.Object(
  {
    applianceInfrastructureVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
        readOnly: true,
      }),
    ),
    applianceSoftwareVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
        readOnly: true,
      }),
    ),
    availableVersions: t.ReadonlyOptional(AvailableUpdatesSchema),
    bucket: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The communication channel between the datacenter connector and Google Cloud.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time the connector was created (as an API call, not when it was actually installed).',
        readOnly: true,
      }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    name: t.ReadonlyOptional(
      t.String({ description: "Output only. The connector's name.", readOnly: true }),
    ),
    registrationId: t.Optional(
      t.String({
        description:
          'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'The service account to use in the connector when communicating with the cloud.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'OFFLINE', 'FAILED', 'ACTIVE'], {
        description:
          'Output only. State of the DatacenterConnector, as determined by the health checks.',
        readOnly: true,
        default: undefined,
      }),
    ),
    stateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the state was last set.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last time the connector was updated with an API call.',
        readOnly: true,
      }),
    ),
    upgradeStatus: t.ReadonlyOptional(UpgradeStatusSchema),
    version: t.Optional(
      t.String({
        description:
          'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
      }),
    ),
  },
  {
    description:
      'DatacenterConnector message describes a connector between the Source and Google Cloud, which is installed on a vmware datacenter (an OVA vm installed by the user) to connect the Datacenter to Google Cloud and support vm migration data transfer.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const VmwareVmDetailsSchema = t.Object(
  {
    bootOption: t.ReadonlyOptional(
      t.UnionEnum(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS'], {
        description: 'Output only. The VM Boot Option.',
        readOnly: true,
        default: undefined,
      }),
    ),
    committedStorage: t.Optional(
      t.String({ description: 'The total size of the storage allocated to the VM in MB.' }),
    ),
    committedStorageMb: t.Optional(
      t.String({ description: 'The total size of the storage allocated to the VM in MB.' }),
    ),
    cpuCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of cpus in the VM.',
      }),
    ),
    datacenterDescription: t.Optional(
      t.String({
        description: "The descriptive name of the vCenter's datacenter this VM is contained in.",
      }),
    ),
    datacenterId: t.Optional(
      t.String({ description: "The id of the vCenter's datacenter this VM is contained in." }),
    ),
    diskCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of disks the VM has.',
      }),
    ),
    displayName: t.Optional(
      t.String({
        description: 'The display name of the VM. Note that this is not necessarily unique.',
      }),
    ),
    guestDescription: t.Optional(
      t.String({
        description:
          "The VM's OS. See for example https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html for types of strings this might hold.",
      }),
    ),
    memoryMb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The size of the memory of the VM in MB.',
      }),
    ),
    powerState: t.Optional(
      t.UnionEnum(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED'], {
        description: 'The power state of the VM at the moment list was taken.',
        default: undefined,
      }),
    ),
    uuid: t.Optional(t.String({ description: 'The unique identifier of the VM in vCenter.' })),
    vmId: t.Optional(
      t.String({
        description:
          "The VM's id in the source (note that this is not the MigratingVm's id). This is the moref id of the VM.",
      }),
    ),
  },
  { description: 'VmwareVmDetails describes a VM in vCenter.' },
)

export const VmwareVmsDetailsSchema = t.Object(
  {
    details: t.Optional(
      t.Array(VmwareVmDetailsSchema, { description: 'The details of the vmware VMs.' }),
    ),
  },
  { description: 'VmwareVmsDetails describes VMs in vCenter.' },
)

export const FetchInventoryResponseSchema = t.Object(
  {
    awsVms: t.Optional(AwsVmsDetailsSchema),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp when the source was last queried (if the result is from the cache).',
        readOnly: true,
      }),
    ),
    vmwareVms: t.Optional(VmwareVmsDetailsSchema),
  },
  { description: 'Response message for fetchInventory.' },
)

export const FinalizeMigrationRequestSchema = t.Object(
  {},
  { description: "Request message for 'FinalizeMigration' request." },
)

export const GroupSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The create time timestamp.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'User-provided description of the group.' })),
    displayName: t.Optional(
      t.String({
        description: 'Display name is a user defined name for this group which can be updated.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The Group name.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The update time timestamp.', readOnly: true }),
    ),
  },
  {
    description:
      "Describes message for 'Group' resource. The Group is a collections of several MigratingVms.",
  },
)

export const ListCloneJobsResponseSchema = t.Object(
  {
    cloneJobs: t.ReadonlyOptional(
      t.Array(CloneJobSchema, {
        description: 'Output only. The list of clone jobs response.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListCloneJobs' request." },
)

export const ListCutoverJobsResponseSchema = t.Object(
  {
    cutoverJobs: t.ReadonlyOptional(
      t.Array(CutoverJobSchema, {
        description: 'Output only. The list of cutover jobs response.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListCutoverJobs' request." },
)

export const ListDatacenterConnectorsResponseSchema = t.Object(
  {
    datacenterConnectors: t.ReadonlyOptional(
      t.Array(DatacenterConnectorSchema, {
        description: 'Output only. The list of sources response.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListDatacenterConnectors' request." },
)

export const ListGroupsResponseSchema = t.Object(
  {
    groups: t.ReadonlyOptional(
      t.Array(GroupSchema, {
        description: 'Output only. The list of groups response.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListGroups' request." },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const ReplicationSyncSchema = t.Object(
  {
    lastSyncTime: t.Optional(
      t.String({
        description:
          'The most updated snapshot created time in the source that finished replication.',
      }),
    ),
  },
  { description: 'ReplicationSync contain information about the last replica sync to the cloud.' },
)

export const SchedulePolicySchema = t.Object(
  {
    idleDuration: t.Optional(
      t.String({ description: 'The idle duration between replication stages.' }),
    ),
    skipOsAdaptation: t.Optional(
      t.Boolean({
        description:
          "A flag to indicate whether to skip OS adaptation during the replication sync. OS adaptation is a process where the VM's operating system undergoes changes and adaptations to fully function on Compute Engine.",
      }),
    ),
  },
  { description: 'A policy for scheduling replications.' },
)

export const MigratingVmSchema = t.Object(
  {
    awsSourceVmDetails: t.ReadonlyOptional(AwsSourceVmDetailsSchema),
    computeEngineTargetDefaults: t.Optional(ComputeEngineTargetDefaultsSchema),
    computeEngineVmDefaults: t.Optional(TargetVMDetailsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
        readOnly: true,
      }),
    ),
    currentSyncInfo: t.ReadonlyOptional(ReplicationCycleSchema),
    cutoverForecast: t.ReadonlyOptional(CutoverForecastSchema),
    description: t.Optional(
      t.String({ description: 'The description attached to the migrating VM by the user.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The display name attached to the MigratingVm by the user.' }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    group: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The labels of the migrating VM.' }),
    ),
    lastReplicationCycle: t.ReadonlyOptional(ReplicationCycleSchema),
    lastSync: t.ReadonlyOptional(ReplicationSyncSchema),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The identifier of the MigratingVm.', readOnly: true }),
    ),
    policy: t.Optional(SchedulePolicySchema),
    recentCloneJobs: t.ReadonlyOptional(
      t.Array(CloneJobSchema, {
        description:
          'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        readOnly: true,
      }),
    ),
    recentCutoverJobs: t.ReadonlyOptional(
      t.Array(CutoverJobSchema, {
        description:
          'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        readOnly: true,
      }),
    ),
    sourceVmId: t.Optional(
      t.String({
        description:
          "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'READY',
          'FIRST_SYNC',
          'ACTIVE',
          'CUTTING_OVER',
          'CUTOVER',
          'FINAL_SYNC',
          'PAUSED',
          'FINALIZING',
          'FINALIZED',
          'ERROR',
        ],
        {
          description: 'Output only. State of the MigratingVm.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    stateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last time the migrating VM state was updated.',
        readOnly: true,
      }),
    ),
    targetDefaults: t.Optional(TargetVMDetailsSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last time the migrating VM resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'MigratingVm describes the VM that will be migrated from a Source environment and its replication state.',
  },
)

export const ListMigratingVmsResponseSchema = t.Object(
  {
    migratingVms: t.ReadonlyOptional(
      t.Array(MigratingVmSchema, {
        description: 'Output only. The list of Migrating VMs response.',
        readOnly: true,
      }),
    ),
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListMigratingVms' request." },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const ListReplicationCyclesResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    replicationCycles: t.ReadonlyOptional(
      t.Array(ReplicationCycleSchema, {
        description: 'Output only. The list of replication cycles response.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListReplicationCycles' request." },
)

export const VmwareSourceDetailsSchema = t.Object(
  {
    password: t.Optional(
      t.String({
        description:
          'Input only. The credentials password. This is write only and can not be read in a GET operation.',
      }),
    ),
    thumbprint: t.Optional(
      t.String({ description: 'The thumbprint representing the certificate for the vcenter.' }),
    ),
    username: t.Optional(t.String({ description: 'The credentials username.' })),
    vcenterIp: t.Optional(
      t.String({ description: 'The ip address of the vcenter this Source represents.' }),
    ),
  },
  {
    description:
      'VmwareSourceDetails message describes a specific source details for the vmware source type.',
  },
)

export const SourceSchema = t.Object(
  {
    aws: t.Optional(AwsSourceDetailsSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The create time timestamp.', readOnly: true }),
    ),
    description: t.Optional(t.String({ description: 'User-provided description of the source.' })),
    error: t.ReadonlyOptional(StatusSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The labels of the source.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The Source name.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The update time timestamp.', readOnly: true }),
    ),
    vmware: t.Optional(VmwareSourceDetailsSchema),
  },
  {
    description:
      'Source message describes a specific vm migration Source resource. It contains the source environment information.',
  },
)

export const ListSourcesResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    sources: t.ReadonlyOptional(
      t.Array(SourceSchema, {
        description: 'Output only. The list of sources response.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListSources' request." },
)

export const TargetProjectSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: "The target project's description." })),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the target project.', readOnly: true }),
    ),
    project: t.Optional(
      t.String({ description: 'The target project ID (number) or project name.' }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The last time the target project resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'TargetProject message represents a target Compute Engine project for a migration or a clone.',
  },
)

export const ListTargetProjectsResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    targetProjects: t.ReadonlyOptional(
      t.Array(TargetProjectSchema, {
        description: 'Output only. The list of target response.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListTargetProjects' call." },
)

export const VmUtilizationMetricsSchema = t.Object(
  {
    cpuAverage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Average CPU usage, percent.',
      }),
    ),
    cpuAveragePercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Average CPU usage, percent.',
      }),
    ),
    cpuMax: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max CPU usage, percent.',
      }),
    ),
    cpuMaxPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max CPU usage, percent.',
      }),
    ),
    diskIoRateAverage: t.Optional(
      t.String({ description: 'Average disk IO rate, in kilobytes per second.' }),
    ),
    diskIoRateAverageKbps: t.Optional(
      t.String({ description: 'Average disk IO rate, in kilobytes per second.' }),
    ),
    diskIoRateMax: t.Optional(
      t.String({ description: 'Max disk IO rate, in kilobytes per second.' }),
    ),
    diskIoRateMaxKbps: t.Optional(
      t.String({ description: 'Max disk IO rate, in kilobytes per second.' }),
    ),
    memoryAverage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Average memory usage, percent.',
      }),
    ),
    memoryAveragePercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Average memory usage, percent.',
      }),
    ),
    memoryMax: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max memory usage, percent.',
      }),
    ),
    memoryMaxPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Max memory usage, percent.',
      }),
    ),
    networkThroughputAverage: t.Optional(
      t.String({
        description:
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
    networkThroughputAverageKbps: t.Optional(
      t.String({
        description:
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
    networkThroughputMax: t.Optional(
      t.String({
        description:
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
    networkThroughputMaxKbps: t.Optional(
      t.String({
        description:
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      }),
    ),
  },
  { description: 'Utilization metrics values for a single VM.' },
)

export const VmUtilizationInfoSchema = t.Object(
  {
    utilization: t.Optional(VmUtilizationMetricsSchema),
    vmId: t.Optional(t.String({ description: "The VM's ID in the source." })),
    vmwareVmDetails: t.Optional(VmwareVmDetailsSchema),
  },
  { description: 'Utilization information of a single VM.' },
)

export const UtilizationReportSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'The report display name, as assigned by the user.' }),
    ),
    error: t.ReadonlyOptional(StatusSchema),
    frameEndTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The report unique name.', readOnly: true }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'SUCCEEDED', 'FAILED'], {
        description: 'Output only. Current state of the report.',
        readOnly: true,
        default: undefined,
      }),
    ),
    stateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the state was last set.', readOnly: true }),
    ),
    timeFrame: t.Optional(
      t.UnionEnum(['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR'], {
        description: 'Time frame of the report.',
        default: undefined,
      }),
    ),
    vmCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of VMs included in the report.',
        readOnly: true,
      }),
    ),
    vms: t.Optional(
      t.Array(VmUtilizationInfoSchema, {
        description:
          'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
      }),
    ),
    vmsCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Total number of VMs included in the report.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Utilization report details the utilization (CPU, memory, etc.) of selected source VMs.',
  },
)

export const ListUtilizationReportsResponseSchema = t.Object(
  {
    nextPageToken: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      }),
    ),
    unreachable: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Locations that could not be reached.',
        readOnly: true,
      }),
    ),
    utilizationReports: t.ReadonlyOptional(
      t.Array(UtilizationReportSchema, {
        description: 'Output only. The list of reports.',
        readOnly: true,
      }),
    ),
  },
  { description: "Response message for 'ListUtilizationReports' request." },
)

export const MigrationErrorSchema = t.Object(
  {
    actionItem: t.ReadonlyOptional(LocalizedMessageSchema),
    code: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'ERROR_CODE_UNSPECIFIED',
          'UNKNOWN_ERROR',
          'SOURCE_VALIDATION_ERROR',
          'SOURCE_REPLICATION_ERROR',
          'TARGET_REPLICATION_ERROR',
          'OS_ADAPTATION_ERROR',
          'CLONE_ERROR',
          'CUTOVER_ERROR',
          'UTILIZATION_REPORT_ERROR',
          'APPLIANCE_UPGRADE_ERROR',
        ],
        { description: 'Output only. The error code.', readOnly: true, default: undefined },
      ),
    ),
    errorMessage: t.ReadonlyOptional(LocalizedMessageSchema),
    errorTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the error occurred.', readOnly: true }),
    ),
    helpLinks: t.ReadonlyOptional(
      t.Array(LinkSchema, {
        description:
          'Output only. URL(s) pointing to additional information on handling the current error.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents migration resource error information that can be used with google.rpc.Status message. MigrationError is used to present the user with error information in migration operations.',
  },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const PauseMigrationRequestSchema = t.Object(
  {},
  { description: "Request message for 'PauseMigration' request." },
)

export const RemoveGroupMigrationRequestSchema = t.Object(
  { migratingVm: t.Optional(t.String({ description: 'The MigratingVm to remove.' })) },
  { description: "Request message for 'RemoveMigration' request." },
)

export const ResumeMigrationRequestSchema = t.Object(
  {},
  { description: "Request message for 'ResumeMigration' request." },
)

export const StartMigrationRequestSchema = t.Object(
  {},
  { description: "Request message for 'StartMigrationRequest' request." },
)

export const UpgradeApplianceRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: "Request message for 'UpgradeAppliance' request." },
)
