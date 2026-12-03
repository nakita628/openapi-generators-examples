import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessKeyCredentialsSchema = type({
  'accessKeyId?': type('string').describe('AWS access key ID.'),
  'secretAccessKey?': type('string').describe('Input only. AWS secret access key.'),
  'sessionToken?': type('string').describe(
    'Input only. AWS session token. Used only when AWS security token service (STS) is responsible for creating the temporary credentials.',
  ),
}).describe('Message describing AWS Credentials using access key id and secret.')

export type AccessKeyCredentials = typeof AccessKeyCredentialsSchema.infer

export const AdaptingOSStepSchema = type({}).describe(
  'AdaptingOSStep contains specific step details.',
)

export type AdaptingOSStep = typeof AdaptingOSStepSchema.infer

export const AddGroupMigrationRequestSchema = type({
  'migratingVm?': type('string').describe('The full path name of the MigratingVm to add.'),
}).describe("Request message for 'AddGroupMigration' request.")

export type AddGroupMigrationRequest = typeof AddGroupMigrationRequestSchema.infer

export const ApplianceVersionSchema = type({
  'critical?': type('boolean').describe(
    "Determine whether it's critical to upgrade the appliance to this version.",
  ),
  'releaseNotesUri?': type('string').describe(
    'Link to a page that contains the version release notes.',
  ),
  'uri?': type('string').describe('A link for downloading the version.'),
  'version?': type('string').describe('The appliance version.'),
}).describe('Describes an appliance version.')

export type ApplianceVersion = typeof ApplianceVersionSchema.infer

export const AppliedLicenseSchema = type({
  'osLicense?': type('string').describe(
    "The OS license returned from the adaptation module's report.",
  ),
  'type?': type("'TYPE_UNSPECIFIED' | 'NONE' | 'PAYG' | 'BYOL'").describe(
    'The license type that was used in OS adaptation.',
  ),
}).describe('AppliedLicense holds the license data returned by adaptation module report.')

export type AppliedLicense = typeof AppliedLicenseSchema.infer

export const AvailableUpdatesSchema = type({
  'inPlaceUpdate?': ApplianceVersionSchema.describe(
    'The latest version for in place update. The current appliance can be updated to this version using the API or m4c CLI.',
  ),
  'newDeployableAppliance?': ApplianceVersionSchema.describe(
    "The newest deployable version of the appliance. The current appliance can't be updated into this version, and the owner must manually deploy this OVA to a new appliance.",
  ),
}).describe('Holds informatiom about the available versions for upgrade.')

export type AvailableUpdates = typeof AvailableUpdatesSchema.infer

export const AwsSecurityGroupSchema = type({
  'id?': type('string').describe('The AWS security group id.'),
  'name?': type('string').describe('The AWS security group name.'),
}).describe('AwsSecurityGroup describes a security group of an AWS VM.')

export type AwsSecurityGroup = typeof AwsSecurityGroupSchema.infer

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

export const TagSchema = type({
  'key?': type('string').describe('Key of tag.'),
  'value?': type('string').describe('Value of tag.'),
}).describe('Tag is an AWS tag representation.')

export type Tag = typeof TagSchema.infer

export const AwsSourceDetailsSchema = type({
  'accessKeyCreds?': AccessKeyCredentialsSchema.describe(
    'AWS Credentials using access key id and secret.',
  ),
  'awsRegion?': type('string').describe(
    'Immutable. The AWS region that the source VMs will be migrated from.',
  ),
  'error?': StatusSchema.describe(
    'Output only. Provides details on the state of the Source in case of an error.',
  ),
  'inventorySecurityGroupNames?': type('string[]').describe(
    'AWS security group names to limit the scope of the source inventory.',
  ),
  'inventoryTagList?': type(TagSchema)
    .array()
    .describe('AWS resource tags to limit the scope of the source inventory.'),
  'migrationResourcesUserTags?': type({ '[string]': 'string' }).describe(
    'User specified tags to add to every M2VM generated resource in AWS. These tags will be set in addition to the default tags that are set as part of the migration process. The tags must not begin with the reserved prefix `m2vm`.',
  ),
  'publicIp?': type('string').describe(
    "Output only. The source's public IP. All communication initiated by this source will originate from this IP.",
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'FAILED' | 'ACTIVE'").describe(
    'Output only. State of the source as determined by the health check.',
  ),
}).describe('AwsSourceDetails message describes a specific source details for the AWS source type.')

export type AwsSourceDetails = typeof AwsSourceDetailsSchema.infer

export const AwsSourceVmDetailsSchema = type({
  'committedStorageBytes?': type('string').describe(
    'The total size of the disks being migrated in bytes.',
  ),
  'firmware?': type("'FIRMWARE_UNSPECIFIED' | 'EFI' | 'BIOS'").describe(
    'The firmware type of the source VM.',
  ),
}).describe('Represent the source AWS VM details.')

export type AwsSourceVmDetails = typeof AwsSourceVmDetailsSchema.infer

export const AwsVmDetailsSchema = type({
  'architecture?': type(
    "'VM_ARCHITECTURE_UNSPECIFIED' | 'I386' | 'X86_64' | 'ARM64' | 'X86_64_MAC'",
  ).describe('The CPU architecture.'),
  'bootOption?': type("'BOOT_OPTION_UNSPECIFIED' | 'EFI' | 'BIOS'").describe('The VM Boot Option.'),
  'committedStorageMb?': type('string').describe(
    'The total size of the storage allocated to the VM in MB.',
  ),
  'cpuCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of cpus the VM has.',
  ),
  'diskCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of disks the VM has.',
  ),
  'displayName?': type('string').describe(
    'The display name of the VM. Note that this value is not necessarily unique.',
  ),
  'instanceType?': type('string').describe('The instance type of the VM.'),
  'memoryMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The memory size of the VM in MB.',
  ),
  'osDescription?': type('string').describe("The VM's OS."),
  'powerState?': type(
    "'POWER_STATE_UNSPECIFIED' | 'ON' | 'OFF' | 'SUSPENDED' | 'PENDING'",
  ).describe('Output only. The power state of the VM at the moment list was taken.'),
  'securityGroups?': type(AwsSecurityGroupSchema)
    .array()
    .describe('The security groups the VM belongs to.'),
  'sourceDescription?': type('string').describe(
    "The descriptive name of the AWS's source this VM is connected to.",
  ),
  'sourceId?': type('string').describe("The id of the AWS's source this VM is connected to."),
  'tags?': type({ '[string]': 'string' }).describe('The tags of the VM.'),
  'virtualizationType?': type(
    "'VM_VIRTUALIZATION_TYPE_UNSPECIFIED' | 'HVM' | 'PARAVIRTUAL'",
  ).describe('The virtualization type.'),
  'vmId?': type('string').describe('The VM ID in AWS.'),
  'vpcId?': type('string').describe('The VPC ID the VM belongs to.'),
  'zone?': type('string').describe('The AWS zone of the VM.'),
}).describe('AwsVmDetails describes a VM in AWS.')

