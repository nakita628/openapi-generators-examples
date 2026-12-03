import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessKeyCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyId: v.pipe(v.string(), v.description('AWS access key ID.')),
      secretAccessKey: v.pipe(v.string(), v.description('Input only. AWS secret access key.')),
      sessionToken: v.pipe(
        v.string(),
        v.description(
          'Input only. AWS session token. Used only when AWS security token service (STS) is responsible for creating the temporary credentials.',
        ),
      ),
    }),
  ),
  v.description('Message describing AWS Credentials using access key id and secret.'),
)

export type AccessKeyCredentials = v.InferOutput<typeof AccessKeyCredentialsSchema>

export const AdaptingOSStepSchema = v.pipe(
  v.partial(v.object({})),
  v.description('AdaptingOSStep contains specific step details.'),
)

export type AdaptingOSStep = v.InferOutput<typeof AdaptingOSStepSchema>

export const AddGroupMigrationRequestSchema = v.pipe(
  v.partial(
    v.object({
      migratingVm: v.pipe(
        v.string(),
        v.description('The full path name of the MigratingVm to add.'),
      ),
    }),
  ),
  v.description("Request message for 'AddGroupMigration' request."),
)

export type AddGroupMigrationRequest = v.InferOutput<typeof AddGroupMigrationRequestSchema>

export const ApplianceVersionSchema = v.pipe(
  v.partial(
    v.object({
      critical: v.pipe(
        v.boolean(),
        v.description("Determine whether it's critical to upgrade the appliance to this version."),
      ),
      releaseNotesUri: v.pipe(
        v.string(),
        v.description('Link to a page that contains the version release notes.'),
      ),
      uri: v.pipe(v.string(), v.description('A link for downloading the version.')),
      version: v.pipe(v.string(), v.description('The appliance version.')),
    }),
  ),
  v.description('Describes an appliance version.'),
)

export type ApplianceVersion = v.InferOutput<typeof ApplianceVersionSchema>

export const AppliedLicenseSchema = v.pipe(
  v.partial(
    v.object({
      osLicense: v.pipe(
        v.string(),
        v.description("The OS license returned from the adaptation module's report."),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'NONE', 'PAYG', 'BYOL']),
        v.description('The license type that was used in OS adaptation.'),
      ),
    }),
  ),
  v.description('AppliedLicense holds the license data returned by adaptation module report.'),
)

export type AppliedLicense = v.InferOutput<typeof AppliedLicenseSchema>

export const AvailableUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      inPlaceUpdate: v.pipe(
        ApplianceVersionSchema,
        v.description(
          'The latest version for in place update. The current appliance can be updated to this version using the API or m4c CLI.',
        ),
      ),
      newDeployableAppliance: v.pipe(
        ApplianceVersionSchema,
        v.description(
          "The newest deployable version of the appliance. The current appliance can't be updated into this version, and the owner must manually deploy this OVA to a new appliance.",
        ),
      ),
    }),
  ),
  v.description('Holds informatiom about the available versions for upgrade.'),
)

export type AvailableUpdates = v.InferOutput<typeof AvailableUpdatesSchema>

export const AwsSecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The AWS security group id.')),
      name: v.pipe(v.string(), v.description('The AWS security group name.')),
    }),
  ),
  v.description('AwsSecurityGroup describes a security group of an AWS VM.'),
)

export type AwsSecurityGroup = v.InferOutput<typeof AwsSecurityGroupSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key of tag.')),
      value: v.pipe(v.string(), v.description('Value of tag.')),
    }),
  ),
  v.description('Tag is an AWS tag representation.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const AwsSourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      accessKeyCreds: v.pipe(
        AccessKeyCredentialsSchema,
        v.description('AWS Credentials using access key id and secret.'),
      ),
      awsRegion: v.pipe(
        v.string(),
        v.description('Immutable. The AWS region that the source VMs will be migrated from.'),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          'Output only. Provides details on the state of the Source in case of an error.',
        ),
        v.metadata({ readOnly: true }),
      ),
      inventorySecurityGroupNames: v.pipe(
        v.array(v.string()),
        v.description('AWS security group names to limit the scope of the source inventory.'),
      ),
      inventoryTagList: v.pipe(
        v.array(TagSchema),
        v.description('AWS resource tags to limit the scope of the source inventory.'),
      ),
      migrationResourcesUserTags: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User specified tags to add to every M2VM generated resource in AWS. These tags will be set in addition to the default tags that are set as part of the migration process. The tags must not begin with the reserved prefix `m2vm`.',
        ),
      ),
      publicIp: v.pipe(
        v.string(),
        v.description(
          "Output only. The source's public IP. All communication initiated by this source will originate from this IP.",
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'FAILED', 'ACTIVE']),
        v.description('Output only. State of the source as determined by the health check.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'AwsSourceDetails message describes a specific source details for the AWS source type.',
  ),
)

export type AwsSourceDetails = v.InferOutput<typeof AwsSourceDetailsSchema>

export const AwsSourceVmDetailsSchema = v.pipe(
  v.partial(
    v.object({
      committedStorageBytes: v.pipe(
        v.string(),
        v.description('The total size of the disks being migrated in bytes.'),
      ),
      firmware: v.pipe(
        v.picklist(['FIRMWARE_UNSPECIFIED', 'EFI', 'BIOS']),
        v.description('The firmware type of the source VM.'),
      ),
    }),
  ),
  v.description('Represent the source AWS VM details.'),
)

export type AwsSourceVmDetails = v.InferOutput<typeof AwsSourceVmDetailsSchema>

