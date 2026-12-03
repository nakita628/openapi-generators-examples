import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessKeyCredentialsSchema = Schema.Struct({
  accessKeyId: Schema.optionalKey(Schema.String.annotate({ description: 'AWS access key ID.' })),
  secretAccessKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input only. AWS secret access key.' }),
  ),
  sessionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. AWS session token. Used only when AWS security token service (STS) is responsible for creating the temporary credentials.',
    }),
  ),
}).annotate({ description: 'Message describing AWS Credentials using access key id and secret.' })

export type AccessKeyCredentials = Schema.Schema.Type<typeof AccessKeyCredentialsSchema>

export const AdaptingOSStepSchema = Schema.Struct({}).annotate({
  description: 'AdaptingOSStep contains specific step details.',
})

export type AdaptingOSStep = Schema.Schema.Type<typeof AdaptingOSStepSchema>

export const AddGroupMigrationRequestSchema = Schema.Struct({
  migratingVm: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full path name of the MigratingVm to add.' }),
  ),
}).annotate({ description: "Request message for 'AddGroupMigration' request." })

export type AddGroupMigrationRequest = Schema.Schema.Type<typeof AddGroupMigrationRequestSchema>

export const ApplianceVersionSchema = Schema.Struct({
  critical: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Determine whether it's critical to upgrade the appliance to this version.",
    }),
  ),
  releaseNotesUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to a page that contains the version release notes.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link for downloading the version.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The appliance version.' })),
}).annotate({ description: 'Describes an appliance version.' })

export type ApplianceVersion = Schema.Schema.Type<typeof ApplianceVersionSchema>

export const AppliedLicenseSchema = Schema.Struct({
  osLicense: Schema.optionalKey(
    Schema.String.annotate({
      description: "The OS license returned from the adaptation module's report.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'NONE', 'PAYG', 'BYOL']).annotate({
      description: 'The license type that was used in OS adaptation.',
    }),
  ),
}).annotate({
  description: 'AppliedLicense holds the license data returned by adaptation module report.',
})

export type AppliedLicense = Schema.Schema.Type<typeof AppliedLicenseSchema>

export const AvailableUpdatesSchema = Schema.Struct({
  inPlaceUpdate: Schema.optionalKey(
    ApplianceVersionSchema.annotate({
      description:
        'The latest version for in place update. The current appliance can be updated to this version using the API or m4c CLI.',
    }),
  ),
  newDeployableAppliance: Schema.optionalKey(
    ApplianceVersionSchema.annotate({
      description:
        "The newest deployable version of the appliance. The current appliance can't be updated into this version, and the owner must manually deploy this OVA to a new appliance.",
    }),
  ),
}).annotate({ description: 'Holds informatiom about the available versions for upgrade.' })

export type AvailableUpdates = Schema.Schema.Type<typeof AvailableUpdatesSchema>

export const AwsSecurityGroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The AWS security group id.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The AWS security group name.' })),
}).annotate({ description: 'AwsSecurityGroup describes a security group of an AWS VM.' })

export type AwsSecurityGroup = Schema.Schema.Type<typeof AwsSecurityGroupSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const TagSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of tag.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of tag.' })),
}).annotate({ description: 'Tag is an AWS tag representation.' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const AwsSourceDetailsSchema = Schema.Struct({
  accessKeyCreds: Schema.optionalKey(
    AccessKeyCredentialsSchema.annotate({
      description: 'AWS Credentials using access key id and secret.',
    }),
  ),
  awsRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Immutable. The AWS region that the source VMs will be migrated from.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Output only. Provides details on the state of the Source in case of an error.',
      readOnly: true,
    }),
  ),
  inventorySecurityGroupNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'AWS security group names to limit the scope of the source inventory.',
    }),
  ),
  inventoryTagList: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({
      description: 'AWS resource tags to limit the scope of the source inventory.',
    }),
  ),
  migrationResourcesUserTags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User specified tags to add to every M2VM generated resource in AWS. These tags will be set in addition to the default tags that are set as part of the migration process. The tags must not begin with the reserved prefix `m2vm`.',
    }),
  ),
  publicIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The source's public IP. All communication initiated by this source will originate from this IP.",
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'FAILED', 'ACTIVE']).annotate({
      description: 'Output only. State of the source as determined by the health check.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'AwsSourceDetails message describes a specific source details for the AWS source type.',
})

export type AwsSourceDetails = Schema.Schema.Type<typeof AwsSourceDetailsSchema>

export const AwsSourceVmDetailsSchema = Schema.Struct({
  committedStorageBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the disks being migrated in bytes.' }),
  ),
  firmware: Schema.optionalKey(
    Schema.Literals(['FIRMWARE_UNSPECIFIED', 'EFI', 'BIOS']).annotate({
      description: 'The firmware type of the source VM.',
    }),
  ),
}).annotate({ description: 'Represent the source AWS VM details.' })

export type AwsSourceVmDetails = Schema.Schema.Type<typeof AwsSourceVmDetailsSchema>