export type AwsVmDetails = typeof AwsVmDetailsSchema.infer

export const AwsVmsDetailsSchema = type({
  'details?': type(AwsVmDetailsSchema).array().describe('The details of the AWS VMs.'),
}).describe('AWSVmsDetails describes VMs in AWS.')

export type AwsVmsDetails = typeof AwsVmsDetailsSchema.infer

export const CancelCloneJobRequestSchema = type({}).describe(
  "Request message for 'CancelCloneJob' request.",
)

export type CancelCloneJobRequest = typeof CancelCloneJobRequestSchema.infer

export const CancelCutoverJobRequestSchema = type({}).describe(
  "Request message for 'CancelCutoverJob' request.",
)

export type CancelCutoverJobRequest = typeof CancelCutoverJobRequestSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const SchedulingNodeAffinitySchema = type({
  'key?': type('string').describe('The label key of Node resource to reference.'),
  'operator?': type("'OPERATOR_UNSPECIFIED' | 'IN' | 'NOT_IN'").describe(
    'The operator to use for the node resources specified in the `values` parameter.',
  ),
  'values?': type('string[]').describe('Corresponds to the label values of Node resource.'),
}).describe(
  'Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled. Based on https://cloud.google.com/compute/docs/reference/rest/v1/instances/setScheduling',
)

export type SchedulingNodeAffinity = typeof SchedulingNodeAffinitySchema.infer

export const ComputeSchedulingSchema = type({
  'automaticRestart?': 'boolean',
  'minNodeCpus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node. Ignored if no node_affinites are configured.',
  ),
  'nodeAffinities?': type(SchedulingNodeAffinitySchema)
    .array()
    .describe('A set of node affinity and anti-affinity configurations for sole tenant nodes.'),
  'onHostMaintenance?': type(
    "'ON_HOST_MAINTENANCE_UNSPECIFIED' | 'TERMINATE' | 'MIGRATE'",
  ).describe(
    'How the instance should behave when the host machine undergoes maintenance that may temporarily impact instance performance.',
  ),
  'restartType?': type(
    "'RESTART_TYPE_UNSPECIFIED' | 'AUTOMATIC_RESTART' | 'NO_AUTOMATIC_RESTART'",
  ).describe(
    'Whether the Instance should be automatically restarted whenever it is terminated by Compute Engine (not terminated by user). This configuration is identical to `automaticRestart` field in Compute Engine create instance under scheduling. It was changed to an enum (instead of a boolean) to match the default value in Compute Engine which is automatic restart.',
  ),
}).describe(
  'Scheduling information for VM on maintenance/restart behaviour and node allocation in sole tenant nodes.',
)

export type ComputeScheduling = typeof ComputeSchedulingSchema.infer

export const NetworkInterfaceSchema = type({
  'externalIp?': type('string').describe('The external IP to define in the NIC.'),
  'internalIp?': type('string').describe(
    'The internal IP to define in the NIC. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
  ),
  'network?': type('string').describe('The network to connect the NIC to.'),
  'subnetwork?': type('string').describe('The subnetwork to connect the NIC to.'),
}).describe('NetworkInterface represents a NIC of a VM.')

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const ComputeEngineTargetDetailsSchema = type({
  'additionalLicenses?': type('string[]').describe('Additional licenses to assign to the VM.'),
  'appliedLicense?': AppliedLicenseSchema.describe(
    'The OS license returned from the adaptation module report.',
  ),
  'bootOption?': type(
    "'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED' | 'COMPUTE_ENGINE_BOOT_OPTION_EFI' | 'COMPUTE_ENGINE_BOOT_OPTION_BIOS'",
  ).describe('The VM Boot Option, as set in the source vm.'),
  'computeScheduling?': ComputeSchedulingSchema.describe(
    'Compute instance scheduling information (if empty default is used).',
  ),
  'diskType?': type(
    "'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED' | 'COMPUTE_ENGINE_DISK_TYPE_STANDARD' | 'COMPUTE_ENGINE_DISK_TYPE_SSD' | 'COMPUTE_ENGINE_DISK_TYPE_BALANCED'",
  ).describe('The disk type to use in the VM.'),
  'hostname?': type('string').describe('The hostname to assign to the VM.'),
  'labels?': type({ '[string]': 'string' }).describe('A map of labels to associate with the VM.'),
  'licenseType?': type(
    "'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT' | 'COMPUTE_ENGINE_LICENSE_TYPE_PAYG' | 'COMPUTE_ENGINE_LICENSE_TYPE_BYOL'",
  ).describe('The license type to use in OS adaptation.'),
  'machineType?': type('string').describe('The machine type to create the VM with.'),
  'machineTypeSeries?': type('string').describe('The machine type series to create the VM with.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'The metadata key/value pairs to assign to the VM.',
  ),
  'networkInterfaces?': type(NetworkInterfaceSchema)
    .array()
    .describe('List of NICs connected to this VM.'),
  'networkTags?': type('string[]').describe('A map of network tags to associate with the VM.'),
  'project?': type('string').describe('The Google Cloud target project ID or project name.'),
  'secureBoot?': type('boolean').describe(
    'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
  ),
  'serviceAccount?': type('string').describe('The service account to associate the VM with.'),
  'vmName?': type('string').describe('The name of the VM to create.'),
  'zone?': type('string').describe('The zone in which to create the VM.'),
}).describe(
  'ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.',
)