export const AwsVmDetailsSchema = v.pipe(
  v.partial(
    v.object({
      architecture: v.pipe(
        v.picklist(['VM_ARCHITECTURE_UNSPECIFIED', 'I386', 'X86_64', 'ARM64', 'X86_64_MAC']),
        v.description('The CPU architecture.'),
      ),
      bootOption: v.pipe(
        v.picklist(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS']),
        v.description('The VM Boot Option.'),
      ),
      committedStorageMb: v.pipe(
        v.string(),
        v.description('The total size of the storage allocated to the VM in MB.'),
      ),
      cpuCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of cpus the VM has.'),
      ),
      diskCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of disks the VM has.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'The display name of the VM. Note that this value is not necessarily unique.',
        ),
      ),
      instanceType: v.pipe(v.string(), v.description('The instance type of the VM.')),
      memoryMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The memory size of the VM in MB.'),
      ),
      osDescription: v.pipe(v.string(), v.description("The VM's OS.")),
      powerState: v.pipe(
        v.picklist(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED', 'PENDING']),
        v.description('Output only. The power state of the VM at the moment list was taken.'),
        v.metadata({ readOnly: true }),
      ),
      securityGroups: v.pipe(
        v.array(AwsSecurityGroupSchema),
        v.description('The security groups the VM belongs to.'),
      ),
      sourceDescription: v.pipe(
        v.string(),
        v.description("The descriptive name of the AWS's source this VM is connected to."),
      ),
      sourceId: v.pipe(
        v.string(),
        v.description("The id of the AWS's source this VM is connected to."),
      ),
      tags: v.pipe(v.record(v.string(), v.string()), v.description('The tags of the VM.')),
      virtualizationType: v.pipe(
        v.picklist(['VM_VIRTUALIZATION_TYPE_UNSPECIFIED', 'HVM', 'PARAVIRTUAL']),
        v.description('The virtualization type.'),
      ),
      vmId: v.pipe(v.string(), v.description('The VM ID in AWS.')),
      vpcId: v.pipe(v.string(), v.description('The VPC ID the VM belongs to.')),
      zone: v.pipe(v.string(), v.description('The AWS zone of the VM.')),
    }),
  ),
  v.description('AwsVmDetails describes a VM in AWS.'),
)

export type AwsVmDetails = v.InferOutput<typeof AwsVmDetailsSchema>

export const AwsVmsDetailsSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(v.array(AwsVmDetailsSchema), v.description('The details of the AWS VMs.')),
    }),
  ),
  v.description('AWSVmsDetails describes VMs in AWS.'),
)

export type AwsVmsDetails = v.InferOutput<typeof AwsVmsDetailsSchema>

export const CancelCloneJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'CancelCloneJob' request."),
)

export type CancelCloneJobRequest = v.InferOutput<typeof CancelCloneJobRequestSchema>

export const CancelCutoverJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'CancelCutoverJob' request."),
)

export type CancelCutoverJobRequest = v.InferOutput<typeof CancelCutoverJobRequestSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const SchedulingNodeAffinitySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('The label key of Node resource to reference.')),
      operator: v.pipe(
        v.picklist(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN']),
        v.description(
          'The operator to use for the node resources specified in the `values` parameter.',
        ),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description('Corresponds to the label values of Node resource.'),
      ),
    }),
  ),
  v.description(
    'Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled. Based on https://cloud.google.com/compute/docs/reference/rest/v1/instances/setScheduling',
  ),
)

export type SchedulingNodeAffinity = v.InferOutput<typeof SchedulingNodeAffinitySchema>

export const ComputeSchedulingSchema = v.pipe(
  v.partial(
    v.object({
      automaticRestart: v.boolean(),
      minNodeCpus: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node. Ignored if no node_affinites are configured.',
        ),
      ),
      nodeAffinities: v.pipe(
        v.array(SchedulingNodeAffinitySchema),
        v.description(
          'A set of node affinity and anti-affinity configurations for sole tenant nodes.',
        ),
      ),
      onHostMaintenance: v.pipe(
        v.picklist(['ON_HOST_MAINTENANCE_UNSPECIFIED', 'TERMINATE', 'MIGRATE']),
        v.description(
          'How the instance should behave when the host machine undergoes maintenance that may temporarily impact instance performance.',
        ),
      ),
      restartType: v.pipe(
        v.picklist(['RESTART_TYPE_UNSPECIFIED', 'AUTOMATIC_RESTART', 'NO_AUTOMATIC_RESTART']),
        v.description(
          'Whether the Instance should be automatically restarted whenever it is terminated by Compute Engine (not terminated by user). This configuration is identical to `automaticRestart` field in Compute Engine create instance under scheduling. It was changed to an enum (instead of a boolean) to match the default value in Compute Engine which is automatic restart.',
        ),
      ),
    }),
  ),
  v.description(
    'Scheduling information for VM on maintenance/restart behaviour and node allocation in sole tenant nodes.',
  ),
)