export const AwsVmDetailsSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.Literals([
      'VM_ARCHITECTURE_UNSPECIFIED',
      'I386',
      'X86_64',
      'ARM64',
      'X86_64_MAC',
    ]).annotate({ description: 'The CPU architecture.' }),
  ),
  bootOption: Schema.optionalKey(
    Schema.Literals(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS']).annotate({
      description: 'The VM Boot Option.',
    }),
  ),
  committedStorageMb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total size of the storage allocated to the VM in MB.',
    }),
  ),
  cpuCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of cpus the VM has.',
    }),
  ),
  diskCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of disks the VM has.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the VM. Note that this value is not necessarily unique.',
    }),
  ),
  instanceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The instance type of the VM.' }),
  ),
  memoryMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The memory size of the VM in MB.',
    }),
  ),
  osDescription: Schema.optionalKey(Schema.String.annotate({ description: "The VM's OS." })),
  powerState: Schema.optionalKey(
    Schema.Literals(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED', 'PENDING']).annotate({
      description: 'Output only. The power state of the VM at the moment list was taken.',
      readOnly: true,
    }),
  ),
  securityGroups: Schema.optionalKey(
    Schema.Array(AwsSecurityGroupSchema).annotate({
      description: 'The security groups the VM belongs to.',
    }),
  ),
  sourceDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The descriptive name of the AWS's source this VM is connected to.",
    }),
  ),
  sourceId: Schema.optionalKey(
    Schema.String.annotate({ description: "The id of the AWS's source this VM is connected to." }),
  ),
  tags: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'The tags of the VM.' }),
  ),
  virtualizationType: Schema.optionalKey(
    Schema.Literals(['VM_VIRTUALIZATION_TYPE_UNSPECIFIED', 'HVM', 'PARAVIRTUAL']).annotate({
      description: 'The virtualization type.',
    }),
  ),
  vmId: Schema.optionalKey(Schema.String.annotate({ description: 'The VM ID in AWS.' })),
  vpcId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The VPC ID the VM belongs to.' }),
  ),
  zone: Schema.optionalKey(Schema.String.annotate({ description: 'The AWS zone of the VM.' })),
}).annotate({ description: 'AwsVmDetails describes a VM in AWS.' })

export type AwsVmDetails = Schema.Schema.Type<typeof AwsVmDetailsSchema>

export const AwsVmsDetailsSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(AwsVmDetailsSchema).annotate({ description: 'The details of the AWS VMs.' }),
  ),
}).annotate({ description: 'AWSVmsDetails describes VMs in AWS.' })

export type AwsVmsDetails = Schema.Schema.Type<typeof AwsVmsDetailsSchema>

export const CancelCloneJobRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for 'CancelCloneJob' request.",
})

export type CancelCloneJobRequest = Schema.Schema.Type<typeof CancelCloneJobRequestSchema>

export const CancelCutoverJobRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for 'CancelCutoverJob' request.",
})

export type CancelCutoverJobRequest = Schema.Schema.Type<typeof CancelCutoverJobRequestSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const SchedulingNodeAffinitySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The label key of Node resource to reference.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN']).annotate({
      description:
        'The operator to use for the node resources specified in the `values` parameter.',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Corresponds to the label values of Node resource.',
    }),
  ),
}).annotate({
  description:
    'Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled. Based on https://cloud.google.com/compute/docs/reference/rest/v1/instances/setScheduling',
})

export type SchedulingNodeAffinity = Schema.Schema.Type<typeof SchedulingNodeAffinitySchema>

export const ComputeSchedulingSchema = Schema.Struct({
  automaticRestart: Schema.optionalKey(Schema.Boolean),
  minNodeCpus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node. Ignored if no node_affinites are configured.',
    }),
  ),
  nodeAffinities: Schema.optionalKey(
    Schema.Array(SchedulingNodeAffinitySchema).annotate({
      description: 'A set of node affinity and anti-affinity configurations for sole tenant nodes.',
    }),
  ),
  onHostMaintenance: Schema.optionalKey(
    Schema.Literals(['ON_HOST_MAINTENANCE_UNSPECIFIED', 'TERMINATE', 'MIGRATE']).annotate({
      description:
        'How the instance should behave when the host machine undergoes maintenance that may temporarily impact instance performance.',
    }),
  ),
  restartType: Schema.optionalKey(
    Schema.Literals([
      'RESTART_TYPE_UNSPECIFIED',
      'AUTOMATIC_RESTART',
      'NO_AUTOMATIC_RESTART',
    ]).annotate({
      description:
        'Whether the Instance should be automatically restarted whenever it is terminated by Compute Engine (not terminated by user). This configuration is identical to `automaticRestart` field in Compute Engine create instance under scheduling. It was changed to an enum (instead of a boolean) to match the default value in Compute Engine which is automatic restart.',
    }),
  ),
}).annotate({
  description:
    'Scheduling information for VM on maintenance/restart behaviour and node allocation in sole tenant nodes.',
})

export type ComputeScheduling = Schema.Schema.Type<typeof ComputeSchedulingSchema>

export const NetworkInterfaceSchema = Schema.Struct({
  externalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The external IP to define in the NIC.' }),
  ),
  internalIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal IP to define in the NIC. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'The network to connect the NIC to.' }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subnetwork to connect the NIC to.' }),
  ),
}).annotate({ description: 'NetworkInterface represents a NIC of a VM.' })

export type NetworkInterface = Schema.Schema.Type<typeof NetworkInterfaceSchema>

export const ComputeEngineTargetDetailsSchema = Schema.Struct({
  additionalLicenses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional licenses to assign to the VM.',
    }),
  ),
  appliedLicense: Schema.optionalKey(
    AppliedLicenseSchema.annotate({
      description: 'The OS license returned from the adaptation module report.',
    }),
  ),
  bootOption: Schema.optionalKey(
    Schema.Literals([
      'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
      'COMPUTE_ENGINE_BOOT_OPTION_EFI',
      'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
    ]).annotate({ description: 'The VM Boot Option, as set in the source vm.' }),
  ),
  computeScheduling: Schema.optionalKey(
    ComputeSchedulingSchema.annotate({
      description: 'Compute instance scheduling information (if empty default is used).',
    }),
  ),
  diskType: Schema.optionalKey(
    Schema.Literals([
      'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
      'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
      'COMPUTE_ENGINE_DISK_TYPE_SSD',
      'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
    ]).annotate({ description: 'The disk type to use in the VM.' }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname to assign to the VM.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of labels to associate with the VM.',
    }),
  ),
  licenseType: Schema.optionalKey(
    Schema.Literals([
      'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
      'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
      'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
    ]).annotate({ description: 'The license type to use in OS adaptation.' }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type to create the VM with.' }),
  ),
  machineTypeSeries: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type series to create the VM with.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The metadata key/value pairs to assign to the VM.',
    }),
  ),
  networkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterfaceSchema).annotate({
      description: 'List of NICs connected to this VM.',
    }),
  ),
  networkTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A map of network tags to associate with the VM.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Google Cloud target project ID or project name.' }),
  ),
  secureBoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The service account to associate the VM with.' }),
  ),
  vmName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the VM to create.' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone in which to create the VM.' }),
  ),
}).annotate({
  description:
    'ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.',
})