export type ComputeEngineTargetDetails = typeof ComputeEngineTargetDetailsSchema.infer

export const TargetVMDetailsSchema = type({
  'appliedLicense?': AppliedLicenseSchema.describe(
    'Output only. The OS license returned from the adaptation module report.',
  ),
  'bootOption?': type("'BOOT_OPTION_UNSPECIFIED' | 'EFI' | 'BIOS'").describe(
    'Output only. The VM Boot Option, as set in the source vm.',
  ),
  'computeScheduling?': ComputeSchedulingSchema.describe(
    'Compute instance scheduling information (if empty default is used).',
  ),
  'diskType?': type("'DISK_TYPE_UNSPECIFIED' | 'STANDARD' | 'BALANCED' | 'SSD'").describe(
    'The disk type to use in the VM.',
  ),
  'externalIp?': type('string').describe('The external IP to define in the VM.'),
  'internalIp?': type('string').describe(
    'The internal IP to define in the VM. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('A map of labels to associate with the VM.'),
  'licenseType?': type("'DEFAULT' | 'PAYG' | 'BYOL'").describe(
    'The license type to use in OS adaptation.',
  ),
  'machineType?': type('string').describe('The machine type to create the VM with.'),
  'machineTypeSeries?': type('string').describe('The machine type series to create the VM with.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'The metadata key/value pairs to assign to the VM.',
  ),
  'name?': type('string').describe('The name of the VM to create.'),
  'network?': type('string').describe('The network to connect the VM to.'),
  'networkInterfaces?': type(NetworkInterfaceSchema)
    .array()
    .describe('List of NICs connected to this VM.'),
  'networkTags?': type('string[]').describe('A map of network tags to associate with the VM.'),
  'project?': type('string').describe('Output only. The project in which to create the VM.'),
  'secureBoot?': type('boolean').describe(
    'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
  ),
  'serviceAccount?': type('string').describe('The service account to associate the VM with.'),
  'subnetwork?': type('string').describe('The subnetwork to connect the VM to.'),
  'targetProject?': type('string').describe(
    'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
  ),
  'zone?': type('string').describe('The zone in which to create the VM.'),
}).describe(
  'TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.',
)

export type TargetVMDetails = typeof TargetVMDetailsSchema.infer

export const InstantiatingMigratedVMStepSchema = type({}).describe(
  'InstantiatingMigratedVMStep contains specific step details.',
)

export type InstantiatingMigratedVMStep = typeof InstantiatingMigratedVMStepSchema.infer

export const PreparingVMDisksStepSchema = type({}).describe(
  'PreparingVMDisksStep contains specific step details.',
)

export type PreparingVMDisksStep = typeof PreparingVMDisksStepSchema.infer

export const CloneStepSchema = type({
  'adaptingOs?': AdaptingOSStepSchema.describe('Adapting OS step.'),
  'endTime?': type('string').describe('The time the step has ended.'),
  'instantiatingMigratedVm?': InstantiatingMigratedVMStepSchema.describe(
    'Instantiating migrated VM step.',
  ),
  'preparingVmDisks?': PreparingVMDisksStepSchema.describe('Preparing VM disks step.'),
  'startTime?': type('string').describe('The time the step has started.'),
}).describe('CloneStep holds information about the clone step progress.')

export type CloneStep = typeof CloneStepSchema.infer

export const CloneJobSchema = type({
  'computeEngineTargetDetails?': ComputeEngineTargetDetailsSchema.describe(
    'Output only. Details of the target VM in Compute Engine.',
  ),
  'computeEngineVmDetails?': TargetVMDetailsSchema.describe(
    'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
  ),
  'endTime?': type('string').describe('Output only. The time the clone job was ended.'),
  'error?': StatusSchema.describe(
    "Output only. Provides details for the errors that led to the Clone Job's state.",
  ),
  'name?': type('string').describe('Output only. The name of the clone.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'ACTIVE' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | 'CANCELLING' | 'ADAPTING_OS'",
  ).describe('Output only. State of the clone job.'),
  'stateTime?': type('string').describe('Output only. The time the state was last updated.'),
  'steps?': type(CloneStepSchema)
    .array()
    .describe('Output only. The clone steps list representing its progress.'),
  'targetDetails?': TargetVMDetailsSchema.describe(
    'Output only. Details of the VM to create as the target of this clone job. Deprecated: Use compute_engine_target_details instead.',
  ),
}).describe(
  'CloneJob describes the process of creating a clone of a MigratingVM to the requested target based on the latest successful uploaded snapshots. While the migration cycles of a MigratingVm take place, it is possible to verify the uploaded VM can be started in the cloud, by creating a clone. The clone can be created without any downtime, and it is created using the latest snapshots which are already in the cloud. The cloneJob is only responsible for its work, not its products, which means once it is finished, it will never touch the instance it created. It will only delete it in case of the CloneJob being cancelled or upon failure to clone.',
)

export type CloneJob = typeof CloneJobSchema.infer

export const ComputeEngineTargetDefaultsSchema = type({
  'additionalLicenses?': type('string[]').describe('Additional licenses to assign to the VM.'),
  'appliedLicense?': AppliedLicenseSchema.describe(
    'Output only. The OS license returned from the adaptation module report.',
  ),
  'bootOption?': type(
    "'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED' | 'COMPUTE_ENGINE_BOOT_OPTION_EFI' | 'COMPUTE_ENGINE_BOOT_OPTION_BIOS'",
  ).describe('Output only. The VM Boot Option, as set in the source vm.'),
  'computeScheduling?': ComputeSchedulingSchema.describe(
    'Compute instance scheduling information (if empty default is used).',
  ),
  'diskType?': type(
    "'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED' | 'COMPUTE_ENGINE_DISK_TYPE_STANDARD' | 'COMPUTE_ENGINE_DISK_TYPE_SSD' | 'COMPUTE_ENGINE_DISK_TYPE_BALANCED'",
  ).describe('The disk type to use in the VM.'),
  'hostname?': type('string').describe('The hostname to assign to the VM.'),
  'labels?': type({ '[string]': 'string' }).describe('A map of labels to associate with the VM.'),
  'licenseType?': type(
    "'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT' | 'COMPUTE_ENGINE_LICENSE_TYPE_PAYG' | 'COMPUTE_ENGINE_LICENSE_TYPE_BYOL'",
  ).describe('The license type to use in OS adaptation.'),
  'machineType?': type('string').describe('The machine type to create the VM with.'),
  'machineTypeSeries?': type('string').describe('The machine type series to create the VM with.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'The metadata key/value pairs to assign to the VM.',
  ),
  'networkInterfaces?': type(NetworkInterfaceSchema)
    .array()
    .describe('List of NICs connected to this VM.'),
  'networkTags?': type('string[]').describe('A map of network tags to associate with the VM.'),
  'secureBoot?': type('boolean').describe(
    'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
  ),
  'serviceAccount?': type('string').describe('The service account to associate the VM with.'),
  'targetProject?': type('string').describe(
    'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
  ),
  'vmName?': type('string').describe('The name of the VM to create.'),
  'zone?': type('string').describe('The zone in which to create the VM.'),
}).describe(
  'ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.',
)

export type ComputeEngineTargetDefaults = typeof ComputeEngineTargetDefaultsSchema.infer

export const CutoverForecastSchema = type({
  'estimatedCutoverJobDuration?': type('string').describe(
    'Output only. Estimation of the CutoverJob duration.',
  ),
}).describe('CutoverForecast holds information about future CutoverJobs of a MigratingVm.')

export type CutoverForecast = typeof CutoverForecastSchema.infer

export const InitializingReplicationStepSchema = type({}).describe(
  'InitializingReplicationStep contains specific step details.',
)

export type InitializingReplicationStep = typeof InitializingReplicationStepSchema.infer

export const PostProcessingStepSchema = type({}).describe(
  'PostProcessingStep contains specific step details.',
)

export type PostProcessingStep = typeof PostProcessingStepSchema.infer

export const ReplicatingStepSchema = type({
  'lastThirtyMinutesAverageBytesPerSecond?': type('string').describe(
    'The source disks replication rate for the last 30 minutes in bytes per second.',
  ),
  'lastTwoMinutesAverageBytesPerSecond?': type('string').describe(
    'The source disks replication rate for the last 2 minutes in bytes per second.',
  ),
  'replicatedBytes?': type('string').describe('Replicated bytes in the step.'),
  'totalBytes?': type('string').describe('Total bytes to be handled in the step.'),
}).describe('ReplicatingStep contains specific step details.')

export type ReplicatingStep = typeof ReplicatingStepSchema.infer

export const CycleStepSchema = type({
  'endTime?': type('string').describe('The time the cycle step has ended.'),
  'initializingReplication?': InitializingReplicationStepSchema.describe(
    'Initializing replication step.',
  ),
  'postProcessing?': PostProcessingStepSchema.describe('Post processing step.'),
  'replicating?': ReplicatingStepSchema.describe('Replicating step.'),
  'startTime?': type('string').describe('The time the cycle step has started.'),
}).describe('CycleStep holds information about a step progress.')

export type CycleStep = typeof CycleStepSchema.infer

export const LocalizedMessageSchema = type({
  'locale?': type('string').describe(
    'The locale used following the specification defined at https://www.rfc-editor.org/rfc/bcp/bcp47.txt. Examples are: "en-US", "fr-CH", "es-MX"',
  ),
  'message?': type('string').describe('The localized error message in the above locale.'),
}).describe(
  'Provides a localized error message that is safe to return to the user which can be attached to an RPC error.',
)

export type LocalizedMessage = typeof LocalizedMessageSchema.infer

export const LinkSchema = type({
  'description?': type('string').describe('Describes what the link offers.'),
  'url?': type('string').describe('The URL of the link.'),
}).describe('Describes a URL link.')

export type Link = typeof LinkSchema.infer

export const MigrationWarningSchema = type({
  'actionItem?': LocalizedMessageSchema.describe('Suggested action for solving the warning.'),
  'code?': type("'WARNING_CODE_UNSPECIFIED' | 'ADAPTATION_WARNING'").describe('The warning code.'),
  'helpLinks?': type(LinkSchema)
    .array()
    .describe('URL(s) pointing to additional information on handling the current warning.'),
  'warningMessage?': LocalizedMessageSchema.describe('The localized warning message.'),
  'warningTime?': type('string').describe('The time the warning occurred.'),
}).describe(
  'Represents migration resource warning information that can be used with google.rpc.Status message. MigrationWarning is used to present the user with warning information in migration operations.',
)

export type MigrationWarning = typeof MigrationWarningSchema.infer

export const ReplicationCycleSchema = type({
  'cycleNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The cycle's ordinal number.",
  ),
  'endTime?': type('string').describe('The time the replication cycle has ended.'),
  'error?': StatusSchema.describe(
    'Provides details on the state of the cycle in case of an error.',
  ),
  'name?': type('string').describe('The identifier of the ReplicationCycle.'),
  'progress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current progress in percentage of this cycle.',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The current progress in percentage of this cycle. Was replaced by 'steps' field, which breaks down the cycle progression more accurately.",
  ),
  'startTime?': type('string').describe('The time the replication cycle has started.'),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'PAUSED' | 'FAILED' | 'SUCCEEDED'").describe(
    'State of the ReplicationCycle.',
  ),
  'steps?': type(CycleStepSchema)
    .array()
    .describe("The cycle's steps list representing its progress."),
  'totalPauseDuration?': type('string').describe(
    'The accumulated duration the replication cycle was paused.',
  ),
  'warnings?': type(MigrationWarningSchema)
    .array()
    .describe('Output only. Warnings that occurred during the cycle.'),
}).describe('ReplicationCycle contains information about the current replication cycle status.')