export type ComputeScheduling = v.InferOutput<typeof ComputeSchedulingSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      externalIp: v.pipe(v.string(), v.description('The external IP to define in the NIC.')),
      internalIp: v.pipe(
        v.string(),
        v.description(
          'The internal IP to define in the NIC. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
        ),
      ),
      network: v.pipe(v.string(), v.description('The network to connect the NIC to.')),
      subnetwork: v.pipe(v.string(), v.description('The subnetwork to connect the NIC to.')),
    }),
  ),
  v.description('NetworkInterface represents a NIC of a VM.'),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const ComputeEngineTargetDetailsSchema = v.pipe(
  v.partial(
    v.object({
      additionalLicenses: v.pipe(
        v.array(v.string()),
        v.description('Additional licenses to assign to the VM.'),
      ),
      appliedLicense: v.pipe(
        AppliedLicenseSchema,
        v.description('The OS license returned from the adaptation module report.'),
      ),
      bootOption: v.pipe(
        v.picklist([
          'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
          'COMPUTE_ENGINE_BOOT_OPTION_EFI',
          'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
        ]),
        v.description('The VM Boot Option, as set in the source vm.'),
      ),
      computeScheduling: v.pipe(
        ComputeSchedulingSchema,
        v.description('Compute instance scheduling information (if empty default is used).'),
      ),
      diskType: v.pipe(
        v.picklist([
          'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
          'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
          'COMPUTE_ENGINE_DISK_TYPE_SSD',
          'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
        ]),
        v.description('The disk type to use in the VM.'),
      ),
      hostname: v.pipe(v.string(), v.description('The hostname to assign to the VM.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of labels to associate with the VM.'),
      ),
      licenseType: v.pipe(
        v.picklist([
          'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
          'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
          'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
        ]),
        v.description('The license type to use in OS adaptation.'),
      ),
      machineType: v.pipe(v.string(), v.description('The machine type to create the VM with.')),
      machineTypeSeries: v.pipe(
        v.string(),
        v.description('The machine type series to create the VM with.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The metadata key/value pairs to assign to the VM.'),
      ),
      networkInterfaces: v.pipe(
        v.array(NetworkInterfaceSchema),
        v.description('List of NICs connected to this VM.'),
      ),
      networkTags: v.pipe(
        v.array(v.string()),
        v.description('A map of network tags to associate with the VM.'),
      ),
      project: v.pipe(
        v.string(),
        v.description('The Google Cloud target project ID or project name.'),
      ),
      secureBoot: v.pipe(
        v.boolean(),
        v.description(
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description('The service account to associate the VM with.'),
      ),
      vmName: v.pipe(v.string(), v.description('The name of the VM to create.')),
      zone: v.pipe(v.string(), v.description('The zone in which to create the VM.')),
    }),
  ),
  v.description(
    'ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.',
  ),
)

export type ComputeEngineTargetDetails = v.InferOutput<typeof ComputeEngineTargetDetailsSchema>

export const TargetVMDetailsSchema = v.pipe(
  v.partial(
    v.object({
      appliedLicense: v.pipe(
        AppliedLicenseSchema,
        v.description('Output only. The OS license returned from the adaptation module report.'),
        v.metadata({ readOnly: true }),
      ),
      bootOption: v.pipe(
        v.picklist(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS']),
        v.description('Output only. The VM Boot Option, as set in the source vm.'),
        v.metadata({ readOnly: true }),
      ),
      computeScheduling: v.pipe(
        ComputeSchedulingSchema,
        v.description('Compute instance scheduling information (if empty default is used).'),
      ),
      diskType: v.pipe(
        v.picklist(['DISK_TYPE_UNSPECIFIED', 'STANDARD', 'BALANCED', 'SSD']),
        v.description('The disk type to use in the VM.'),
      ),
      externalIp: v.pipe(v.string(), v.description('The external IP to define in the VM.')),
      internalIp: v.pipe(
        v.string(),
        v.description(
          'The internal IP to define in the VM. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of labels to associate with the VM.'),
      ),
      licenseType: v.pipe(
        v.picklist(['DEFAULT', 'PAYG', 'BYOL']),
        v.description('The license type to use in OS adaptation.'),
      ),
      machineType: v.pipe(v.string(), v.description('The machine type to create the VM with.')),
      machineTypeSeries: v.pipe(
        v.string(),
        v.description('The machine type series to create the VM with.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The metadata key/value pairs to assign to the VM.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the VM to create.')),
      network: v.pipe(v.string(), v.description('The network to connect the VM to.')),
      networkInterfaces: v.pipe(
        v.array(NetworkInterfaceSchema),
        v.description('List of NICs connected to this VM.'),
      ),
      networkTags: v.pipe(
        v.array(v.string()),
        v.description('A map of network tags to associate with the VM.'),
      ),
      project: v.pipe(
        v.string(),
        v.description('Output only. The project in which to create the VM.'),
        v.metadata({ readOnly: true }),
      ),
      secureBoot: v.pipe(
        v.boolean(),
        v.description(
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description('The service account to associate the VM with.'),
      ),
      subnetwork: v.pipe(v.string(), v.description('The subnetwork to connect the VM to.')),
      targetProject: v.pipe(
        v.string(),
        v.description(
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
        ),
      ),
      zone: v.pipe(v.string(), v.description('The zone in which to create the VM.')),
    }),
  ),
  v.description(
    'TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.',
  ),
)

export type TargetVMDetails = v.InferOutput<typeof TargetVMDetailsSchema>

export const InstantiatingMigratedVMStepSchema = v.pipe(
  v.partial(v.object({})),
  v.description('InstantiatingMigratedVMStep contains specific step details.'),
)

export type InstantiatingMigratedVMStep = v.InferOutput<typeof InstantiatingMigratedVMStepSchema>

export const PreparingVMDisksStepSchema = v.pipe(
  v.partial(v.object({})),
  v.description('PreparingVMDisksStep contains specific step details.'),
)

export type PreparingVMDisksStep = v.InferOutput<typeof PreparingVMDisksStepSchema>

export const CloneStepSchema = v.pipe(
  v.partial(
    v.object({
      adaptingOs: v.pipe(AdaptingOSStepSchema, v.description('Adapting OS step.')),
      endTime: v.pipe(v.string(), v.description('The time the step has ended.')),
      instantiatingMigratedVm: v.pipe(
        InstantiatingMigratedVMStepSchema,
        v.description('Instantiating migrated VM step.'),
      ),
      preparingVmDisks: v.pipe(
        PreparingVMDisksStepSchema,
        v.description('Preparing VM disks step.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time the step has started.')),
    }),
  ),
  v.description('CloneStep holds information about the clone step progress.'),
)

export type CloneStep = v.InferOutput<typeof CloneStepSchema>

export const CloneJobSchema = v.pipe(
  v.partial(
    v.object({
      computeEngineTargetDetails: v.pipe(
        ComputeEngineTargetDetailsSchema,
        v.description('Output only. Details of the target VM in Compute Engine.'),
        v.metadata({ readOnly: true }),
      ),
      computeEngineVmDetails: v.pipe(
        TargetVMDetailsSchema,
        v.description(
          'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the clone job was ended.'),
        v.metadata({ readOnly: true }),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          "Output only. Provides details for the errors that led to the Clone Job's state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the clone.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'ACTIVE',
          'FAILED',
          'SUCCEEDED',
          'CANCELLED',
          'CANCELLING',
          'ADAPTING_OS',
        ]),
        v.description('Output only. State of the clone job.'),
        v.metadata({ readOnly: true }),
      ),
      stateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the state was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      steps: v.pipe(
        v.array(CloneStepSchema),
        v.description('Output only. The clone steps list representing its progress.'),
        v.metadata({ readOnly: true }),
      ),
      targetDetails: v.pipe(
        TargetVMDetailsSchema,
        v.description(
          'Output only. Details of the VM to create as the target of this clone job. Deprecated: Use compute_engine_target_details instead.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CloneJob describes the process of creating a clone of a MigratingVM to the requested target based on the latest successful uploaded snapshots. While the migration cycles of a MigratingVm take place, it is possible to verify the uploaded VM can be started in the cloud, by creating a clone. The clone can be created without any downtime, and it is created using the latest snapshots which are already in the cloud. The cloneJob is only responsible for its work, not its products, which means once it is finished, it will never touch the instance it created. It will only delete it in case of the CloneJob being cancelled or upon failure to clone.',
  ),
)

export type CloneJob = v.InferOutput<typeof CloneJobSchema>

export const ComputeEngineTargetDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      additionalLicenses: v.pipe(
        v.array(v.string()),
        v.description('Additional licenses to assign to the VM.'),
      ),
      appliedLicense: v.pipe(
        AppliedLicenseSchema,
        v.description('Output only. The OS license returned from the adaptation module report.'),
        v.metadata({ readOnly: true }),
      ),
      bootOption: v.pipe(
        v.picklist([
          'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
          'COMPUTE_ENGINE_BOOT_OPTION_EFI',
          'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
        ]),
        v.description('Output only. The VM Boot Option, as set in the source vm.'),
        v.metadata({ readOnly: true }),
      ),
      computeScheduling: v.pipe(
        ComputeSchedulingSchema,
        v.description('Compute instance scheduling information (if empty default is used).'),
      ),
      diskType: v.pipe(
        v.picklist([
          'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
          'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
          'COMPUTE_ENGINE_DISK_TYPE_SSD',
          'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
        ]),
        v.description('The disk type to use in the VM.'),
      ),
      hostname: v.pipe(v.string(), v.description('The hostname to assign to the VM.')),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of labels to associate with the VM.'),
      ),
      licenseType: v.pipe(
        v.picklist([
          'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
          'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
          'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
        ]),
        v.description('The license type to use in OS adaptation.'),
      ),
      machineType: v.pipe(v.string(), v.description('The machine type to create the VM with.')),
      machineTypeSeries: v.pipe(
        v.string(),
        v.description('The machine type series to create the VM with.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The metadata key/value pairs to assign to the VM.'),
      ),
      networkInterfaces: v.pipe(
        v.array(NetworkInterfaceSchema),
        v.description('List of NICs connected to this VM.'),
      ),
      networkTags: v.pipe(
        v.array(v.string()),
        v.description('A map of network tags to associate with the VM.'),
      ),
      secureBoot: v.pipe(
        v.boolean(),
        v.description(
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description('The service account to associate the VM with.'),
      ),
      targetProject: v.pipe(
        v.string(),
        v.description(
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
        ),
      ),
      vmName: v.pipe(v.string(), v.description('The name of the VM to create.')),
      zone: v.pipe(v.string(), v.description('The zone in which to create the VM.')),
    }),
  ),
  v.description(
    'ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.',
  ),
)

export type ComputeEngineTargetDefaults = v.InferOutput<typeof ComputeEngineTargetDefaultsSchema>

export const CutoverForecastSchema = v.pipe(
  v.partial(
    v.object({
      estimatedCutoverJobDuration: v.pipe(
        v.string(),
        v.description('Output only. Estimation of the CutoverJob duration.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('CutoverForecast holds information about future CutoverJobs of a MigratingVm.'),
)

export type CutoverForecast = v.InferOutput<typeof CutoverForecastSchema>

export const InitializingReplicationStepSchema = v.pipe(
  v.partial(v.object({})),
  v.description('InitializingReplicationStep contains specific step details.'),
)

export type InitializingReplicationStep = v.InferOutput<typeof InitializingReplicationStepSchema>

export const PostProcessingStepSchema = v.pipe(
  v.partial(v.object({})),
  v.description('PostProcessingStep contains specific step details.'),
)

export type PostProcessingStep = v.InferOutput<typeof PostProcessingStepSchema>

export const ReplicatingStepSchema = v.pipe(
  v.partial(
    v.object({
      lastThirtyMinutesAverageBytesPerSecond: v.pipe(
        v.string(),
        v.description(
          'The source disks replication rate for the last 30 minutes in bytes per second.',
        ),
      ),
      lastTwoMinutesAverageBytesPerSecond: v.pipe(
        v.string(),
        v.description(
          'The source disks replication rate for the last 2 minutes in bytes per second.',
        ),
      ),
      replicatedBytes: v.pipe(v.string(), v.description('Replicated bytes in the step.')),
      totalBytes: v.pipe(v.string(), v.description('Total bytes to be handled in the step.')),
    }),
  ),
  v.description('ReplicatingStep contains specific step details.'),
)

export type ReplicatingStep = v.InferOutput<typeof ReplicatingStepSchema>

export const CycleStepSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('The time the cycle step has ended.')),
      initializingReplication: v.pipe(
        InitializingReplicationStepSchema,
        v.description('Initializing replication step.'),
      ),
      postProcessing: v.pipe(PostProcessingStepSchema, v.description('Post processing step.')),
      replicating: v.pipe(ReplicatingStepSchema, v.description('Replicating step.')),
      startTime: v.pipe(v.string(), v.description('The time the cycle step has started.')),
    }),
  ),
  v.description('CycleStep holds information about a step progress.'),
)

export type CycleStep = v.InferOutput<typeof CycleStepSchema>

export const LocalizedMessageSchema = v.pipe(
  v.partial(
    v.object({
      locale: v.pipe(
        v.string(),
        v.description(
          'The locale used following the specification defined at https://www.rfc-editor.org/rfc/bcp/bcp47.txt. Examples are: "en-US", "fr-CH", "es-MX"',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('The localized error message in the above locale.'),
      ),
    }),
  ),
  v.description(
    'Provides a localized error message that is safe to return to the user which can be attached to an RPC error.',
  ),
)

export type LocalizedMessage = v.InferOutput<typeof LocalizedMessageSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Describes what the link offers.')),
      url: v.pipe(v.string(), v.description('The URL of the link.')),
    }),
  ),
  v.description('Describes a URL link.'),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const MigrationWarningSchema = v.pipe(
  v.partial(
    v.object({
      actionItem: v.pipe(
        LocalizedMessageSchema,
        v.description('Suggested action for solving the warning.'),
      ),
      code: v.pipe(
        v.picklist(['WARNING_CODE_UNSPECIFIED', 'ADAPTATION_WARNING']),
        v.description('The warning code.'),
      ),
      helpLinks: v.pipe(
        v.array(LinkSchema),
        v.description('URL(s) pointing to additional information on handling the current warning.'),
      ),
      warningMessage: v.pipe(
        LocalizedMessageSchema,
        v.description('The localized warning message.'),
      ),
      warningTime: v.pipe(v.string(), v.description('The time the warning occurred.')),
    }),
  ),
  v.description(
    'Represents migration resource warning information that can be used with google.rpc.Status message. MigrationWarning is used to present the user with warning information in migration operations.',
  ),
)