export type ComputeEngineTargetDetails = Schema.Schema.Type<typeof ComputeEngineTargetDetailsSchema>

export const TargetVMDetailsSchema = Schema.Struct({
  appliedLicense: Schema.optionalKey(
    AppliedLicenseSchema.annotate({
      description: 'Output only. The OS license returned from the adaptation module report.',
      readOnly: true,
    }),
  ),
  bootOption: Schema.optionalKey(
    Schema.Literals(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS']).annotate({
      description: 'Output only. The VM Boot Option, as set in the source vm.',
      readOnly: true,
    }),
  ),
  computeScheduling: Schema.optionalKey(
    ComputeSchedulingSchema.annotate({
      description: 'Compute instance scheduling information (if empty default is used).',
    }),
  ),
  diskType: Schema.optionalKey(
    Schema.Literals(['DISK_TYPE_UNSPECIFIED', 'STANDARD', 'BALANCED', 'SSD']).annotate({
      description: 'The disk type to use in the VM.',
    }),
  ),
  externalIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The external IP to define in the VM.' }),
  ),
  internalIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal IP to define in the VM. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of labels to associate with the VM.',
    }),
  ),
  licenseType: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'PAYG', 'BYOL']).annotate({
      description: 'The license type to use in OS adaptation.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type to create the VM with.' }),
  ),
  machineTypeSeries: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type series to create the VM with.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The metadata key/value pairs to assign to the VM.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the VM to create.' }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({ description: 'The network to connect the VM to.' }),
  ),
  networkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterfaceSchema).annotate({
      description: 'List of NICs connected to this VM.',
    }),
  ),
  networkTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A map of network tags to associate with the VM.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The project in which to create the VM.',
      readOnly: true,
    }),
  ),
  secureBoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The service account to associate the VM with.' }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subnetwork to connect the VM to.' }),
  ),
  targetProject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone in which to create the VM.' }),
  ),
}).annotate({
  description:
    'TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.',
})

export type TargetVMDetails = Schema.Schema.Type<typeof TargetVMDetailsSchema>

export const InstantiatingMigratedVMStepSchema = Schema.Struct({}).annotate({
  description: 'InstantiatingMigratedVMStep contains specific step details.',
})

export type InstantiatingMigratedVMStep = Schema.Schema.Type<
  typeof InstantiatingMigratedVMStepSchema
>

export const PreparingVMDisksStepSchema = Schema.Struct({}).annotate({
  description: 'PreparingVMDisksStep contains specific step details.',
})

export type PreparingVMDisksStep = Schema.Schema.Type<typeof PreparingVMDisksStepSchema>

export const CloneStepSchema = Schema.Struct({
  adaptingOs: Schema.optionalKey(
    AdaptingOSStepSchema.annotate({ description: 'Adapting OS step.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the step has ended.' }),
  ),
  instantiatingMigratedVm: Schema.optionalKey(
    InstantiatingMigratedVMStepSchema.annotate({ description: 'Instantiating migrated VM step.' }),
  ),
  preparingVmDisks: Schema.optionalKey(
    PreparingVMDisksStepSchema.annotate({ description: 'Preparing VM disks step.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the step has started.' }),
  ),
}).annotate({ description: 'CloneStep holds information about the clone step progress.' })

export type CloneStep = Schema.Schema.Type<typeof CloneStepSchema>

export const CloneJobSchema = Schema.Struct({
  computeEngineTargetDetails: Schema.optionalKey(
    ComputeEngineTargetDetailsSchema.annotate({
      description: 'Output only. Details of the target VM in Compute Engine.',
      readOnly: true,
    }),
  ),
  computeEngineVmDetails: Schema.optionalKey(
    TargetVMDetailsSchema.annotate({
      description:
        'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the clone job was ended.',
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        "Output only. Provides details for the errors that led to the Clone Job's state.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the clone.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'ACTIVE',
      'FAILED',
      'SUCCEEDED',
      'CANCELLED',
      'CANCELLING',
      'ADAPTING_OS',
    ]).annotate({ description: 'Output only. State of the clone job.', readOnly: true }),
  ),
  stateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the state was last updated.',
      readOnly: true,
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(CloneStepSchema).annotate({
      description: 'Output only. The clone steps list representing its progress.',
      readOnly: true,
    }),
  ),
  targetDetails: Schema.optionalKey(
    TargetVMDetailsSchema.annotate({
      description:
        'Output only. Details of the VM to create as the target of this clone job. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CloneJob describes the process of creating a clone of a MigratingVM to the requested target based on the latest successful uploaded snapshots. While the migration cycles of a MigratingVm take place, it is possible to verify the uploaded VM can be started in the cloud, by creating a clone. The clone can be created without any downtime, and it is created using the latest snapshots which are already in the cloud. The cloneJob is only responsible for its work, not its products, which means once it is finished, it will never touch the instance it created. It will only delete it in case of the CloneJob being cancelled or upon failure to clone.',
})

export type CloneJob = Schema.Schema.Type<typeof CloneJobSchema>

export const ComputeEngineTargetDefaultsSchema = Schema.Struct({
  additionalLicenses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Additional licenses to assign to the VM.',
    }),
  ),
  appliedLicense: Schema.optionalKey(
    AppliedLicenseSchema.annotate({
      description: 'Output only. The OS license returned from the adaptation module report.',
      readOnly: true,
    }),
  ),
  bootOption: Schema.optionalKey(
    Schema.Literals([
      'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
      'COMPUTE_ENGINE_BOOT_OPTION_EFI',
      'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
    ]).annotate({
      description: 'Output only. The VM Boot Option, as set in the source vm.',
      readOnly: true,
    }),
  ),
  computeScheduling: Schema.optionalKey(
    ComputeSchedulingSchema.annotate({
      description: 'Compute instance scheduling information (if empty default is used).',
    }),
  ),
  diskType: Schema.optionalKey(
    Schema.Literals([
      'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
      'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
      'COMPUTE_ENGINE_DISK_TYPE_SSD',
      'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
    ]).annotate({ description: 'The disk type to use in the VM.' }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname to assign to the VM.' }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of labels to associate with the VM.',
    }),
  ),
  licenseType: Schema.optionalKey(
    Schema.Literals([
      'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
      'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
      'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
    ]).annotate({ description: 'The license type to use in OS adaptation.' }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type to create the VM with.' }),
  ),
  machineTypeSeries: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type series to create the VM with.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The metadata key/value pairs to assign to the VM.',
    }),
  ),
  networkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterfaceSchema).annotate({
      description: 'List of NICs connected to this VM.',
    }),
  ),
  networkTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A map of network tags to associate with the VM.',
    }),
  ),
  secureBoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The service account to associate the VM with.' }),
  ),
  targetProject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
    }),
  ),
  vmName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the VM to create.' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone in which to create the VM.' }),
  ),
}).annotate({
  description:
    'ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.',
})