export type ReplicationCycle = typeof ReplicationCycleSchema.infer

export const ShuttingDownSourceVMStepSchema = type({}).describe(
  'ShuttingDownSourceVMStep contains specific step details.',
)

export type ShuttingDownSourceVMStep = typeof ShuttingDownSourceVMStepSchema.infer

export const CutoverStepSchema = type({
  'endTime?': type('string').describe('The time the step has ended.'),
  'finalSync?': ReplicationCycleSchema.describe('Final sync step.'),
  'instantiatingMigratedVm?': InstantiatingMigratedVMStepSchema.describe(
    'Instantiating migrated VM step.',
  ),
  'preparingVmDisks?': PreparingVMDisksStepSchema.describe('Preparing VM disks step.'),
  'previousReplicationCycle?': ReplicationCycleSchema.describe(
    'A replication cycle prior cutover step.',
  ),
  'shuttingDownSourceVm?': ShuttingDownSourceVMStepSchema.describe('Shutting down VM step.'),
  'startTime?': type('string').describe('The time the step has started.'),
}).describe('CutoverStep holds information about the cutover step progress.')

export type CutoverStep = typeof CutoverStepSchema.infer

export const CutoverJobSchema = type({
  'computeEngineTargetDetails?': ComputeEngineTargetDetailsSchema.describe(
    'Output only. Details of the target VM in Compute Engine.',
  ),
  'computeEngineVmDetails?': TargetVMDetailsSchema.describe(
    'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
  ),
  'endTime?': type('string').describe('Output only. The time the cutover job had finished.'),
  'error?': StatusSchema.describe(
    "Output only. Provides details for the errors that led to the Cutover Job's state.",
  ),
  'name?': type('string').describe('Output only. The name of the cutover job.'),
  'progress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The current progress in percentage of the cutover job.',
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The current progress in percentage of the cutover job.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | 'CANCELLING' | 'ACTIVE' | 'ADAPTING_OS'",
  ).describe('Output only. State of the cutover job.'),
  'stateMessage?': type('string').describe(
    'Output only. A message providing possible extra details about the current state.',
  ),
  'stateTime?': type('string').describe('Output only. The time the state was last updated.'),
  'steps?': type(CutoverStepSchema)
    .array()
    .describe('Output only. The cutover steps list representing its progress.'),
  'targetDetails?': TargetVMDetailsSchema.describe(
    'Output only. Details of the VM to create as the target of this cutover job. Deprecated: Use compute_engine_target_details instead.',
  ),
}).describe(
  'CutoverJob message describes a cutover of a migrating VM. The CutoverJob is the operation of shutting down the VM, creating a snapshot and clonning the VM using the replicated snapshot.',
)