export type MigrationWarning = v.InferOutput<typeof MigrationWarningSchema>

export const ReplicationCycleSchema = v.pipe(
  v.partial(
    v.object({
      cycleNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("The cycle's ordinal number."),
      ),
      endTime: v.pipe(v.string(), v.description('The time the replication cycle has ended.')),
      error: v.pipe(
        StatusSchema,
        v.description('Provides details on the state of the cycle in case of an error.'),
      ),
      name: v.pipe(v.string(), v.description('The identifier of the ReplicationCycle.')),
      progress: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The current progress in percentage of this cycle.'),
      ),
      progressPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The current progress in percentage of this cycle. Was replaced by 'steps' field, which breaks down the cycle progression more accurately.",
        ),
      ),
      startTime: v.pipe(v.string(), v.description('The time the replication cycle has started.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'FAILED', 'SUCCEEDED']),
        v.description('State of the ReplicationCycle.'),
      ),
      steps: v.pipe(
        v.array(CycleStepSchema),
        v.description("The cycle's steps list representing its progress."),
      ),
      totalPauseDuration: v.pipe(
        v.string(),
        v.description('The accumulated duration the replication cycle was paused.'),
      ),
      warnings: v.pipe(
        v.array(MigrationWarningSchema),
        v.description('Output only. Warnings that occurred during the cycle.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'ReplicationCycle contains information about the current replication cycle status.',
  ),
)

export type ReplicationCycle = v.InferOutput<typeof ReplicationCycleSchema>

export const ShuttingDownSourceVMStepSchema = v.pipe(
  v.partial(v.object({})),
  v.description('ShuttingDownSourceVMStep contains specific step details.'),
)

export type ShuttingDownSourceVMStep = v.InferOutput<typeof ShuttingDownSourceVMStepSchema>

export const CutoverStepSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('The time the step has ended.')),
      finalSync: v.pipe(ReplicationCycleSchema, v.description('Final sync step.')),
      instantiatingMigratedVm: v.pipe(
        InstantiatingMigratedVMStepSchema,
        v.description('Instantiating migrated VM step.'),
      ),
      preparingVmDisks: v.pipe(
        PreparingVMDisksStepSchema,
        v.description('Preparing VM disks step.'),
      ),
      previousReplicationCycle: v.pipe(
        ReplicationCycleSchema,
        v.description('A replication cycle prior cutover step.'),
      ),
      shuttingDownSourceVm: v.pipe(
        ShuttingDownSourceVMStepSchema,
        v.description('Shutting down VM step.'),
      ),
      startTime: v.pipe(v.string(), v.description('The time the step has started.')),
    }),
  ),
  v.description('CutoverStep holds information about the cutover step progress.'),
)