export type ComputeEngineTargetDefaults = Schema.Schema.Type<
  typeof ComputeEngineTargetDefaultsSchema
>

export const CutoverForecastSchema = Schema.Struct({
  estimatedCutoverJobDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Estimation of the CutoverJob duration.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'CutoverForecast holds information about future CutoverJobs of a MigratingVm.',
})

export type CutoverForecast = Schema.Schema.Type<typeof CutoverForecastSchema>

export const InitializingReplicationStepSchema = Schema.Struct({}).annotate({
  description: 'InitializingReplicationStep contains specific step details.',
})

export type InitializingReplicationStep = Schema.Schema.Type<
  typeof InitializingReplicationStepSchema
>

export const PostProcessingStepSchema = Schema.Struct({}).annotate({
  description: 'PostProcessingStep contains specific step details.',
})

export type PostProcessingStep = Schema.Schema.Type<typeof PostProcessingStepSchema>

export const ReplicatingStepSchema = Schema.Struct({
  lastThirtyMinutesAverageBytesPerSecond: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source disks replication rate for the last 30 minutes in bytes per second.',
    }),
  ),
  lastTwoMinutesAverageBytesPerSecond: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source disks replication rate for the last 2 minutes in bytes per second.',
    }),
  ),
  replicatedBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Replicated bytes in the step.' }),
  ),
  totalBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total bytes to be handled in the step.' }),
  ),
}).annotate({ description: 'ReplicatingStep contains specific step details.' })

export type ReplicatingStep = Schema.Schema.Type<typeof ReplicatingStepSchema>

export const CycleStepSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the cycle step has ended.' }),
  ),
  initializingReplication: Schema.optionalKey(
    InitializingReplicationStepSchema.annotate({ description: 'Initializing replication step.' }),
  ),
  postProcessing: Schema.optionalKey(
    PostProcessingStepSchema.annotate({ description: 'Post processing step.' }),
  ),
  replicating: Schema.optionalKey(
    ReplicatingStepSchema.annotate({ description: 'Replicating step.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the cycle step has started.' }),
  ),
}).annotate({ description: 'CycleStep holds information about a step progress.' })

export type CycleStep = Schema.Schema.Type<typeof CycleStepSchema>

export const LocalizedMessageSchema = Schema.Struct({
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The locale used following the specification defined at https://www.rfc-editor.org/rfc/bcp/bcp47.txt. Examples are: "en-US", "fr-CH", "es-MX"',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized error message in the above locale.' }),
  ),
}).annotate({
  description:
    'Provides a localized error message that is safe to return to the user which can be attached to an RPC error.',
})

export type LocalizedMessage = Schema.Schema.Type<typeof LocalizedMessageSchema>

export const LinkSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes what the link offers.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the link.' })),
}).annotate({ description: 'Describes a URL link.' })

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const MigrationWarningSchema = Schema.Struct({
  actionItem: Schema.optionalKey(
    LocalizedMessageSchema.annotate({ description: 'Suggested action for solving the warning.' }),
  ),
  code: Schema.optionalKey(
    Schema.Literals(['WARNING_CODE_UNSPECIFIED', 'ADAPTATION_WARNING']).annotate({
      description: 'The warning code.',
    }),
  ),
  helpLinks: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'URL(s) pointing to additional information on handling the current warning.',
    }),
  ),
  warningMessage: Schema.optionalKey(
    LocalizedMessageSchema.annotate({ description: 'The localized warning message.' }),
  ),
  warningTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the warning occurred.' }),
  ),
}).annotate({
  description:
    'Represents migration resource warning information that can be used with google.rpc.Status message. MigrationWarning is used to present the user with warning information in migration operations.',
})

export type MigrationWarning = Schema.Schema.Type<typeof MigrationWarningSchema>