export type CutoverJob = typeof CutoverJobSchema.infer

export const UpgradeStatusSchema = type({
  'error?': StatusSchema.describe(
    'Provides details on the state of the upgrade operation in case of an error.',
  ),
  'previousVersion?': type('string').describe('The version from which we upgraded.'),
  'startTime?': type('string').describe('The time the operation was started.'),
  'state?': type("'STATE_UNSPECIFIED' | 'RUNNING' | 'FAILED' | 'SUCCEEDED'").describe(
    'The state of the upgradeAppliance operation.',
  ),
  'version?': type('string').describe('The version to upgrade to.'),
}).describe('UpgradeStatus contains information about upgradeAppliance operation.')

export type UpgradeStatus = typeof UpgradeStatusSchema.infer

export const DatacenterConnectorSchema = type({
  'applianceInfrastructureVersion?': type('string').describe(
    'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
  ),
  'applianceSoftwareVersion?': type('string').describe(
    'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
  ),
  'availableVersions?': AvailableUpdatesSchema.describe(
    'Output only. The available versions for updating this appliance.',
  ),
  'bucket?': type('string').describe(
    'Output only. The communication channel between the datacenter connector and Google Cloud.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time the connector was created (as an API call, not when it was actually installed).',
  ),
  'error?': StatusSchema.describe(
    'Output only. Provides details on the state of the Datacenter Connector in case of an error.',
  ),
  'name?': type('string').describe("Output only. The connector's name."),
  'registrationId?': type('string').describe(
    'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
  ),
  'serviceAccount?': type('string').describe(
    'The service account to use in the connector when communicating with the cloud.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'OFFLINE' | 'FAILED' | 'ACTIVE'").describe(
    'Output only. State of the DatacenterConnector, as determined by the health checks.',
  ),
  'stateTime?': type('string').describe('Output only. The time the state was last set.'),
  'updateTime?': type('string').describe(
    'Output only. The last time the connector was updated with an API call.',
  ),
  'upgradeStatus?': UpgradeStatusSchema.describe(
    'Output only. The status of the current / last upgradeAppliance operation.',
  ),
  'version?': type('string').describe(
    'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
  ),
}).describe(
  'DatacenterConnector message describes a connector between the Source and Google Cloud, which is installed on a vmware datacenter (an OVA vm installed by the user) to connect the Datacenter to Google Cloud and support vm migration data transfer.',
)

export type DatacenterConnector = typeof DatacenterConnectorSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const VmwareVmDetailsSchema = type({
  'bootOption?': type("'BOOT_OPTION_UNSPECIFIED' | 'EFI' | 'BIOS'").describe(
    'Output only. The VM Boot Option.',
  ),
  'committedStorage?': type('string').describe(
    'The total size of the storage allocated to the VM in MB.',
  ),
  'committedStorageMb?': type('string').describe(
    'The total size of the storage allocated to the VM in MB.',
  ),
  'cpuCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of cpus in the VM.',
  ),
  'datacenterDescription?': type('string').describe(
    "The descriptive name of the vCenter's datacenter this VM is contained in.",
  ),
  'datacenterId?': type('string').describe(
    "The id of the vCenter's datacenter this VM is contained in.",
  ),
  'diskCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of disks the VM has.',
  ),
  'displayName?': type('string').describe(
    'The display name of the VM. Note that this is not necessarily unique.',
  ),
  'guestDescription?': type('string').describe(
    "The VM's OS. See for example https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html for types of strings this might hold.",
  ),
  'memoryMb?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The size of the memory of the VM in MB.',
  ),
  'powerState?': type("'POWER_STATE_UNSPECIFIED' | 'ON' | 'OFF' | 'SUSPENDED'").describe(
    'The power state of the VM at the moment list was taken.',
  ),
  'uuid?': type('string').describe('The unique identifier of the VM in vCenter.'),
  'vmId?': type('string').describe(
    "The VM's id in the source (note that this is not the MigratingVm's id). This is the moref id of the VM.",
  ),
}).describe('VmwareVmDetails describes a VM in vCenter.')

export type VmwareVmDetails = typeof VmwareVmDetailsSchema.infer