export type CutoverStep = v.InferOutput<typeof CutoverStepSchema>

export const CutoverJobSchema = v.pipe(
  v.partial(
    v.object({
      computeEngineTargetDetails: v.pipe(
        ComputeEngineTargetDetailsSchema,
        v.description('Output only. Details of the target VM in Compute Engine.'),
        v.metadata({ readOnly: true }),
      ),
      computeEngineVmDetails: v.pipe(
        TargetVMDetailsSchema,
        v.description(
          'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
        ),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the cutover job had finished.'),
        v.metadata({ readOnly: true }),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          "Output only. Provides details for the errors that led to the Cutover Job's state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the cutover job.'),
        v.metadata({ readOnly: true }),
      ),
      progress: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The current progress in percentage of the cutover job.'),
        v.metadata({ readOnly: true }),
      ),
      progressPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The current progress in percentage of the cutover job.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'FAILED',
          'SUCCEEDED',
          'CANCELLED',
          'CANCELLING',
          'ACTIVE',
          'ADAPTING_OS',
        ]),
        v.description('Output only. State of the cutover job.'),
        v.metadata({ readOnly: true }),
      ),
      stateMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. A message providing possible extra details about the current state.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the state was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      steps: v.pipe(
        v.array(CutoverStepSchema),
        v.description('Output only. The cutover steps list representing its progress.'),
        v.metadata({ readOnly: true }),
      ),
      targetDetails: v.pipe(
        TargetVMDetailsSchema,
        v.description(
          'Output only. Details of the VM to create as the target of this cutover job. Deprecated: Use compute_engine_target_details instead.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CutoverJob message describes a cutover of a migrating VM. The CutoverJob is the operation of shutting down the VM, creating a snapshot and clonning the VM using the replicated snapshot.',
  ),
)

export type CutoverJob = v.InferOutput<typeof CutoverJobSchema>

export const UpgradeStatusSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        StatusSchema,
        v.description(
          'Provides details on the state of the upgrade operation in case of an error.',
        ),
      ),
      previousVersion: v.pipe(v.string(), v.description('The version from which we upgraded.')),
      startTime: v.pipe(v.string(), v.description('The time the operation was started.')),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'FAILED', 'SUCCEEDED']),
        v.description('The state of the upgradeAppliance operation.'),
      ),
      version: v.pipe(v.string(), v.description('The version to upgrade to.')),
    }),
  ),
  v.description('UpgradeStatus contains information about upgradeAppliance operation.'),
)

export type UpgradeStatus = v.InferOutput<typeof UpgradeStatusSchema>

export const DatacenterConnectorSchema = v.pipe(
  v.partial(
    v.object({
      applianceInfrastructureVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
        ),
        v.metadata({ readOnly: true }),
      ),
      applianceSoftwareVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
        ),
        v.metadata({ readOnly: true }),
      ),
      availableVersions: v.pipe(
        AvailableUpdatesSchema,
        v.description('Output only. The available versions for updating this appliance.'),
        v.metadata({ readOnly: true }),
      ),
      bucket: v.pipe(
        v.string(),
        v.description(
          'Output only. The communication channel between the datacenter connector and Google Cloud.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time the connector was created (as an API call, not when it was actually installed).',
        ),
        v.metadata({ readOnly: true }),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          'Output only. Provides details on the state of the Datacenter Connector in case of an error.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description("Output only. The connector's name."),
        v.metadata({ readOnly: true }),
      ),
      registrationId: v.pipe(
        v.string(),
        v.description(
          'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
        ),
      ),
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'The service account to use in the connector when communicating with the cloud.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'OFFLINE', 'FAILED', 'ACTIVE']),
        v.description(
          'Output only. State of the DatacenterConnector, as determined by the health checks.',
        ),
        v.metadata({ readOnly: true }),
      ),
      stateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the state was last set.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time the connector was updated with an API call.'),
        v.metadata({ readOnly: true }),
      ),
      upgradeStatus: v.pipe(
        UpgradeStatusSchema,
        v.description('Output only. The status of the current / last upgradeAppliance operation.'),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
        ),
      ),
    }),
  ),
  v.description(
    'DatacenterConnector message describes a connector between the Source and Google Cloud, which is installed on a vmware datacenter (an OVA vm installed by the user) to connect the Datacenter to Google Cloud and support vm migration data transfer.',
  ),
)