export const ReplicationCycleSchema = Schema.Struct({
  cycleNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: "The cycle's ordinal number." }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the replication cycle has ended.' }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Provides details on the state of the cycle in case of an error.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the ReplicationCycle.' }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The current progress in percentage of this cycle.',
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The current progress in percentage of this cycle. Was replaced by 'steps' field, which breaks down the cycle progression more accurately.",
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the replication cycle has started.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'FAILED', 'SUCCEEDED']).annotate({
      description: 'State of the ReplicationCycle.',
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(CycleStepSchema).annotate({
      description: "The cycle's steps list representing its progress.",
    }),
  ),
  totalPauseDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The accumulated duration the replication cycle was paused.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(MigrationWarningSchema).annotate({
      description: 'Output only. Warnings that occurred during the cycle.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'ReplicationCycle contains information about the current replication cycle status.',
})

export type ReplicationCycle = Schema.Schema.Type<typeof ReplicationCycleSchema>

export const ShuttingDownSourceVMStepSchema = Schema.Struct({}).annotate({
  description: 'ShuttingDownSourceVMStep contains specific step details.',
})

export type ShuttingDownSourceVMStep = Schema.Schema.Type<typeof ShuttingDownSourceVMStepSchema>

export const CutoverStepSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the step has ended.' }),
  ),
  finalSync: Schema.optionalKey(
    ReplicationCycleSchema.annotate({ description: 'Final sync step.' }),
  ),
  instantiatingMigratedVm: Schema.optionalKey(
    InstantiatingMigratedVMStepSchema.annotate({ description: 'Instantiating migrated VM step.' }),
  ),
  preparingVmDisks: Schema.optionalKey(
    PreparingVMDisksStepSchema.annotate({ description: 'Preparing VM disks step.' }),
  ),
  previousReplicationCycle: Schema.optionalKey(
    ReplicationCycleSchema.annotate({ description: 'A replication cycle prior cutover step.' }),
  ),
  shuttingDownSourceVm: Schema.optionalKey(
    ShuttingDownSourceVMStepSchema.annotate({ description: 'Shutting down VM step.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the step has started.' }),
  ),
}).annotate({ description: 'CutoverStep holds information about the cutover step progress.' })

export type CutoverStep = Schema.Schema.Type<typeof CutoverStepSchema>

export const CutoverJobSchema = Schema.Struct({
  computeEngineTargetDetails: Schema.optionalKey(
    ComputeEngineTargetDetailsSchema.annotate({
      description: 'Output only. Details of the target VM in Compute Engine.',
      readOnly: true,
    }),
  ),
  computeEngineVmDetails: Schema.optionalKey(
    TargetVMDetailsSchema.annotate({
      description:
        'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the cutover job had finished.',
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        "Output only. Provides details for the errors that led to the Cutover Job's state.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the cutover job.',
      readOnly: true,
    }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The current progress in percentage of the cutover job.',
      readOnly: true,
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The current progress in percentage of the cutover job.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'FAILED',
      'SUCCEEDED',
      'CANCELLED',
      'CANCELLING',
      'ACTIVE',
      'ADAPTING_OS',
    ]).annotate({ description: 'Output only. State of the cutover job.', readOnly: true }),
  ),
  stateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A message providing possible extra details about the current state.',
      readOnly: true,
    }),
  ),
  stateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the state was last updated.',
      readOnly: true,
    }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(CutoverStepSchema).annotate({
      description: 'Output only. The cutover steps list representing its progress.',
      readOnly: true,
    }),
  ),
  targetDetails: Schema.optionalKey(
    TargetVMDetailsSchema.annotate({
      description:
        'Output only. Details of the VM to create as the target of this cutover job. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CutoverJob message describes a cutover of a migrating VM. The CutoverJob is the operation of shutting down the VM, creating a snapshot and clonning the VM using the replicated snapshot.',
})

export type CutoverJob = Schema.Schema.Type<typeof CutoverJobSchema>

export const UpgradeStatusSchema = Schema.Struct({
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Provides details on the state of the upgrade operation in case of an error.',
    }),
  ),
  previousVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version from which we upgraded.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation was started.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'RUNNING', 'FAILED', 'SUCCEEDED']).annotate({
      description: 'The state of the upgradeAppliance operation.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version to upgrade to.' }),
  ),
}).annotate({ description: 'UpgradeStatus contains information about upgradeAppliance operation.' })

export type UpgradeStatus = Schema.Schema.Type<typeof UpgradeStatusSchema>

export const DatacenterConnectorSchema = Schema.Struct({
  applianceInfrastructureVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
      readOnly: true,
    }),
  ),
  applianceSoftwareVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
      readOnly: true,
    }),
  ),
  availableVersions: Schema.optionalKey(
    AvailableUpdatesSchema.annotate({
      description: 'Output only. The available versions for updating this appliance.',
      readOnly: true,
    }),
  ),
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The communication channel between the datacenter connector and Google Cloud.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time the connector was created (as an API call, not when it was actually installed).',
      readOnly: true,
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'Output only. Provides details on the state of the Datacenter Connector in case of an error.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. The connector's name.", readOnly: true }),
  ),
  registrationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service account to use in the connector when communicating with the cloud.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'OFFLINE', 'FAILED', 'ACTIVE']).annotate({
      description:
        'Output only. State of the DatacenterConnector, as determined by the health checks.',
      readOnly: true,
    }),
  ),
  stateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the state was last set.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time the connector was updated with an API call.',
      readOnly: true,
    }),
  ),
  upgradeStatus: Schema.optionalKey(
    UpgradeStatusSchema.annotate({
      description: 'Output only. The status of the current / last upgradeAppliance operation.',
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
    }),
  ),
}).annotate({
  description:
    'DatacenterConnector message describes a connector between the Source and Google Cloud, which is installed on a vmware datacenter (an OVA vm installed by the user) to connect the Datacenter to Google Cloud and support vm migration data transfer.',
})