export const VmwareVmsDetailsSchema = type({
  'details?': type(VmwareVmDetailsSchema).array().describe('The details of the vmware VMs.'),
}).describe('VmwareVmsDetails describes VMs in vCenter.')

export type VmwareVmsDetails = typeof VmwareVmsDetailsSchema.infer

export const FetchInventoryResponseSchema = type({
  'awsVms?': AwsVmsDetailsSchema.describe('The description of the VMs in a Source of type AWS.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The timestamp when the source was last queried (if the result is from the cache).',
  ),
  'vmwareVms?': VmwareVmsDetailsSchema.describe(
    'The description of the VMs in a Source of type Vmware.',
  ),
}).describe('Response message for fetchInventory.')

export type FetchInventoryResponse = typeof FetchInventoryResponseSchema.infer

export const FinalizeMigrationRequestSchema = type({}).describe(
  "Request message for 'FinalizeMigration' request.",
)

export type FinalizeMigrationRequest = typeof FinalizeMigrationRequestSchema.infer

export const GroupSchema = type({
  'createTime?': type('string').describe('Output only. The create time timestamp.'),
  'description?': type('string').describe('User-provided description of the group.'),
  'displayName?': type('string').describe(
    'Display name is a user defined name for this group which can be updated.',
  ),
  'name?': type('string').describe('Output only. The Group name.'),
  'updateTime?': type('string').describe('Output only. The update time timestamp.'),
}).describe(
  "Describes message for 'Group' resource. The Group is a collections of several MigratingVms.",
)

export type Group = typeof GroupSchema.infer