export type DatacenterConnector = v.InferOutput<typeof DatacenterConnectorSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const VmwareVmDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bootOption: v.pipe(
        v.picklist(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS']),
        v.description('Output only. The VM Boot Option.'),
        v.metadata({ readOnly: true }),
      ),
      committedStorage: v.pipe(
        v.string(),
        v.description('The total size of the storage allocated to the VM in MB.'),
      ),
      committedStorageMb: v.pipe(
        v.string(),
        v.description('The total size of the storage allocated to the VM in MB.'),
      ),
      cpuCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of cpus in the VM.'),
      ),
      datacenterDescription: v.pipe(
        v.string(),
        v.description("The descriptive name of the vCenter's datacenter this VM is contained in."),
      ),
      datacenterId: v.pipe(
        v.string(),
        v.description("The id of the vCenter's datacenter this VM is contained in."),
      ),
      diskCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of disks the VM has.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name of the VM. Note that this is not necessarily unique.'),
      ),
      guestDescription: v.pipe(
        v.string(),
        v.description(
          "The VM's OS. See for example https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html for types of strings this might hold.",
        ),
      ),
      memoryMb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The size of the memory of the VM in MB.'),
      ),
      powerState: v.pipe(
        v.picklist(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED']),
        v.description('The power state of the VM at the moment list was taken.'),
      ),
      uuid: v.pipe(v.string(), v.description('The unique identifier of the VM in vCenter.')),
      vmId: v.pipe(
        v.string(),
        v.description(
          "The VM's id in the source (note that this is not the MigratingVm's id). This is the moref id of the VM.",
        ),
      ),
    }),
  ),
  v.description('VmwareVmDetails describes a VM in vCenter.'),
)

export type VmwareVmDetails = v.InferOutput<typeof VmwareVmDetailsSchema>

export const VmwareVmsDetailsSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.array(VmwareVmDetailsSchema),
        v.description('The details of the vmware VMs.'),
      ),
    }),
  ),
  v.description('VmwareVmsDetails describes VMs in vCenter.'),
)

export type VmwareVmsDetails = v.InferOutput<typeof VmwareVmsDetailsSchema>

export const FetchInventoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      awsVms: v.pipe(
        AwsVmsDetailsSchema,
        v.description('The description of the VMs in a Source of type AWS.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp when the source was last queried (if the result is from the cache).',
        ),
        v.metadata({ readOnly: true }),
      ),
      vmwareVms: v.pipe(
        VmwareVmsDetailsSchema,
        v.description('The description of the VMs in a Source of type Vmware.'),
      ),
    }),
  ),
  v.description('Response message for fetchInventory.'),
)

export type FetchInventoryResponse = v.InferOutput<typeof FetchInventoryResponseSchema>

export const FinalizeMigrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'FinalizeMigration' request."),
)