export type DatacenterConnector = Schema.Schema.Type<typeof DatacenterConnectorSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const VmwareVmDetailsSchema = Schema.Struct({
  bootOption: Schema.optionalKey(
    Schema.Literals(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS']).annotate({
      description: 'Output only. The VM Boot Option.',
      readOnly: true,
    }),
  ),
  committedStorage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total size of the storage allocated to the VM in MB.',
    }),
  ),
  committedStorageMb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total size of the storage allocated to the VM in MB.',
    }),
  ),
  cpuCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of cpus in the VM.',
    }),
  ),
  datacenterDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The descriptive name of the vCenter's datacenter this VM is contained in.",
    }),
  ),
  datacenterId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The id of the vCenter's datacenter this VM is contained in.",
    }),
  ),
  diskCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of disks the VM has.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the VM. Note that this is not necessarily unique.',
    }),
  ),
  guestDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The VM's OS. See for example https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html for types of strings this might hold.",
    }),
  ),
  memoryMb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The size of the memory of the VM in MB.',
    }),
  ),
  powerState: Schema.optionalKey(
    Schema.Literals(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED']).annotate({
      description: 'The power state of the VM at the moment list was taken.',
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the VM in vCenter.' }),
  ),
  vmId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The VM's id in the source (note that this is not the MigratingVm's id). This is the moref id of the VM.",
    }),
  ),
}).annotate({ description: 'VmwareVmDetails describes a VM in vCenter.' })

export type VmwareVmDetails = Schema.Schema.Type<typeof VmwareVmDetailsSchema>

export const VmwareVmsDetailsSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(VmwareVmDetailsSchema).annotate({ description: 'The details of the vmware VMs.' }),
  ),
}).annotate({ description: 'VmwareVmsDetails describes VMs in vCenter.' })

export type VmwareVmsDetails = Schema.Schema.Type<typeof VmwareVmsDetailsSchema>

export const FetchInventoryResponseSchema = Schema.Struct({
  awsVms: Schema.optionalKey(
    AwsVmsDetailsSchema.annotate({
      description: 'The description of the VMs in a Source of type AWS.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp when the source was last queried (if the result is from the cache).',
      readOnly: true,
    }),
  ),
  vmwareVms: Schema.optionalKey(
    VmwareVmsDetailsSchema.annotate({
      description: 'The description of the VMs in a Source of type Vmware.',
    }),
  ),
}).annotate({ description: 'Response message for fetchInventory.' })

export type FetchInventoryResponse = Schema.Schema.Type<typeof FetchInventoryResponseSchema>

export const FinalizeMigrationRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for 'FinalizeMigration' request.",
})

export type FinalizeMigrationRequest = Schema.Schema.Type<typeof FinalizeMigrationRequestSchema>