export const ListCloneJobsResponseSchema = type({
  'cloneJobs?': type(CloneJobSchema)
    .array()
    .describe('Output only. The list of clone jobs response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListCloneJobs' request.")

export type ListCloneJobsResponse = typeof ListCloneJobsResponseSchema.infer

export const ListCutoverJobsResponseSchema = type({
  'cutoverJobs?': type(CutoverJobSchema)
    .array()
    .describe('Output only. The list of cutover jobs response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListCutoverJobs' request.")

export type ListCutoverJobsResponse = typeof ListCutoverJobsResponseSchema.infer

export const ListDatacenterConnectorsResponseSchema = type({
  'datacenterConnectors?': type(DatacenterConnectorSchema)
    .array()
    .describe('Output only. The list of sources response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListDatacenterConnectors' request.")

export type ListDatacenterConnectorsResponse = typeof ListDatacenterConnectorsResponseSchema.infer

export const ListGroupsResponseSchema = type({
  'groups?': type(GroupSchema).array().describe('Output only. The list of groups response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListGroups' request.")

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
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

export const ReplicationSyncSchema = type({
  'lastSyncTime?': type('string').describe(
    'The most updated snapshot created time in the source that finished replication.',
  ),
}).describe('ReplicationSync contain information about the last replica sync to the cloud.')

export type ReplicationSync = typeof ReplicationSyncSchema.infer

export const SchedulePolicySchema = type({
  'idleDuration?': type('string').describe('The idle duration between replication stages.'),
  'skipOsAdaptation?': type('boolean').describe(
    "A flag to indicate whether to skip OS adaptation during the replication sync. OS adaptation is a process where the VM's operating system undergoes changes and adaptations to fully function on Compute Engine.",
  ),
}).describe('A policy for scheduling replications.')

export type SchedulePolicy = typeof SchedulePolicySchema.infer

export const MigratingVmSchema = type({
  'awsSourceVmDetails?': AwsSourceVmDetailsSchema.describe(
    'Output only. Details of the VM from an AWS source.',
  ),
  'computeEngineTargetDefaults?': ComputeEngineTargetDefaultsSchema.describe(
    'Details of the target VM in Compute Engine.',
  ),
  'computeEngineVmDefaults?': TargetVMDetailsSchema.describe(
    'Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_defaults instead.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
  ),
  'currentSyncInfo?': ReplicationCycleSchema.describe(
    'Output only. Details of the current running replication cycle.',
  ),
  'cutoverForecast?': CutoverForecastSchema.describe(
    'Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable.',
  ),
  'description?': type('string').describe(
    'The description attached to the migrating VM by the user.',
  ),
  'displayName?': type('string').describe(
    'The display name attached to the MigratingVm by the user.',
  ),
  'error?': StatusSchema.describe(
    'Output only. Provides details on the state of the Migrating VM in case of an error in replication.',
  ),
  'group?': type('string').describe(
    'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('The labels of the migrating VM.'),
  'lastReplicationCycle?': ReplicationCycleSchema.describe(
    'Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles.',
  ),
  'lastSync?': ReplicationSyncSchema.describe(
    'Output only. The most updated snapshot created time in the source that finished replication.',
  ),
  'name?': type('string').describe('Output only. The identifier of the MigratingVm.'),
  'policy?': SchedulePolicySchema.describe('The replication schedule policy.'),
  'recentCloneJobs?': type(CloneJobSchema)
    .array()
    .describe(
      'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
    ),
  'recentCutoverJobs?': type(CutoverJobSchema)
    .array()
    .describe(
      'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
    ),
  'sourceVmId?': type('string').describe(
    "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'READY' | 'FIRST_SYNC' | 'ACTIVE' | 'CUTTING_OVER' | 'CUTOVER' | 'FINAL_SYNC' | 'PAUSED' | 'FINALIZING' | 'FINALIZED' | 'ERROR'",
  ).describe('Output only. State of the MigratingVm.'),
  'stateTime?': type('string').describe(
    'Output only. The last time the migrating VM state was updated.',
  ),
  'targetDefaults?': TargetVMDetailsSchema.describe(
    'The default configuration of the target VM that will be created in Google Cloud as a result of the migration. Deprecated: Use compute_engine_target_defaults instead.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The last time the migrating VM resource was updated.',
  ),
}).describe(
  'MigratingVm describes the VM that will be migrated from a Source environment and its replication state.',
)

export type MigratingVm = typeof MigratingVmSchema.infer

export const ListMigratingVmsResponseSchema = type({
  'migratingVms?': type(MigratingVmSchema)
    .array()
    .describe('Output only. The list of Migrating VMs response.'),
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListMigratingVms' request.")

export type ListMigratingVmsResponse = typeof ListMigratingVmsResponseSchema.infer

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
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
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

export const ListReplicationCyclesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'replicationCycles?': type(ReplicationCycleSchema)
    .array()
    .describe('Output only. The list of replication cycles response.'),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListReplicationCycles' request.")

export type ListReplicationCyclesResponse = typeof ListReplicationCyclesResponseSchema.infer

export const VmwareSourceDetailsSchema = type({
  'password?': type('string').describe(
    'Input only. The credentials password. This is write only and can not be read in a GET operation.',
  ),
  'thumbprint?': type('string').describe(
    'The thumbprint representing the certificate for the vcenter.',
  ),
  'username?': type('string').describe('The credentials username.'),
  'vcenterIp?': type('string').describe('The ip address of the vcenter this Source represents.'),
}).describe(
  'VmwareSourceDetails message describes a specific source details for the vmware source type.',
)

export type VmwareSourceDetails = typeof VmwareSourceDetailsSchema.infer

export const SourceSchema = type({
  'aws?': AwsSourceDetailsSchema.describe('AWS type source details.'),
  'createTime?': type('string').describe('Output only. The create time timestamp.'),
  'description?': type('string').describe('User-provided description of the source.'),
  'error?': StatusSchema.describe(
    'Output only. Provides details on the state of the Source in case of an error.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('The labels of the source.'),
  'name?': type('string').describe('Output only. The Source name.'),
  'updateTime?': type('string').describe('Output only. The update time timestamp.'),
  'vmware?': VmwareSourceDetailsSchema.describe('Vmware type source details.'),
}).describe(
  'Source message describes a specific vm migration Source resource. It contains the source environment information.',
)

export type Source = typeof SourceSchema.infer

export const ListSourcesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'sources?': type(SourceSchema).array().describe('Output only. The list of sources response.'),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListSources' request.")

export type ListSourcesResponse = typeof ListSourcesResponseSchema.infer

export const TargetProjectSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
  ),
  'description?': type('string').describe("The target project's description."),
  'name?': type('string').describe('Output only. The name of the target project.'),
  'project?': type('string').describe('The target project ID (number) or project name.'),
  'updateTime?': type('string').describe(
    'Output only. The last time the target project resource was updated.',
  ),
}).describe(
  'TargetProject message represents a target Compute Engine project for a migration or a clone.',
)

export type TargetProject = typeof TargetProjectSchema.infer

export const ListTargetProjectsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'targetProjects?': type(TargetProjectSchema)
    .array()
    .describe('Output only. The list of target response.'),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
}).describe("Response message for 'ListTargetProjects' call.")

export type ListTargetProjectsResponse = typeof ListTargetProjectsResponseSchema.infer

export const VmUtilizationMetricsSchema = type({
  'cpuAverage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Average CPU usage, percent.',
  ),
  'cpuAveragePercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Average CPU usage, percent.'),
  'cpuMax?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max CPU usage, percent.',
  ),
  'cpuMaxPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max CPU usage, percent.',
  ),
  'diskIoRateAverage?': type('string').describe('Average disk IO rate, in kilobytes per second.'),
  'diskIoRateAverageKbps?': type('string').describe(
    'Average disk IO rate, in kilobytes per second.',
  ),
  'diskIoRateMax?': type('string').describe('Max disk IO rate, in kilobytes per second.'),
  'diskIoRateMaxKbps?': type('string').describe('Max disk IO rate, in kilobytes per second.'),
  'memoryAverage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Average memory usage, percent.',
  ),
  'memoryAveragePercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Average memory usage, percent.'),
  'memoryMax?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max memory usage, percent.',
  ),
  'memoryMaxPercent?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Max memory usage, percent.'),
  'networkThroughputAverage?': type('string').describe(
    'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
  ),
  'networkThroughputAverageKbps?': type('string').describe(
    'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
  ),
  'networkThroughputMax?': type('string').describe(
    'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
  ),
  'networkThroughputMaxKbps?': type('string').describe(
    'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
  ),
}).describe('Utilization metrics values for a single VM.')

export type VmUtilizationMetrics = typeof VmUtilizationMetricsSchema.infer

export const VmUtilizationInfoSchema = type({
  'utilization?': VmUtilizationMetricsSchema.describe('Utilization metrics for this VM.'),
  'vmId?': type('string').describe("The VM's ID in the source."),
  'vmwareVmDetails?': VmwareVmDetailsSchema.describe(
    'The description of the VM in a Source of type Vmware.',
  ),
}).describe('Utilization information of a single VM.')

export type VmUtilizationInfo = typeof VmUtilizationInfoSchema.infer

export const UtilizationReportSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
  ),
  'displayName?': type('string').describe('The report display name, as assigned by the user.'),
  'error?': StatusSchema.describe(
    'Output only. Provides details on the state of the report in case of an error.',
  ),
  'frameEndTime?': type('string').describe(
    'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
  ),
  'name?': type('string').describe('Output only. The report unique name.'),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'SUCCEEDED' | 'FAILED'").describe(
    'Output only. Current state of the report.',
  ),
  'stateTime?': type('string').describe('Output only. The time the state was last set.'),
  'timeFrame?': type("'TIME_FRAME_UNSPECIFIED' | 'WEEK' | 'MONTH' | 'YEAR'").describe(
    'Time frame of the report.',
  ),
  'vmCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of VMs included in the report.',
  ),
  'vms?': type(VmUtilizationInfoSchema)
    .array()
    .describe(
      'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
    ),
  'vmsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Total number of VMs included in the report.',
  ),
}).describe(
  'Utilization report details the utilization (CPU, memory, etc.) of selected source VMs.',
)

export type UtilizationReport = typeof UtilizationReportSchema.infer

export const ListUtilizationReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'unreachable?': type('string[]').describe('Output only. Locations that could not be reached.'),
  'utilizationReports?': type(UtilizationReportSchema)
    .array()
    .describe('Output only. The list of reports.'),
}).describe("Response message for 'ListUtilizationReports' request.")

export type ListUtilizationReportsResponse = typeof ListUtilizationReportsResponseSchema.infer