export type FinalizeMigrationRequest = v.InferOutput<typeof FinalizeMigrationRequestSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The create time timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('User-provided description of the group.')),
      displayName: v.pipe(
        v.string(),
        v.description('Display name is a user defined name for this group which can be updated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The Group name.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update time timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Describes message for 'Group' resource. The Group is a collections of several MigratingVms.",
  ),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const ListCloneJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      cloneJobs: v.pipe(
        v.array(CloneJobSchema),
        v.description('Output only. The list of clone jobs response.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListCloneJobs' request."),
)

export type ListCloneJobsResponse = v.InferOutput<typeof ListCloneJobsResponseSchema>

export const ListCutoverJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      cutoverJobs: v.pipe(
        v.array(CutoverJobSchema),
        v.description('Output only. The list of cutover jobs response.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListCutoverJobs' request."),
)

export type ListCutoverJobsResponse = v.InferOutput<typeof ListCutoverJobsResponseSchema>

export const ListDatacenterConnectorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      datacenterConnectors: v.pipe(
        v.array(DatacenterConnectorSchema),
        v.description('Output only. The list of sources response.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListDatacenterConnectors' request."),
)

export type ListDatacenterConnectorsResponse = v.InferOutput<
  typeof ListDatacenterConnectorsResponseSchema
>

export const ListGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.pipe(
        v.array(GroupSchema),
        v.description('Output only. The list of groups response.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListGroups' request."),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const ReplicationSyncSchema = v.pipe(
  v.partial(
    v.object({
      lastSyncTime: v.pipe(
        v.string(),
        v.description(
          'The most updated snapshot created time in the source that finished replication.',
        ),
      ),
    }),
  ),
  v.description('ReplicationSync contain information about the last replica sync to the cloud.'),
)

export type ReplicationSync = v.InferOutput<typeof ReplicationSyncSchema>

export const SchedulePolicySchema = v.pipe(
  v.partial(
    v.object({
      idleDuration: v.pipe(
        v.string(),
        v.description('The idle duration between replication stages.'),
      ),
      skipOsAdaptation: v.pipe(
        v.boolean(),
        v.description(
          "A flag to indicate whether to skip OS adaptation during the replication sync. OS adaptation is a process where the VM's operating system undergoes changes and adaptations to fully function on Compute Engine.",
        ),
      ),
    }),
  ),
  v.description('A policy for scheduling replications.'),
)

export type SchedulePolicy = v.InferOutput<typeof SchedulePolicySchema>

export const MigratingVmSchema = v.pipe(
  v.partial(
    v.object({
      awsSourceVmDetails: v.pipe(
        AwsSourceVmDetailsSchema,
        v.description('Output only. Details of the VM from an AWS source.'),
        v.metadata({ readOnly: true }),
      ),
      computeEngineTargetDefaults: v.pipe(
        ComputeEngineTargetDefaultsSchema,
        v.description('Details of the target VM in Compute Engine.'),
      ),
      computeEngineVmDefaults: v.pipe(
        TargetVMDetailsSchema,
        v.description(
          'Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_defaults instead.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentSyncInfo: v.pipe(
        ReplicationCycleSchema,
        v.description('Output only. Details of the current running replication cycle.'),
        v.metadata({ readOnly: true }),
      ),
      cutoverForecast: v.pipe(
        CutoverForecastSchema,
        v.description(
          'Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable.',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description attached to the migrating VM by the user.'),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The display name attached to the MigratingVm by the user.'),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          'Output only. Provides details on the state of the Migrating VM in case of an error in replication.',
        ),
        v.metadata({ readOnly: true }),
      ),
      group: v.pipe(
        v.string(),
        v.description(
          'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The labels of the migrating VM.'),
      ),
      lastReplicationCycle: v.pipe(
        ReplicationCycleSchema,
        v.description(
          'Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles.',
        ),
        v.metadata({ readOnly: true }),
      ),
      lastSync: v.pipe(
        ReplicationSyncSchema,
        v.description(
          'Output only. The most updated snapshot created time in the source that finished replication.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The identifier of the MigratingVm.'),
        v.metadata({ readOnly: true }),
      ),
      policy: v.pipe(SchedulePolicySchema, v.description('The replication schedule policy.')),
      recentCloneJobs: v.pipe(
        v.array(CloneJobSchema),
        v.description(
          'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      recentCutoverJobs: v.pipe(
        v.array(CutoverJobSchema),
        v.description(
          'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sourceVmId: v.pipe(
        v.string(),
        v.description(
          "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
        ),
      ),
      state: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. State of the MigratingVm.'),
        v.metadata({ readOnly: true }),
      ),
      stateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time the migrating VM state was updated.'),
        v.metadata({ readOnly: true }),
      ),
      targetDefaults: v.pipe(
        TargetVMDetailsSchema,
        v.description(
          'The default configuration of the target VM that will be created in Google Cloud as a result of the migration. Deprecated: Use compute_engine_target_defaults instead.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time the migrating VM resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'MigratingVm describes the VM that will be migrated from a Source environment and its replication state.',
  ),
)

export type MigratingVm = v.InferOutput<typeof MigratingVmSchema>

export const ListMigratingVmsResponseSchema = v.pipe(
  v.partial(
    v.object({
      migratingVms: v.pipe(
        v.array(MigratingVmSchema),
        v.description('Output only. The list of Migrating VMs response.'),
        v.metadata({ readOnly: true }),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListMigratingVms' request."),
)

export type ListMigratingVmsResponse = v.InferOutput<typeof ListMigratingVmsResponseSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const ListReplicationCyclesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      replicationCycles: v.pipe(
        v.array(ReplicationCycleSchema),
        v.description('Output only. The list of replication cycles response.'),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListReplicationCycles' request."),
)

export type ListReplicationCyclesResponse = v.InferOutput<
  typeof ListReplicationCyclesResponseSchema
>

export const VmwareSourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(
        v.string(),
        v.description(
          'Input only. The credentials password. This is write only and can not be read in a GET operation.',
        ),
      ),
      thumbprint: v.pipe(
        v.string(),
        v.description('The thumbprint representing the certificate for the vcenter.'),
      ),
      username: v.pipe(v.string(), v.description('The credentials username.')),
      vcenterIp: v.pipe(
        v.string(),
        v.description('The ip address of the vcenter this Source represents.'),
      ),
    }),
  ),
  v.description(
    'VmwareSourceDetails message describes a specific source details for the vmware source type.',
  ),
)

export type VmwareSourceDetails = v.InferOutput<typeof VmwareSourceDetailsSchema>

export const SourceSchema = v.pipe(
  v.partial(
    v.object({
      aws: v.pipe(AwsSourceDetailsSchema, v.description('AWS type source details.')),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The create time timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description('User-provided description of the source.')),
      error: v.pipe(
        StatusSchema,
        v.description(
          'Output only. Provides details on the state of the Source in case of an error.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('The labels of the source.')),
      name: v.pipe(
        v.string(),
        v.description('Output only. The Source name.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The update time timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      vmware: v.pipe(VmwareSourceDetailsSchema, v.description('Vmware type source details.')),
    }),
  ),
  v.description(
    'Source message describes a specific vm migration Source resource. It contains the source environment information.',
  ),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const ListSourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sources: v.pipe(
        v.array(SourceSchema),
        v.description('Output only. The list of sources response.'),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListSources' request."),
)

export type ListSourcesResponse = v.InferOutput<typeof ListSourcesResponseSchema>

export const TargetProjectSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
        ),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(v.string(), v.description("The target project's description.")),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the target project.'),
        v.metadata({ readOnly: true }),
      ),
      project: v.pipe(v.string(), v.description('The target project ID (number) or project name.')),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time the target project resource was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'TargetProject message represents a target Compute Engine project for a migration or a clone.',
  ),
)

export type TargetProject = v.InferOutput<typeof TargetProjectSchema>

export const ListTargetProjectsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      targetProjects: v.pipe(
        v.array(TargetProjectSchema),
        v.description('Output only. The list of target response.'),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListTargetProjects' call."),
)

export type ListTargetProjectsResponse = v.InferOutput<typeof ListTargetProjectsResponseSchema>

export const VmUtilizationMetricsSchema = v.pipe(
  v.partial(
    v.object({
      cpuAverage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Average CPU usage, percent.'),
      ),
      cpuAveragePercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Average CPU usage, percent.'),
      ),
      cpuMax: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max CPU usage, percent.'),
      ),
      cpuMaxPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max CPU usage, percent.'),
      ),
      diskIoRateAverage: v.pipe(
        v.string(),
        v.description('Average disk IO rate, in kilobytes per second.'),
      ),
      diskIoRateAverageKbps: v.pipe(
        v.string(),
        v.description('Average disk IO rate, in kilobytes per second.'),
      ),
      diskIoRateMax: v.pipe(
        v.string(),
        v.description('Max disk IO rate, in kilobytes per second.'),
      ),
      diskIoRateMaxKbps: v.pipe(
        v.string(),
        v.description('Max disk IO rate, in kilobytes per second.'),
      ),
      memoryAverage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Average memory usage, percent.'),
      ),
      memoryAveragePercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Average memory usage, percent.'),
      ),
      memoryMax: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max memory usage, percent.'),
      ),
      memoryMaxPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Max memory usage, percent.'),
      ),
      networkThroughputAverage: v.pipe(
        v.string(),
        v.description(
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
        ),
      ),
      networkThroughputAverageKbps: v.pipe(
        v.string(),
        v.description(
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
        ),
      ),
      networkThroughputMax: v.pipe(
        v.string(),
        v.description(
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
        ),
      ),
      networkThroughputMaxKbps: v.pipe(
        v.string(),
        v.description(
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
        ),
      ),
    }),
  ),
  v.description('Utilization metrics values for a single VM.'),
)

export type VmUtilizationMetrics = v.InferOutput<typeof VmUtilizationMetricsSchema>

export const VmUtilizationInfoSchema = v.pipe(
  v.partial(
    v.object({
      utilization: v.pipe(
        VmUtilizationMetricsSchema,
        v.description('Utilization metrics for this VM.'),
      ),
      vmId: v.pipe(v.string(), v.description("The VM's ID in the source.")),
      vmwareVmDetails: v.pipe(
        VmwareVmDetailsSchema,
        v.description('The description of the VM in a Source of type Vmware.'),
      ),
    }),
  ),
  v.description('Utilization information of a single VM.'),
)

export type VmUtilizationInfo = v.InferOutput<typeof VmUtilizationInfoSchema>

export const UtilizationReportSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The report display name, as assigned by the user.'),
      ),
      error: v.pipe(
        StatusSchema,
        v.description(
          'Output only. Provides details on the state of the report in case of an error.',
        ),
        v.metadata({ readOnly: true }),
      ),
      frameEndTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The report unique name.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'SUCCEEDED', 'FAILED']),
        v.description('Output only. Current state of the report.'),
        v.metadata({ readOnly: true }),
      ),
      stateTime: v.pipe(
        v.string(),
        v.description('Output only. The time the state was last set.'),
        v.metadata({ readOnly: true }),
      ),
      timeFrame: v.pipe(
        v.picklist(['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR']),
        v.description('Time frame of the report.'),
      ),
      vmCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Total number of VMs included in the report.'),
        v.metadata({ readOnly: true }),
      ),
      vms: v.pipe(
        v.array(VmUtilizationInfoSchema),
        v.description(
          'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
        ),
      ),
      vmsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Total number of VMs included in the report.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Utilization report details the utilization (CPU, memory, etc.) of selected source VMs.',
  ),
)