export const GroupSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The create time timestamp.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided description of the group.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name is a user defined name for this group which can be updated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The Group name.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update time timestamp.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Describes message for 'Group' resource. The Group is a collections of several MigratingVms.",
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const ListCloneJobsResponseSchema = Schema.Struct({
  cloneJobs: Schema.optionalKey(
    Schema.Array(CloneJobSchema).annotate({
      description: 'Output only. The list of clone jobs response.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListCloneJobs' request." })

export type ListCloneJobsResponse = Schema.Schema.Type<typeof ListCloneJobsResponseSchema>

export const ListCutoverJobsResponseSchema = Schema.Struct({
  cutoverJobs: Schema.optionalKey(
    Schema.Array(CutoverJobSchema).annotate({
      description: 'Output only. The list of cutover jobs response.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListCutoverJobs' request." })

export type ListCutoverJobsResponse = Schema.Schema.Type<typeof ListCutoverJobsResponseSchema>

export const ListDatacenterConnectorsResponseSchema = Schema.Struct({
  datacenterConnectors: Schema.optionalKey(
    Schema.Array(DatacenterConnectorSchema).annotate({
      description: 'Output only. The list of sources response.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListDatacenterConnectors' request." })

export type ListDatacenterConnectorsResponse = Schema.Schema.Type<
  typeof ListDatacenterConnectorsResponseSchema
>

export const ListGroupsResponseSchema = Schema.Struct({
  groups: Schema.optionalKey(
    Schema.Array(GroupSchema).annotate({
      description: 'Output only. The list of groups response.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListGroups' request." })

export type ListGroupsResponse = Schema.Schema.Type<typeof ListGroupsResponseSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const ReplicationSyncSchema = Schema.Struct({
  lastSyncTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The most updated snapshot created time in the source that finished replication.',
    }),
  ),
}).annotate({
  description: 'ReplicationSync contain information about the last replica sync to the cloud.',
})

export type ReplicationSync = Schema.Schema.Type<typeof ReplicationSyncSchema>

export const SchedulePolicySchema = Schema.Struct({
  idleDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The idle duration between replication stages.' }),
  ),
  skipOsAdaptation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag to indicate whether to skip OS adaptation during the replication sync. OS adaptation is a process where the VM's operating system undergoes changes and adaptations to fully function on Compute Engine.",
    }),
  ),
}).annotate({ description: 'A policy for scheduling replications.' })

export type SchedulePolicy = Schema.Schema.Type<typeof SchedulePolicySchema>

export const MigratingVmSchema = Schema.Struct({
  awsSourceVmDetails: Schema.optionalKey(
    AwsSourceVmDetailsSchema.annotate({
      description: 'Output only. Details of the VM from an AWS source.',
      readOnly: true,
    }),
  ),
  computeEngineTargetDefaults: Schema.optionalKey(
    ComputeEngineTargetDefaultsSchema.annotate({
      description: 'Details of the target VM in Compute Engine.',
    }),
  ),
  computeEngineVmDefaults: Schema.optionalKey(
    TargetVMDetailsSchema.annotate({
      description:
        'Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_defaults instead.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
      readOnly: true,
    }),
  ),
  currentSyncInfo: Schema.optionalKey(
    ReplicationCycleSchema.annotate({
      description: 'Output only. Details of the current running replication cycle.',
      readOnly: true,
    }),
  ),
  cutoverForecast: Schema.optionalKey(
    CutoverForecastSchema.annotate({
      description:
        'Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description attached to the migrating VM by the user.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name attached to the MigratingVm by the user.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description:
        'Output only. Provides details on the state of the Migrating VM in case of an error in replication.',
      readOnly: true,
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The labels of the migrating VM.',
    }),
  ),
  lastReplicationCycle: Schema.optionalKey(
    ReplicationCycleSchema.annotate({
      description:
        'Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles.',
      readOnly: true,
    }),
  ),
  lastSync: Schema.optionalKey(
    ReplicationSyncSchema.annotate({
      description:
        'Output only. The most updated snapshot created time in the source that finished replication.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The identifier of the MigratingVm.',
      readOnly: true,
    }),
  ),
  policy: Schema.optionalKey(
    SchedulePolicySchema.annotate({ description: 'The replication schedule policy.' }),
  ),
  recentCloneJobs: Schema.optionalKey(
    Schema.Array(CloneJobSchema).annotate({
      description:
        'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
      readOnly: true,
    }),
  ),
  recentCutoverJobs: Schema.optionalKey(
    Schema.Array(CutoverJobSchema).annotate({
      description:
        'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
      readOnly: true,
    }),
  ),
  sourceVmId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. State of the MigratingVm.', readOnly: true }),
  ),
  stateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time the migrating VM state was updated.',
      readOnly: true,
    }),
  ),
  targetDefaults: Schema.optionalKey(
    TargetVMDetailsSchema.annotate({
      description:
        'The default configuration of the target VM that will be created in Google Cloud as a result of the migration. Deprecated: Use compute_engine_target_defaults instead.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time the migrating VM resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'MigratingVm describes the VM that will be migrated from a Source environment and its replication state.',
})

export type MigratingVm = Schema.Schema.Type<typeof MigratingVmSchema>

export const ListMigratingVmsResponseSchema = Schema.Struct({
  migratingVms: Schema.optionalKey(
    Schema.Array(MigratingVmSchema).annotate({
      description: 'Output only. The list of Migrating VMs response.',
      readOnly: true,
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListMigratingVms' request." })

export type ListMigratingVmsResponse = Schema.Schema.Type<typeof ListMigratingVmsResponseSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const ListReplicationCyclesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  replicationCycles: Schema.optionalKey(
    Schema.Array(ReplicationCycleSchema).annotate({
      description: 'Output only. The list of replication cycles response.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListReplicationCycles' request." })

export type ListReplicationCyclesResponse = Schema.Schema.Type<
  typeof ListReplicationCyclesResponseSchema
>

export const VmwareSourceDetailsSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The credentials password. This is write only and can not be read in a GET operation.',
    }),
  ),
  thumbprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The thumbprint representing the certificate for the vcenter.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The credentials username.' }),
  ),
  vcenterIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ip address of the vcenter this Source represents.',
    }),
  ),
}).annotate({
  description:
    'VmwareSourceDetails message describes a specific source details for the vmware source type.',
})

export type VmwareSourceDetails = Schema.Schema.Type<typeof VmwareSourceDetailsSchema>

export const SourceSchema = Schema.Struct({
  aws: Schema.optionalKey(
    AwsSourceDetailsSchema.annotate({ description: 'AWS type source details.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The create time timestamp.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-provided description of the source.' }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Output only. Provides details on the state of the Source in case of an error.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The labels of the source.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The Source name.', readOnly: true }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The update time timestamp.',
      readOnly: true,
    }),
  ),
  vmware: Schema.optionalKey(
    VmwareSourceDetailsSchema.annotate({ description: 'Vmware type source details.' }),
  ),
}).annotate({
  description:
    'Source message describes a specific vm migration Source resource. It contains the source environment information.',
})

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const ListSourcesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  sources: Schema.optionalKey(
    Schema.Array(SourceSchema).annotate({
      description: 'Output only. The list of sources response.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListSources' request." })

export type ListSourcesResponse = Schema.Schema.Type<typeof ListSourcesResponseSchema>

export const TargetProjectSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The target project's description." }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the target project.',
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target project ID (number) or project name.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time the target project resource was updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'TargetProject message represents a target Compute Engine project for a migration or a clone.',
})

export type TargetProject = Schema.Schema.Type<typeof TargetProjectSchema>

export const ListTargetProjectsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  targetProjects: Schema.optionalKey(
    Schema.Array(TargetProjectSchema).annotate({
      description: 'Output only. The list of target response.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListTargetProjects' call." })

export type ListTargetProjectsResponse = Schema.Schema.Type<typeof ListTargetProjectsResponseSchema>

export const VmUtilizationMetricsSchema = Schema.Struct({
  cpuAverage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Average CPU usage, percent.' }),
  ),
  cpuAveragePercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Average CPU usage, percent.' }),
  ),
  cpuMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max CPU usage, percent.' }),
  ),
  cpuMaxPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max CPU usage, percent.' }),
  ),
  diskIoRateAverage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Average disk IO rate, in kilobytes per second.' }),
  ),
  diskIoRateAverageKbps: Schema.optionalKey(
    Schema.String.annotate({ description: 'Average disk IO rate, in kilobytes per second.' }),
  ),
  diskIoRateMax: Schema.optionalKey(
    Schema.String.annotate({ description: 'Max disk IO rate, in kilobytes per second.' }),
  ),
  diskIoRateMaxKbps: Schema.optionalKey(
    Schema.String.annotate({ description: 'Max disk IO rate, in kilobytes per second.' }),
  ),
  memoryAverage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Average memory usage, percent.',
    }),
  ),
  memoryAveragePercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Average memory usage, percent.',
    }),
  ),
  memoryMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max memory usage, percent.' }),
  ),
  memoryMaxPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Max memory usage, percent.' }),
  ),
  networkThroughputAverage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
    }),
  ),
  networkThroughputAverageKbps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
    }),
  ),
  networkThroughputMax: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
    }),
  ),
  networkThroughputMaxKbps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
    }),
  ),
}).annotate({ description: 'Utilization metrics values for a single VM.' })

export type VmUtilizationMetrics = Schema.Schema.Type<typeof VmUtilizationMetricsSchema>