export const MigrationErrorSchema = type({
  'actionItem?': LocalizedMessageSchema.describe(
    'Output only. Suggested action for solving the error.',
  ),
  'code?': type(
    "'ERROR_CODE_UNSPECIFIED' | 'UNKNOWN_ERROR' | 'SOURCE_VALIDATION_ERROR' | 'SOURCE_REPLICATION_ERROR' | 'TARGET_REPLICATION_ERROR' | 'OS_ADAPTATION_ERROR' | 'CLONE_ERROR' | 'CUTOVER_ERROR' | 'UTILIZATION_REPORT_ERROR' | 'APPLIANCE_UPGRADE_ERROR'",
  ).describe('Output only. The error code.'),
  'errorMessage?': LocalizedMessageSchema.describe('Output only. The localized error message.'),
  'errorTime?': type('string').describe('Output only. The time the error occurred.'),
  'helpLinks?': type(LinkSchema)
    .array()
    .describe(
      'Output only. URL(s) pointing to additional information on handling the current error.',
    ),
}).describe(
  'Represents migration resource error information that can be used with google.rpc.Status message. MigrationError is used to present the user with error information in migration operations.',
)

export type MigrationError = typeof MigrationErrorSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'requestedCancellation?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'statusMessage?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const PauseMigrationRequestSchema = type({}).describe(
  "Request message for 'PauseMigration' request.",
)

export type PauseMigrationRequest = typeof PauseMigrationRequestSchema.infer

export const RemoveGroupMigrationRequestSchema = type({
  'migratingVm?': type('string').describe('The MigratingVm to remove.'),
}).describe("Request message for 'RemoveMigration' request.")

export type RemoveGroupMigrationRequest = typeof RemoveGroupMigrationRequestSchema.infer

export const ResumeMigrationRequestSchema = type({}).describe(
  "Request message for 'ResumeMigration' request.",
)

export type ResumeMigrationRequest = typeof ResumeMigrationRequestSchema.infer

export const StartMigrationRequestSchema = type({}).describe(
  "Request message for 'StartMigrationRequest' request.",
)

export type StartMigrationRequest = typeof StartMigrationRequestSchema.infer

export const UpgradeApplianceRequestSchema = type({
  'requestId?': type('string').describe(
    'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
  ),
}).describe("Request message for 'UpgradeAppliance' request.")

export type UpgradeApplianceRequest = typeof UpgradeApplianceRequestSchema.infer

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

export const postV1alpha1DatacenterConnectorUpgradeApplianceHandler = defineHandler({
  param: { '~standard': type({ datacenterConnector: 'string' })['~standard'] },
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
  json: { '~standard': UpgradeApplianceRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1GroupAddGroupMigrationHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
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
  json: { '~standard': AddGroupMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1GroupRemoveGroupMigrationHandler = defineHandler({
  param: { '~standard': type({ group: 'string' })['~standard'] },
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
  json: { '~standard': RemoveGroupMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1MigratingVmFinalizeMigrationHandler = defineHandler({
  param: { '~standard': type({ migratingVm: 'string' })['~standard'] },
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
  json: { '~standard': FinalizeMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1MigratingVmPauseMigrationHandler = defineHandler({
  param: { '~standard': type({ migratingVm: 'string' })['~standard'] },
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
  json: { '~standard': PauseMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1MigratingVmResumeMigrationHandler = defineHandler({
  param: { '~standard': type({ migratingVm: 'string' })['~standard'] },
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
  json: { '~standard': ResumeMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1alpha1MigratingVmStartMigrationHandler = defineHandler({
  param: { '~standard': type({ migratingVm: 'string' })['~standard'] },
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
  json: { '~standard': StartMigrationRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameHandler = defineHandler({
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
      'view?': "'UTILIZATION_REPORT_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': TargetProjectSchema['~standard'] },
})

export const deleteV1alpha1NameHandler = defineHandler({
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
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1alpha1NameHandler = defineHandler({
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
      'requestId?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': TargetProjectSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1NameLocationsHandler = defineHandler({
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

export const getV1alpha1NameOperationsHandler = defineHandler({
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

export const postV1alpha1NameCancelHandler = defineHandler({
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
  json: { '~standard': CancelCutoverJobRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentCloneJobsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCloneJobsResponseSchema['~standard'] },
})

export const postV1alpha1ParentCloneJobsHandler = defineHandler({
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
      'cloneJobId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CloneJobSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentCutoverJobsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCutoverJobsResponseSchema['~standard'] },
})

export const postV1alpha1ParentCutoverJobsHandler = defineHandler({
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
      'cutoverJobId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': CutoverJobSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDatacenterConnectorsResponseSchema['~standard'] },
})

export const postV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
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
      'datacenterConnectorId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatacenterConnectorSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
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
      'groupId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentMigratingVmsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?':
        "'MIGRATING_VM_VIEW_UNSPECIFIED' | 'MIGRATING_VM_VIEW_BASIC' | 'MIGRATING_VM_VIEW_FULL'",
    })['~standard'],
  },
  response: { '~standard': ListMigratingVmsResponseSchema['~standard'] },
})

export const postV1alpha1ParentMigratingVmsHandler = defineHandler({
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
      'migratingVmId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': MigratingVmSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentReplicationCyclesHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReplicationCyclesResponseSchema['~standard'] },
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSourcesResponseSchema['~standard'] },
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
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
      'requestId?': 'string',
      'sourceId?': 'string',
    })['~standard'],
  },
  json: { '~standard': SourceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentTargetProjectsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTargetProjectsResponseSchema['~standard'] },
})

export const postV1alpha1ParentTargetProjectsHandler = defineHandler({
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
      'requestId?': 'string',
      'targetProjectId?': 'string',
    })['~standard'],
  },
  json: { '~standard': TargetProjectSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1ParentUtilizationReportsHandler = defineHandler({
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
      'filter?': 'string',
      'orderBy?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'UTILIZATION_REPORT_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': ListUtilizationReportsResponseSchema['~standard'] },
})

export const postV1alpha1ParentUtilizationReportsHandler = defineHandler({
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
      'requestId?': 'string',
      'utilizationReportId?': 'string',
    })['~standard'],
  },
  json: { '~standard': UtilizationReportSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1alpha1SourceFetchInventoryHandler = defineHandler({
  param: { '~standard': type({ source: 'string' })['~standard'] },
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
      'forceRefresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': FetchInventoryResponseSchema['~standard'] },
})