export type UtilizationReport = v.InferOutput<typeof UtilizationReportSchema>

export const ListUtilizationReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
        v.metadata({ readOnly: true }),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Output only. Locations that could not be reached.'),
        v.metadata({ readOnly: true }),
      ),
      utilizationReports: v.pipe(
        v.array(UtilizationReportSchema),
        v.description('Output only. The list of reports.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Response message for 'ListUtilizationReports' request."),
)

export type ListUtilizationReportsResponse = v.InferOutput<
  typeof ListUtilizationReportsResponseSchema
>

export const MigrationErrorSchema = v.pipe(
  v.partial(
    v.object({
      actionItem: v.pipe(
        LocalizedMessageSchema,
        v.description('Output only. Suggested action for solving the error.'),
        v.metadata({ readOnly: true }),
      ),
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The error code.'),
        v.metadata({ readOnly: true }),
      ),
      errorMessage: v.pipe(
        LocalizedMessageSchema,
        v.description('Output only. The localized error message.'),
        v.metadata({ readOnly: true }),
      ),
      errorTime: v.pipe(
        v.string(),
        v.description('Output only. The time the error occurred.'),
        v.metadata({ readOnly: true }),
      ),
      helpLinks: v.pipe(
        v.array(LinkSchema),
        v.description(
          'Output only. URL(s) pointing to additional information on handling the current error.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents migration resource error information that can be used with google.rpc.Status message. MigrationError is used to present the user with error information in migration operations.',
  ),
)

export type MigrationError = v.InferOutput<typeof MigrationErrorSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      requestedCancellation: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const PauseMigrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'PauseMigration' request."),
)

export type PauseMigrationRequest = v.InferOutput<typeof PauseMigrationRequestSchema>

export const RemoveGroupMigrationRequestSchema = v.pipe(
  v.partial(
    v.object({ migratingVm: v.pipe(v.string(), v.description('The MigratingVm to remove.')) }),
  ),
  v.description("Request message for 'RemoveMigration' request."),
)

export type RemoveGroupMigrationRequest = v.InferOutput<typeof RemoveGroupMigrationRequestSchema>

export const ResumeMigrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'ResumeMigration' request."),
)

export type ResumeMigrationRequest = v.InferOutput<typeof ResumeMigrationRequestSchema>

export const StartMigrationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description("Request message for 'StartMigrationRequest' request."),
)

export type StartMigrationRequest = v.InferOutput<typeof StartMigrationRequestSchema>

export const UpgradeApplianceRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
        ),
      ),
    }),
  ),
  v.description("Request message for 'UpgradeAppliance' request."),
)

export type UpgradeApplianceRequest = v.InferOutput<typeof UpgradeApplianceRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ datacenterConnector: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpgradeApplianceRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1GroupAddGroupMigrationHandler = defineHandler({
  param: v.object({ group: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddGroupMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1GroupRemoveGroupMigrationHandler = defineHandler({
  param: v.object({ group: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RemoveGroupMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmFinalizeMigrationHandler = defineHandler({
  param: v.object({ migratingVm: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FinalizeMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmPauseMigrationHandler = defineHandler({
  param: v.object({ migratingVm: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PauseMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmResumeMigrationHandler = defineHandler({
  param: v.object({ migratingVm: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ResumeMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmStartMigrationHandler = defineHandler({
  param: v.object({ migratingVm: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StartMigrationRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: TargetProjectSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: TargetProjectSchema,
  response: OperationSchema,
})

export const getV1alpha1NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV1alpha1NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV1alpha1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CancelCutoverJobRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentCloneJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCloneJobsResponseSchema,
})

export const postV1alpha1ParentCloneJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      cloneJobId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: CloneJobSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentCutoverJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCutoverJobsResponseSchema,
})

export const postV1alpha1ParentCutoverJobsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      cutoverJobId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: CutoverJobSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDatacenterConnectorsResponseSchema,
})

export const postV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      datacenterConnectorId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: DatacenterConnectorSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListGroupsResponseSchema,
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      groupId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: GroupSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentMigratingVmsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist([
        'MIGRATING_VM_VIEW_UNSPECIFIED',
        'MIGRATING_VM_VIEW_BASIC',
        'MIGRATING_VM_VIEW_FULL',
      ]),
    }),
  ),
  response: ListMigratingVmsResponseSchema,
})

export const postV1alpha1ParentMigratingVmsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      migratingVmId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: MigratingVmSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentReplicationCyclesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListReplicationCyclesResponseSchema,
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSourcesResponseSchema,
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      sourceId: v.string(),
    }),
  ),
  json: SourceSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentTargetProjectsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTargetProjectsResponseSchema,
})

export const postV1alpha1ParentTargetProjectsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      targetProjectId: v.string(),
    }),
  ),
  json: TargetProjectSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentUtilizationReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: ListUtilizationReportsResponseSchema,
})

export const postV1alpha1ParentUtilizationReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      requestId: v.string(),
      utilizationReportId: v.string(),
    }),
  ),
  json: UtilizationReportSchema,
  response: OperationSchema,
})

export const getV1alpha1SourceFetchInventoryHandler = defineHandler({
  param: v.object({ source: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      forceRefresh: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: FetchInventoryResponseSchema,
})