export const VmUtilizationInfoSchema = Schema.Struct({
  utilization: Schema.optionalKey(
    VmUtilizationMetricsSchema.annotate({ description: 'Utilization metrics for this VM.' }),
  ),
  vmId: Schema.optionalKey(Schema.String.annotate({ description: "The VM's ID in the source." })),
  vmwareVmDetails: Schema.optionalKey(
    VmwareVmDetailsSchema.annotate({
      description: 'The description of the VM in a Source of type Vmware.',
    }),
  ),
}).annotate({ description: 'Utilization information of a single VM.' })

export type VmUtilizationInfo = Schema.Schema.Type<typeof VmUtilizationInfoSchema>

export const UtilizationReportSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The report display name, as assigned by the user.' }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'Output only. Provides details on the state of the report in case of an error.',
      readOnly: true,
    }),
  ),
  frameEndTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The report unique name.', readOnly: true }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'Output only. Current state of the report.',
      readOnly: true,
    }),
  ),
  stateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the state was last set.',
      readOnly: true,
    }),
  ),
  timeFrame: Schema.optionalKey(
    Schema.Literals(['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR']).annotate({
      description: 'Time frame of the report.',
    }),
  ),
  vmCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of VMs included in the report.',
      readOnly: true,
    }),
  ),
  vms: Schema.optionalKey(
    Schema.Array(VmUtilizationInfoSchema).annotate({
      description:
        'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
    }),
  ),
  vmsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Total number of VMs included in the report.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Utilization report details the utilization (CPU, memory, etc.) of selected source VMs.',
})

export type UtilizationReport = Schema.Schema.Type<typeof UtilizationReportSchema>

export const ListUtilizationReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      readOnly: true,
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Locations that could not be reached.',
      readOnly: true,
    }),
  ),
  utilizationReports: Schema.optionalKey(
    Schema.Array(UtilizationReportSchema).annotate({
      description: 'Output only. The list of reports.',
      readOnly: true,
    }),
  ),
}).annotate({ description: "Response message for 'ListUtilizationReports' request." })

export type ListUtilizationReportsResponse = Schema.Schema.Type<
  typeof ListUtilizationReportsResponseSchema
>

export const MigrationErrorSchema = Schema.Struct({
  actionItem: Schema.optionalKey(
    LocalizedMessageSchema.annotate({
      description: 'Output only. Suggested action for solving the error.',
      readOnly: true,
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Output only. The error code.', readOnly: true }),
  ),
  errorMessage: Schema.optionalKey(
    LocalizedMessageSchema.annotate({
      description: 'Output only. The localized error message.',
      readOnly: true,
    }),
  ),
  errorTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the error occurred.',
      readOnly: true,
    }),
  ),
  helpLinks: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description:
        'Output only. URL(s) pointing to additional information on handling the current error.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Represents migration resource error information that can be used with google.rpc.Status message. MigrationError is used to present the user with error information in migration operations.',
})

export type MigrationError = Schema.Schema.Type<typeof MigrationErrorSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  requestedCancellation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PauseMigrationRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for 'PauseMigration' request.",
})

export type PauseMigrationRequest = Schema.Schema.Type<typeof PauseMigrationRequestSchema>

export const RemoveGroupMigrationRequestSchema = Schema.Struct({
  migratingVm: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MigratingVm to remove.' }),
  ),
}).annotate({ description: "Request message for 'RemoveMigration' request." })

export type RemoveGroupMigrationRequest = Schema.Schema.Type<
  typeof RemoveGroupMigrationRequestSchema
>

export const ResumeMigrationRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for 'ResumeMigration' request.",
})

export type ResumeMigrationRequest = Schema.Schema.Type<typeof ResumeMigrationRequestSchema>

export const StartMigrationRequestSchema = Schema.Struct({}).annotate({
  description: "Request message for 'StartMigrationRequest' request.",
})

export type StartMigrationRequest = Schema.Schema.Type<typeof StartMigrationRequestSchema>

export const UpgradeApplianceRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
    }),
  ),
}).annotate({ description: "Request message for 'UpgradeAppliance' request." })

export type UpgradeApplianceRequest = Schema.Schema.Type<typeof UpgradeApplianceRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ datacenterConnector: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpgradeApplianceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1GroupAddGroupMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddGroupMigrationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1GroupRemoveGroupMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RemoveGroupMigrationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1MigratingVmFinalizeMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ migratingVm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FinalizeMigrationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1MigratingVmPauseMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ migratingVm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PauseMigrationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1MigratingVmResumeMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ migratingVm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResumeMigrationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1alpha1MigratingVmStartMigrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ migratingVm: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartMigrationRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TargetProjectSchema),
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetProjectSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV1alpha1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1alpha1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelCutoverJobRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentCloneJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCloneJobsResponseSchema),
})

export const postV1alpha1ParentCloneJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cloneJobId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CloneJobSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentCutoverJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCutoverJobsResponseSchema),
})

export const postV1alpha1ParentCutoverJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cutoverJobId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CutoverJobSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDatacenterConnectorsResponseSchema),
})

export const postV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      datacenterConnectorId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatacenterConnectorSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGroupsResponseSchema),
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentMigratingVmsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals([
          'MIGRATING_VM_VIEW_UNSPECIFIED',
          'MIGRATING_VM_VIEW_BASIC',
          'MIGRATING_VM_VIEW_FULL',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMigratingVmsResponseSchema),
})

export const postV1alpha1ParentMigratingVmsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      migratingVmId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(MigratingVmSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentReplicationCyclesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReplicationCyclesResponseSchema),
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSourcesResponseSchema),
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SourceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentTargetProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTargetProjectsResponseSchema),
})

export const postV1alpha1ParentTargetProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      targetProjectId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TargetProjectSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1ParentUtilizationReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUtilizationReportsResponseSchema),
})

export const postV1alpha1ParentUtilizationReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
      utilizationReportId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UtilizationReportSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1alpha1SourceFetchInventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ source: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      forceRefresh: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FetchInventoryResponseSchema),
})
