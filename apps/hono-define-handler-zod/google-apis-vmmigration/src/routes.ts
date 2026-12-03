import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessKeyCredentialsSchema = z
  .object({
    accessKeyId: z.string().meta({ description: 'AWS access key ID.' }).exactOptional(),
    secretAccessKey: z
      .string()
      .meta({ description: 'Input only. AWS secret access key.' })
      .exactOptional(),
    sessionToken: z
      .string()
      .meta({
        description:
          'Input only. AWS session token. Used only when AWS security token service (STS) is responsible for creating the temporary credentials.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message describing AWS Credentials using access key id and secret.' })

export type AccessKeyCredentials = z.infer<typeof AccessKeyCredentialsSchema>

export const AdaptingOSStepSchema = z
  .object({})
  .meta({ description: 'AdaptingOSStep contains specific step details.' })

export type AdaptingOSStep = z.infer<typeof AdaptingOSStepSchema>

export const AddGroupMigrationRequestSchema = z
  .object({
    migratingVm: z
      .string()
      .meta({ description: 'The full path name of the MigratingVm to add.' })
      .exactOptional(),
  })
  .meta({ description: "Request message for 'AddGroupMigration' request." })

export type AddGroupMigrationRequest = z.infer<typeof AddGroupMigrationRequestSchema>

export const ApplianceVersionSchema = z
  .object({
    critical: z
      .boolean()
      .meta({
        description: "Determine whether it's critical to upgrade the appliance to this version.",
      })
      .exactOptional(),
    releaseNotesUri: z
      .string()
      .meta({ description: 'Link to a page that contains the version release notes.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'A link for downloading the version.' }).exactOptional(),
    version: z.string().meta({ description: 'The appliance version.' }).exactOptional(),
  })
  .meta({ description: 'Describes an appliance version.' })

export type ApplianceVersion = z.infer<typeof ApplianceVersionSchema>

export const AppliedLicenseSchema = z
  .object({
    osLicense: z
      .string()
      .meta({ description: "The OS license returned from the adaptation module's report." })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'NONE', 'PAYG', 'BYOL'])
      .meta({ description: 'The license type that was used in OS adaptation.' })
      .exactOptional(),
  })
  .meta({
    description: 'AppliedLicense holds the license data returned by adaptation module report.',
  })

export type AppliedLicense = z.infer<typeof AppliedLicenseSchema>

export const AvailableUpdatesSchema = z
  .object({
    inPlaceUpdate: ApplianceVersionSchema.meta({
      description:
        'The latest version for in place update. The current appliance can be updated to this version using the API or m4c CLI.',
    }).exactOptional(),
    newDeployableAppliance: ApplianceVersionSchema.meta({
      description:
        "The newest deployable version of the appliance. The current appliance can't be updated into this version, and the owner must manually deploy this OVA to a new appliance.",
    }).exactOptional(),
  })
  .meta({ description: 'Holds informatiom about the available versions for upgrade.' })

export type AvailableUpdates = z.infer<typeof AvailableUpdatesSchema>

export const AwsSecurityGroupSchema = z
  .object({
    id: z.string().meta({ description: 'The AWS security group id.' }).exactOptional(),
    name: z.string().meta({ description: 'The AWS security group name.' }).exactOptional(),
  })
  .meta({ description: 'AwsSecurityGroup describes a security group of an AWS VM.' })

export type AwsSecurityGroup = z.infer<typeof AwsSecurityGroupSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const TagSchema = z
  .object({
    key: z.string().meta({ description: 'Key of tag.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of tag.' }).exactOptional(),
  })
  .meta({ description: 'Tag is an AWS tag representation.' })

export type Tag = z.infer<typeof TagSchema>

export const AwsSourceDetailsSchema = z
  .object({
    accessKeyCreds: AccessKeyCredentialsSchema.meta({
      description: 'AWS Credentials using access key id and secret.',
    }).exactOptional(),
    awsRegion: z
      .string()
      .meta({ description: 'Immutable. The AWS region that the source VMs will be migrated from.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'Output only. Provides details on the state of the Source in case of an error.',
      readOnly: true,
    }).exactOptional(),
    inventorySecurityGroupNames: z
      .array(z.string())
      .meta({ description: 'AWS security group names to limit the scope of the source inventory.' })
      .exactOptional(),
    inventoryTagList: z
      .array(TagSchema)
      .meta({ description: 'AWS resource tags to limit the scope of the source inventory.' })
      .exactOptional(),
    migrationResourcesUserTags: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User specified tags to add to every M2VM generated resource in AWS. These tags will be set in addition to the default tags that are set as part of the migration process. The tags must not begin with the reserved prefix `m2vm`.',
      })
      .exactOptional(),
    publicIp: z
      .string()
      .meta({
        description:
          "Output only. The source's public IP. All communication initiated by this source will originate from this IP.",
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'FAILED', 'ACTIVE'])
      .meta({
        description: 'Output only. State of the source as determined by the health check.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'AwsSourceDetails message describes a specific source details for the AWS source type.',
  })

export type AwsSourceDetails = z.infer<typeof AwsSourceDetailsSchema>

export const AwsSourceVmDetailsSchema = z
  .object({
    committedStorageBytes: z
      .string()
      .meta({ description: 'The total size of the disks being migrated in bytes.' })
      .exactOptional(),
    firmware: z
      .enum(['FIRMWARE_UNSPECIFIED', 'EFI', 'BIOS'])
      .meta({ description: 'The firmware type of the source VM.' })
      .exactOptional(),
  })
  .meta({ description: 'Represent the source AWS VM details.' })

export type AwsSourceVmDetails = z.infer<typeof AwsSourceVmDetailsSchema>

export const AwsVmDetailsSchema = z
  .object({
    architecture: z
      .enum(['VM_ARCHITECTURE_UNSPECIFIED', 'I386', 'X86_64', 'ARM64', 'X86_64_MAC'])
      .meta({ description: 'The CPU architecture.' })
      .exactOptional(),
    bootOption: z
      .enum(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS'])
      .meta({ description: 'The VM Boot Option.' })
      .exactOptional(),
    committedStorageMb: z
      .string()
      .meta({ description: 'The total size of the storage allocated to the VM in MB.' })
      .exactOptional(),
    cpuCount: z.int32().meta({ description: 'The number of cpus the VM has.' }).exactOptional(),
    diskCount: z.int32().meta({ description: 'The number of disks the VM has.' }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The display name of the VM. Note that this value is not necessarily unique.',
      })
      .exactOptional(),
    instanceType: z.string().meta({ description: 'The instance type of the VM.' }).exactOptional(),
    memoryMb: z.int32().meta({ description: 'The memory size of the VM in MB.' }).exactOptional(),
    osDescription: z.string().meta({ description: "The VM's OS." }).exactOptional(),
    powerState: z
      .enum(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED', 'PENDING'])
      .meta({
        description: 'Output only. The power state of the VM at the moment list was taken.',
        readOnly: true,
      })
      .exactOptional(),
    securityGroups: z
      .array(AwsSecurityGroupSchema)
      .meta({ description: 'The security groups the VM belongs to.' })
      .exactOptional(),
    sourceDescription: z
      .string()
      .meta({ description: "The descriptive name of the AWS's source this VM is connected to." })
      .exactOptional(),
    sourceId: z
      .string()
      .meta({ description: "The id of the AWS's source this VM is connected to." })
      .exactOptional(),
    tags: z
      .record(z.string(), z.string())
      .meta({ description: 'The tags of the VM.' })
      .exactOptional(),
    virtualizationType: z
      .enum(['VM_VIRTUALIZATION_TYPE_UNSPECIFIED', 'HVM', 'PARAVIRTUAL'])
      .meta({ description: 'The virtualization type.' })
      .exactOptional(),
    vmId: z.string().meta({ description: 'The VM ID in AWS.' }).exactOptional(),
    vpcId: z.string().meta({ description: 'The VPC ID the VM belongs to.' }).exactOptional(),
    zone: z.string().meta({ description: 'The AWS zone of the VM.' }).exactOptional(),
  })
  .meta({ description: 'AwsVmDetails describes a VM in AWS.' })

export type AwsVmDetails = z.infer<typeof AwsVmDetailsSchema>

export const AwsVmsDetailsSchema = z
  .object({
    details: z
      .array(AwsVmDetailsSchema)
      .meta({ description: 'The details of the AWS VMs.' })
      .exactOptional(),
  })
  .meta({ description: 'AWSVmsDetails describes VMs in AWS.' })

export type AwsVmsDetails = z.infer<typeof AwsVmsDetailsSchema>

export const CancelCloneJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'CancelCloneJob' request." })

export type CancelCloneJobRequest = z.infer<typeof CancelCloneJobRequestSchema>

export const CancelCutoverJobRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'CancelCutoverJob' request." })

export type CancelCutoverJobRequest = z.infer<typeof CancelCutoverJobRequestSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const SchedulingNodeAffinitySchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The label key of Node resource to reference.' })
      .exactOptional(),
    operator: z
      .enum(['OPERATOR_UNSPECIFIED', 'IN', 'NOT_IN'])
      .meta({
        description:
          'The operator to use for the node resources specified in the `values` parameter.',
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: 'Corresponds to the label values of Node resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Node Affinity: the configuration of desired nodes onto which this Instance could be scheduled. Based on https://cloud.google.com/compute/docs/reference/rest/v1/instances/setScheduling',
  })

export type SchedulingNodeAffinity = z.infer<typeof SchedulingNodeAffinitySchema>

export const ComputeSchedulingSchema = z
  .object({
    automaticRestart: z.boolean().exactOptional(),
    minNodeCpus: z
      .int32()
      .meta({
        description:
          'The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node. Ignored if no node_affinites are configured.',
      })
      .exactOptional(),
    nodeAffinities: z
      .array(SchedulingNodeAffinitySchema)
      .meta({
        description:
          'A set of node affinity and anti-affinity configurations for sole tenant nodes.',
      })
      .exactOptional(),
    onHostMaintenance: z
      .enum(['ON_HOST_MAINTENANCE_UNSPECIFIED', 'TERMINATE', 'MIGRATE'])
      .meta({
        description:
          'How the instance should behave when the host machine undergoes maintenance that may temporarily impact instance performance.',
      })
      .exactOptional(),
    restartType: z
      .enum(['RESTART_TYPE_UNSPECIFIED', 'AUTOMATIC_RESTART', 'NO_AUTOMATIC_RESTART'])
      .meta({
        description:
          'Whether the Instance should be automatically restarted whenever it is terminated by Compute Engine (not terminated by user). This configuration is identical to `automaticRestart` field in Compute Engine create instance under scheduling. It was changed to an enum (instead of a boolean) to match the default value in Compute Engine which is automatic restart.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Scheduling information for VM on maintenance/restart behaviour and node allocation in sole tenant nodes.',
  })

export type ComputeScheduling = z.infer<typeof ComputeSchedulingSchema>

export const NetworkInterfaceSchema = z
  .object({
    externalIp: z
      .string()
      .meta({ description: 'The external IP to define in the NIC.' })
      .exactOptional(),
    internalIp: z
      .string()
      .meta({
        description:
          'The internal IP to define in the NIC. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
      })
      .exactOptional(),
    network: z.string().meta({ description: 'The network to connect the NIC to.' }).exactOptional(),
    subnetwork: z
      .string()
      .meta({ description: 'The subnetwork to connect the NIC to.' })
      .exactOptional(),
  })
  .meta({ description: 'NetworkInterface represents a NIC of a VM.' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const ComputeEngineTargetDetailsSchema = z
  .object({
    additionalLicenses: z
      .array(z.string())
      .meta({ description: 'Additional licenses to assign to the VM.' })
      .exactOptional(),
    appliedLicense: AppliedLicenseSchema.meta({
      description: 'The OS license returned from the adaptation module report.',
    }).exactOptional(),
    bootOption: z
      .enum([
        'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
        'COMPUTE_ENGINE_BOOT_OPTION_EFI',
        'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
      ])
      .meta({ description: 'The VM Boot Option, as set in the source vm.' })
      .exactOptional(),
    computeScheduling: ComputeSchedulingSchema.meta({
      description: 'Compute instance scheduling information (if empty default is used).',
    }).exactOptional(),
    diskType: z
      .enum([
        'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
        'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
        'COMPUTE_ENGINE_DISK_TYPE_SSD',
        'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
      ])
      .meta({ description: 'The disk type to use in the VM.' })
      .exactOptional(),
    hostname: z.string().meta({ description: 'The hostname to assign to the VM.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A map of labels to associate with the VM.' })
      .exactOptional(),
    licenseType: z
      .enum([
        'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
        'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
        'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
      ])
      .meta({ description: 'The license type to use in OS adaptation.' })
      .exactOptional(),
    machineType: z
      .string()
      .meta({ description: 'The machine type to create the VM with.' })
      .exactOptional(),
    machineTypeSeries: z
      .string()
      .meta({ description: 'The machine type series to create the VM with.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'The metadata key/value pairs to assign to the VM.' })
      .exactOptional(),
    networkInterfaces: z
      .array(NetworkInterfaceSchema)
      .meta({ description: 'List of NICs connected to this VM.' })
      .exactOptional(),
    networkTags: z
      .array(z.string())
      .meta({ description: 'A map of network tags to associate with the VM.' })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'The Google Cloud target project ID or project name.' })
      .exactOptional(),
    secureBoot: z
      .boolean()
      .meta({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'The service account to associate the VM with.' })
      .exactOptional(),
    vmName: z.string().meta({ description: 'The name of the VM to create.' }).exactOptional(),
    zone: z.string().meta({ description: 'The zone in which to create the VM.' }).exactOptional(),
  })
  .meta({
    description:
      'ComputeEngineTargetDetails is a collection of details for creating a VM in a target Compute Engine project.',
  })

export type ComputeEngineTargetDetails = z.infer<typeof ComputeEngineTargetDetailsSchema>

export const TargetVMDetailsSchema = z
  .object({
    appliedLicense: AppliedLicenseSchema.meta({
      description: 'Output only. The OS license returned from the adaptation module report.',
      readOnly: true,
    }).exactOptional(),
    bootOption: z
      .enum(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS'])
      .meta({
        description: 'Output only. The VM Boot Option, as set in the source vm.',
        readOnly: true,
      })
      .exactOptional(),
    computeScheduling: ComputeSchedulingSchema.meta({
      description: 'Compute instance scheduling information (if empty default is used).',
    }).exactOptional(),
    diskType: z
      .enum(['DISK_TYPE_UNSPECIFIED', 'STANDARD', 'BALANCED', 'SSD'])
      .meta({ description: 'The disk type to use in the VM.' })
      .exactOptional(),
    externalIp: z
      .string()
      .meta({ description: 'The external IP to define in the VM.' })
      .exactOptional(),
    internalIp: z
      .string()
      .meta({
        description:
          'The internal IP to define in the VM. The formats accepted are: `ephemeral` \\ ipv4 address \\ a named address resource full path.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A map of labels to associate with the VM.' })
      .exactOptional(),
    licenseType: z
      .enum(['DEFAULT', 'PAYG', 'BYOL'])
      .meta({ description: 'The license type to use in OS adaptation.' })
      .exactOptional(),
    machineType: z
      .string()
      .meta({ description: 'The machine type to create the VM with.' })
      .exactOptional(),
    machineTypeSeries: z
      .string()
      .meta({ description: 'The machine type series to create the VM with.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'The metadata key/value pairs to assign to the VM.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the VM to create.' }).exactOptional(),
    network: z.string().meta({ description: 'The network to connect the VM to.' }).exactOptional(),
    networkInterfaces: z
      .array(NetworkInterfaceSchema)
      .meta({ description: 'List of NICs connected to this VM.' })
      .exactOptional(),
    networkTags: z
      .array(z.string())
      .meta({ description: 'A map of network tags to associate with the VM.' })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'Output only. The project in which to create the VM.', readOnly: true })
      .exactOptional(),
    secureBoot: z
      .boolean()
      .meta({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'The service account to associate the VM with.' })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({ description: 'The subnetwork to connect the VM to.' })
      .exactOptional(),
    targetProject: z
      .string()
      .meta({
        description:
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
      })
      .exactOptional(),
    zone: z.string().meta({ description: 'The zone in which to create the VM.' }).exactOptional(),
  })
  .meta({
    description:
      'TargetVMDetails is a collection of details for creating a VM in a target Compute Engine project.',
  })

export type TargetVMDetails = z.infer<typeof TargetVMDetailsSchema>

export const InstantiatingMigratedVMStepSchema = z
  .object({})
  .meta({ description: 'InstantiatingMigratedVMStep contains specific step details.' })

export type InstantiatingMigratedVMStep = z.infer<typeof InstantiatingMigratedVMStepSchema>

export const PreparingVMDisksStepSchema = z
  .object({})
  .meta({ description: 'PreparingVMDisksStep contains specific step details.' })

export type PreparingVMDisksStep = z.infer<typeof PreparingVMDisksStepSchema>

export const CloneStepSchema = z
  .object({
    adaptingOs: AdaptingOSStepSchema.meta({ description: 'Adapting OS step.' }).exactOptional(),
    endTime: z.string().meta({ description: 'The time the step has ended.' }).exactOptional(),
    instantiatingMigratedVm: InstantiatingMigratedVMStepSchema.meta({
      description: 'Instantiating migrated VM step.',
    }).exactOptional(),
    preparingVmDisks: PreparingVMDisksStepSchema.meta({
      description: 'Preparing VM disks step.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'The time the step has started.' }).exactOptional(),
  })
  .meta({ description: 'CloneStep holds information about the clone step progress.' })

export type CloneStep = z.infer<typeof CloneStepSchema>

export const CloneJobSchema = z
  .object({
    computeEngineTargetDetails: ComputeEngineTargetDetailsSchema.meta({
      description: 'Output only. Details of the target VM in Compute Engine.',
      readOnly: true,
    }).exactOptional(),
    computeEngineVmDetails: TargetVMDetailsSchema.meta({
      description:
        'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The time the clone job was ended.', readOnly: true })
      .exactOptional(),
    error: StatusSchema.meta({
      description:
        "Output only. Provides details for the errors that led to the Clone Job's state.",
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the clone.', readOnly: true })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'ACTIVE',
        'FAILED',
        'SUCCEEDED',
        'CANCELLED',
        'CANCELLING',
        'ADAPTING_OS',
      ])
      .meta({ description: 'Output only. State of the clone job.', readOnly: true })
      .exactOptional(),
    stateTime: z
      .string()
      .meta({ description: 'Output only. The time the state was last updated.', readOnly: true })
      .exactOptional(),
    steps: z
      .array(CloneStepSchema)
      .meta({
        description: 'Output only. The clone steps list representing its progress.',
        readOnly: true,
      })
      .exactOptional(),
    targetDetails: TargetVMDetailsSchema.meta({
      description:
        'Output only. Details of the VM to create as the target of this clone job. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'CloneJob describes the process of creating a clone of a MigratingVM to the requested target based on the latest successful uploaded snapshots. While the migration cycles of a MigratingVm take place, it is possible to verify the uploaded VM can be started in the cloud, by creating a clone. The clone can be created without any downtime, and it is created using the latest snapshots which are already in the cloud. The cloneJob is only responsible for its work, not its products, which means once it is finished, it will never touch the instance it created. It will only delete it in case of the CloneJob being cancelled or upon failure to clone.',
  })

export type CloneJob = z.infer<typeof CloneJobSchema>

export const ComputeEngineTargetDefaultsSchema = z
  .object({
    additionalLicenses: z
      .array(z.string())
      .meta({ description: 'Additional licenses to assign to the VM.' })
      .exactOptional(),
    appliedLicense: AppliedLicenseSchema.meta({
      description: 'Output only. The OS license returned from the adaptation module report.',
      readOnly: true,
    }).exactOptional(),
    bootOption: z
      .enum([
        'COMPUTE_ENGINE_BOOT_OPTION_UNSPECIFIED',
        'COMPUTE_ENGINE_BOOT_OPTION_EFI',
        'COMPUTE_ENGINE_BOOT_OPTION_BIOS',
      ])
      .meta({
        description: 'Output only. The VM Boot Option, as set in the source vm.',
        readOnly: true,
      })
      .exactOptional(),
    computeScheduling: ComputeSchedulingSchema.meta({
      description: 'Compute instance scheduling information (if empty default is used).',
    }).exactOptional(),
    diskType: z
      .enum([
        'COMPUTE_ENGINE_DISK_TYPE_UNSPECIFIED',
        'COMPUTE_ENGINE_DISK_TYPE_STANDARD',
        'COMPUTE_ENGINE_DISK_TYPE_SSD',
        'COMPUTE_ENGINE_DISK_TYPE_BALANCED',
      ])
      .meta({ description: 'The disk type to use in the VM.' })
      .exactOptional(),
    hostname: z.string().meta({ description: 'The hostname to assign to the VM.' }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'A map of labels to associate with the VM.' })
      .exactOptional(),
    licenseType: z
      .enum([
        'COMPUTE_ENGINE_LICENSE_TYPE_DEFAULT',
        'COMPUTE_ENGINE_LICENSE_TYPE_PAYG',
        'COMPUTE_ENGINE_LICENSE_TYPE_BYOL',
      ])
      .meta({ description: 'The license type to use in OS adaptation.' })
      .exactOptional(),
    machineType: z
      .string()
      .meta({ description: 'The machine type to create the VM with.' })
      .exactOptional(),
    machineTypeSeries: z
      .string()
      .meta({ description: 'The machine type series to create the VM with.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'The metadata key/value pairs to assign to the VM.' })
      .exactOptional(),
    networkInterfaces: z
      .array(NetworkInterfaceSchema)
      .meta({ description: 'List of NICs connected to this VM.' })
      .exactOptional(),
    networkTags: z
      .array(z.string())
      .meta({ description: 'A map of network tags to associate with the VM.' })
      .exactOptional(),
    secureBoot: z
      .boolean()
      .meta({
        description:
          'Defines whether the instance has Secure Boot enabled. This can be set to true only if the vm boot option is EFI.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({ description: 'The service account to associate the VM with.' })
      .exactOptional(),
    targetProject: z
      .string()
      .meta({
        description:
          'The full path of the resource of type TargetProject which represents the Compute Engine project in which to create this VM.',
      })
      .exactOptional(),
    vmName: z.string().meta({ description: 'The name of the VM to create.' }).exactOptional(),
    zone: z.string().meta({ description: 'The zone in which to create the VM.' }).exactOptional(),
  })
  .meta({
    description:
      'ComputeEngineTargetDefaults is a collection of details for creating a VM in a target Compute Engine project.',
  })

export type ComputeEngineTargetDefaults = z.infer<typeof ComputeEngineTargetDefaultsSchema>

export const CutoverForecastSchema = z
  .object({
    estimatedCutoverJobDuration: z
      .string()
      .meta({ description: 'Output only. Estimation of the CutoverJob duration.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description: 'CutoverForecast holds information about future CutoverJobs of a MigratingVm.',
  })

export type CutoverForecast = z.infer<typeof CutoverForecastSchema>

export const InitializingReplicationStepSchema = z
  .object({})
  .meta({ description: 'InitializingReplicationStep contains specific step details.' })

export type InitializingReplicationStep = z.infer<typeof InitializingReplicationStepSchema>

export const PostProcessingStepSchema = z
  .object({})
  .meta({ description: 'PostProcessingStep contains specific step details.' })

export type PostProcessingStep = z.infer<typeof PostProcessingStepSchema>

export const ReplicatingStepSchema = z
  .object({
    lastThirtyMinutesAverageBytesPerSecond: z
      .string()
      .meta({
        description:
          'The source disks replication rate for the last 30 minutes in bytes per second.',
      })
      .exactOptional(),
    lastTwoMinutesAverageBytesPerSecond: z
      .string()
      .meta({
        description:
          'The source disks replication rate for the last 2 minutes in bytes per second.',
      })
      .exactOptional(),
    replicatedBytes: z
      .string()
      .meta({ description: 'Replicated bytes in the step.' })
      .exactOptional(),
    totalBytes: z
      .string()
      .meta({ description: 'Total bytes to be handled in the step.' })
      .exactOptional(),
  })
  .meta({ description: 'ReplicatingStep contains specific step details.' })

export type ReplicatingStep = z.infer<typeof ReplicatingStepSchema>

export const CycleStepSchema = z
  .object({
    endTime: z.string().meta({ description: 'The time the cycle step has ended.' }).exactOptional(),
    initializingReplication: InitializingReplicationStepSchema.meta({
      description: 'Initializing replication step.',
    }).exactOptional(),
    postProcessing: PostProcessingStepSchema.meta({
      description: 'Post processing step.',
    }).exactOptional(),
    replicating: ReplicatingStepSchema.meta({ description: 'Replicating step.' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time the cycle step has started.' })
      .exactOptional(),
  })
  .meta({ description: 'CycleStep holds information about a step progress.' })

export type CycleStep = z.infer<typeof CycleStepSchema>

export const LocalizedMessageSchema = z
  .object({
    locale: z
      .string()
      .meta({
        description:
          'The locale used following the specification defined at https://www.rfc-editor.org/rfc/bcp/bcp47.txt. Examples are: "en-US", "fr-CH", "es-MX"',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The localized error message in the above locale.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a localized error message that is safe to return to the user which can be attached to an RPC error.',
  })

export type LocalizedMessage = z.infer<typeof LocalizedMessageSchema>

export const LinkSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Describes what the link offers.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the link.' }).exactOptional(),
  })
  .meta({ description: 'Describes a URL link.' })

export type Link = z.infer<typeof LinkSchema>

export const MigrationWarningSchema = z
  .object({
    actionItem: LocalizedMessageSchema.meta({
      description: 'Suggested action for solving the warning.',
    }).exactOptional(),
    code: z
      .enum(['WARNING_CODE_UNSPECIFIED', 'ADAPTATION_WARNING'])
      .meta({ description: 'The warning code.' })
      .exactOptional(),
    helpLinks: z
      .array(LinkSchema)
      .meta({
        description: 'URL(s) pointing to additional information on handling the current warning.',
      })
      .exactOptional(),
    warningMessage: LocalizedMessageSchema.meta({
      description: 'The localized warning message.',
    }).exactOptional(),
    warningTime: z.string().meta({ description: 'The time the warning occurred.' }).exactOptional(),
  })
  .meta({
    description:
      'Represents migration resource warning information that can be used with google.rpc.Status message. MigrationWarning is used to present the user with warning information in migration operations.',
  })

export type MigrationWarning = z.infer<typeof MigrationWarningSchema>

export const ReplicationCycleSchema = z
  .object({
    cycleNumber: z.int32().meta({ description: "The cycle's ordinal number." }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the replication cycle has ended.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'Provides details on the state of the cycle in case of an error.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The identifier of the ReplicationCycle.' })
      .exactOptional(),
    progress: z
      .int32()
      .meta({ description: 'The current progress in percentage of this cycle.' })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          "The current progress in percentage of this cycle. Was replaced by 'steps' field, which breaks down the cycle progression more accurately.",
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time the replication cycle has started.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'PAUSED', 'FAILED', 'SUCCEEDED'])
      .meta({ description: 'State of the ReplicationCycle.' })
      .exactOptional(),
    steps: z
      .array(CycleStepSchema)
      .meta({ description: "The cycle's steps list representing its progress." })
      .exactOptional(),
    totalPauseDuration: z
      .string()
      .meta({ description: 'The accumulated duration the replication cycle was paused.' })
      .exactOptional(),
    warnings: z
      .array(MigrationWarningSchema)
      .meta({
        description: 'Output only. Warnings that occurred during the cycle.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ReplicationCycle contains information about the current replication cycle status.',
  })

export type ReplicationCycle = z.infer<typeof ReplicationCycleSchema>

export const ShuttingDownSourceVMStepSchema = z
  .object({})
  .meta({ description: 'ShuttingDownSourceVMStep contains specific step details.' })

export type ShuttingDownSourceVMStep = z.infer<typeof ShuttingDownSourceVMStepSchema>

export const CutoverStepSchema = z
  .object({
    endTime: z.string().meta({ description: 'The time the step has ended.' }).exactOptional(),
    finalSync: ReplicationCycleSchema.meta({ description: 'Final sync step.' }).exactOptional(),
    instantiatingMigratedVm: InstantiatingMigratedVMStepSchema.meta({
      description: 'Instantiating migrated VM step.',
    }).exactOptional(),
    preparingVmDisks: PreparingVMDisksStepSchema.meta({
      description: 'Preparing VM disks step.',
    }).exactOptional(),
    previousReplicationCycle: ReplicationCycleSchema.meta({
      description: 'A replication cycle prior cutover step.',
    }).exactOptional(),
    shuttingDownSourceVm: ShuttingDownSourceVMStepSchema.meta({
      description: 'Shutting down VM step.',
    }).exactOptional(),
    startTime: z.string().meta({ description: 'The time the step has started.' }).exactOptional(),
  })
  .meta({ description: 'CutoverStep holds information about the cutover step progress.' })

export type CutoverStep = z.infer<typeof CutoverStepSchema>

export const CutoverJobSchema = z
  .object({
    computeEngineTargetDetails: ComputeEngineTargetDetailsSchema.meta({
      description: 'Output only. Details of the target VM in Compute Engine.',
      readOnly: true,
    }).exactOptional(),
    computeEngineVmDetails: TargetVMDetailsSchema.meta({
      description:
        'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
        readOnly: true,
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. The time the cutover job had finished.', readOnly: true })
      .exactOptional(),
    error: StatusSchema.meta({
      description:
        "Output only. Provides details for the errors that led to the Cutover Job's state.",
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the cutover job.', readOnly: true })
      .exactOptional(),
    progress: z
      .int32()
      .meta({
        description: 'Output only. The current progress in percentage of the cutover job.',
        readOnly: true,
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description: 'Output only. The current progress in percentage of the cutover job.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'FAILED',
        'SUCCEEDED',
        'CANCELLED',
        'CANCELLING',
        'ACTIVE',
        'ADAPTING_OS',
      ])
      .meta({ description: 'Output only. State of the cutover job.', readOnly: true })
      .exactOptional(),
    stateMessage: z
      .string()
      .meta({
        description:
          'Output only. A message providing possible extra details about the current state.',
        readOnly: true,
      })
      .exactOptional(),
    stateTime: z
      .string()
      .meta({ description: 'Output only. The time the state was last updated.', readOnly: true })
      .exactOptional(),
    steps: z
      .array(CutoverStepSchema)
      .meta({
        description: 'Output only. The cutover steps list representing its progress.',
        readOnly: true,
      })
      .exactOptional(),
    targetDetails: TargetVMDetailsSchema.meta({
      description:
        'Output only. Details of the VM to create as the target of this cutover job. Deprecated: Use compute_engine_target_details instead.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'CutoverJob message describes a cutover of a migrating VM. The CutoverJob is the operation of shutting down the VM, creating a snapshot and clonning the VM using the replicated snapshot.',
  })

export type CutoverJob = z.infer<typeof CutoverJobSchema>

export const UpgradeStatusSchema = z
  .object({
    error: StatusSchema.meta({
      description: 'Provides details on the state of the upgrade operation in case of an error.',
    }).exactOptional(),
    previousVersion: z
      .string()
      .meta({ description: 'The version from which we upgraded.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time the operation was started.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'RUNNING', 'FAILED', 'SUCCEEDED'])
      .meta({ description: 'The state of the upgradeAppliance operation.' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version to upgrade to.' }).exactOptional(),
  })
  .meta({ description: 'UpgradeStatus contains information about upgradeAppliance operation.' })

export type UpgradeStatus = z.infer<typeof UpgradeStatusSchema>

export const DatacenterConnectorSchema = z
  .object({
    applianceInfrastructureVersion: z
      .string()
      .meta({
        description:
          'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
        readOnly: true,
      })
      .exactOptional(),
    applianceSoftwareVersion: z
      .string()
      .meta({
        description:
          'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
        readOnly: true,
      })
      .exactOptional(),
    availableVersions: AvailableUpdatesSchema.meta({
      description: 'Output only. The available versions for updating this appliance.',
      readOnly: true,
    }).exactOptional(),
    bucket: z
      .string()
      .meta({
        description:
          'Output only. The communication channel between the datacenter connector and Google Cloud.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time the connector was created (as an API call, not when it was actually installed).',
        readOnly: true,
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description:
        'Output only. Provides details on the state of the Datacenter Connector in case of an error.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: "Output only. The connector's name.", readOnly: true })
      .exactOptional(),
    registrationId: z
      .string()
      .meta({
        description:
          'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'The service account to use in the connector when communicating with the cloud.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'OFFLINE', 'FAILED', 'ACTIVE'])
      .meta({
        description:
          'Output only. State of the DatacenterConnector, as determined by the health checks.',
        readOnly: true,
      })
      .exactOptional(),
    stateTime: z
      .string()
      .meta({ description: 'Output only. The time the state was last set.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last time the connector was updated with an API call.',
        readOnly: true,
      })
      .exactOptional(),
    upgradeStatus: UpgradeStatusSchema.meta({
      description: 'Output only. The status of the current / last upgradeAppliance operation.',
      readOnly: true,
    }).exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DatacenterConnector message describes a connector between the Source and Google Cloud, which is installed on a vmware datacenter (an OVA vm installed by the user) to connect the Datacenter to Google Cloud and support vm migration data transfer.',
  })

export type DatacenterConnector = z.infer<typeof DatacenterConnectorSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const VmwareVmDetailsSchema = z
  .object({
    bootOption: z
      .enum(['BOOT_OPTION_UNSPECIFIED', 'EFI', 'BIOS'])
      .meta({ description: 'Output only. The VM Boot Option.', readOnly: true })
      .exactOptional(),
    committedStorage: z
      .string()
      .meta({ description: 'The total size of the storage allocated to the VM in MB.' })
      .exactOptional(),
    committedStorageMb: z
      .string()
      .meta({ description: 'The total size of the storage allocated to the VM in MB.' })
      .exactOptional(),
    cpuCount: z.int32().meta({ description: 'The number of cpus in the VM.' }).exactOptional(),
    datacenterDescription: z
      .string()
      .meta({
        description: "The descriptive name of the vCenter's datacenter this VM is contained in.",
      })
      .exactOptional(),
    datacenterId: z
      .string()
      .meta({ description: "The id of the vCenter's datacenter this VM is contained in." })
      .exactOptional(),
    diskCount: z.int32().meta({ description: 'The number of disks the VM has.' }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The display name of the VM. Note that this is not necessarily unique.',
      })
      .exactOptional(),
    guestDescription: z
      .string()
      .meta({
        description:
          "The VM's OS. See for example https://vdc-repo.vmware.com/vmwb-repository/dcr-public/da47f910-60ac-438b-8b9b-6122f4d14524/16b7274a-bf8b-4b4c-a05e-746f2aa93c8c/doc/vim.vm.GuestOsDescriptor.GuestOsIdentifier.html for types of strings this might hold.",
      })
      .exactOptional(),
    memoryMb: z
      .int32()
      .meta({ description: 'The size of the memory of the VM in MB.' })
      .exactOptional(),
    powerState: z
      .enum(['POWER_STATE_UNSPECIFIED', 'ON', 'OFF', 'SUSPENDED'])
      .meta({ description: 'The power state of the VM at the moment list was taken.' })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'The unique identifier of the VM in vCenter.' })
      .exactOptional(),
    vmId: z
      .string()
      .meta({
        description:
          "The VM's id in the source (note that this is not the MigratingVm's id). This is the moref id of the VM.",
      })
      .exactOptional(),
  })
  .meta({ description: 'VmwareVmDetails describes a VM in vCenter.' })

export type VmwareVmDetails = z.infer<typeof VmwareVmDetailsSchema>

export const VmwareVmsDetailsSchema = z
  .object({
    details: z
      .array(VmwareVmDetailsSchema)
      .meta({ description: 'The details of the vmware VMs.' })
      .exactOptional(),
  })
  .meta({ description: 'VmwareVmsDetails describes VMs in vCenter.' })

export type VmwareVmsDetails = z.infer<typeof VmwareVmsDetailsSchema>

export const FetchInventoryResponseSchema = z
  .object({
    awsVms: AwsVmsDetailsSchema.meta({
      description: 'The description of the VMs in a Source of type AWS.',
    }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp when the source was last queried (if the result is from the cache).',
        readOnly: true,
      })
      .exactOptional(),
    vmwareVms: VmwareVmsDetailsSchema.meta({
      description: 'The description of the VMs in a Source of type Vmware.',
    }).exactOptional(),
  })
  .meta({ description: 'Response message for fetchInventory.' })

export type FetchInventoryResponse = z.infer<typeof FetchInventoryResponseSchema>

export const FinalizeMigrationRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'FinalizeMigration' request." })

export type FinalizeMigrationRequest = z.infer<typeof FinalizeMigrationRequestSchema>

export const GroupSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The create time timestamp.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User-provided description of the group.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'Display name is a user defined name for this group which can be updated.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The Group name.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The update time timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      "Describes message for 'Group' resource. The Group is a collections of several MigratingVms.",
  })

export type Group = z.infer<typeof GroupSchema>

export const ListCloneJobsResponseSchema = z
  .object({
    cloneJobs: z
      .array(CloneJobSchema)
      .meta({ description: 'Output only. The list of clone jobs response.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListCloneJobs' request." })

export type ListCloneJobsResponse = z.infer<typeof ListCloneJobsResponseSchema>

export const ListCutoverJobsResponseSchema = z
  .object({
    cutoverJobs: z
      .array(CutoverJobSchema)
      .meta({ description: 'Output only. The list of cutover jobs response.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListCutoverJobs' request." })

export type ListCutoverJobsResponse = z.infer<typeof ListCutoverJobsResponseSchema>

export const ListDatacenterConnectorsResponseSchema = z
  .object({
    datacenterConnectors: z
      .array(DatacenterConnectorSchema)
      .meta({ description: 'Output only. The list of sources response.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListDatacenterConnectors' request." })

export type ListDatacenterConnectorsResponse = z.infer<
  typeof ListDatacenterConnectorsResponseSchema
>

export const ListGroupsResponseSchema = z
  .object({
    groups: z
      .array(GroupSchema)
      .meta({ description: 'Output only. The list of groups response.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListGroups' request." })

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const ReplicationSyncSchema = z
  .object({
    lastSyncTime: z
      .string()
      .meta({
        description:
          'The most updated snapshot created time in the source that finished replication.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'ReplicationSync contain information about the last replica sync to the cloud.',
  })

export type ReplicationSync = z.infer<typeof ReplicationSyncSchema>

export const SchedulePolicySchema = z
  .object({
    idleDuration: z
      .string()
      .meta({ description: 'The idle duration between replication stages.' })
      .exactOptional(),
    skipOsAdaptation: z
      .boolean()
      .meta({
        description:
          "A flag to indicate whether to skip OS adaptation during the replication sync. OS adaptation is a process where the VM's operating system undergoes changes and adaptations to fully function on Compute Engine.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A policy for scheduling replications.' })

export type SchedulePolicy = z.infer<typeof SchedulePolicySchema>

export const MigratingVmSchema = z
  .object({
    awsSourceVmDetails: AwsSourceVmDetailsSchema.meta({
      description: 'Output only. Details of the VM from an AWS source.',
      readOnly: true,
    }).exactOptional(),
    computeEngineTargetDefaults: ComputeEngineTargetDefaultsSchema.meta({
      description: 'Details of the target VM in Compute Engine.',
    }).exactOptional(),
    computeEngineVmDefaults: TargetVMDetailsSchema.meta({
      description:
        'Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_defaults instead.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
        readOnly: true,
      })
      .exactOptional(),
    currentSyncInfo: ReplicationCycleSchema.meta({
      description: 'Output only. Details of the current running replication cycle.',
      readOnly: true,
    }).exactOptional(),
    cutoverForecast: CutoverForecastSchema.meta({
      description:
        'Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable.',
      readOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description attached to the migrating VM by the user.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The display name attached to the MigratingVm by the user.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description:
        'Output only. Provides details on the state of the Migrating VM in case of an error in replication.',
      readOnly: true,
    }).exactOptional(),
    group: z
      .string()
      .meta({
        description:
          'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'The labels of the migrating VM.' })
      .exactOptional(),
    lastReplicationCycle: ReplicationCycleSchema.meta({
      description:
        'Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles.',
      readOnly: true,
    }).exactOptional(),
    lastSync: ReplicationSyncSchema.meta({
      description:
        'Output only. The most updated snapshot created time in the source that finished replication.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The identifier of the MigratingVm.', readOnly: true })
      .exactOptional(),
    policy: SchedulePolicySchema.meta({
      description: 'The replication schedule policy.',
    }).exactOptional(),
    recentCloneJobs: z
      .array(CloneJobSchema)
      .meta({
        description:
          'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        readOnly: true,
      })
      .exactOptional(),
    recentCutoverJobs: z
      .array(CutoverJobSchema)
      .meta({
        description:
          'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        readOnly: true,
      })
      .exactOptional(),
    sourceVmId: z
      .string()
      .meta({
        description:
          "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
      })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'Output only. State of the MigratingVm.', readOnly: true })
      .exactOptional(),
    stateTime: z
      .string()
      .meta({
        description: 'Output only. The last time the migrating VM state was updated.',
        readOnly: true,
      })
      .exactOptional(),
    targetDefaults: TargetVMDetailsSchema.meta({
      description:
        'The default configuration of the target VM that will be created in Google Cloud as a result of the migration. Deprecated: Use compute_engine_target_defaults instead.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last time the migrating VM resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'MigratingVm describes the VM that will be migrated from a Source environment and its replication state.',
  })

export type MigratingVm = z.infer<typeof MigratingVmSchema>

export const ListMigratingVmsResponseSchema = z
  .object({
    migratingVms: z
      .array(MigratingVmSchema)
      .meta({ description: 'Output only. The list of Migrating VMs response.', readOnly: true })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListMigratingVms' request." })

export type ListMigratingVmsResponse = z.infer<typeof ListMigratingVmsResponseSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const ListReplicationCyclesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    replicationCycles: z
      .array(ReplicationCycleSchema)
      .meta({
        description: 'Output only. The list of replication cycles response.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListReplicationCycles' request." })

export type ListReplicationCyclesResponse = z.infer<typeof ListReplicationCyclesResponseSchema>

export const VmwareSourceDetailsSchema = z
  .object({
    password: z
      .string()
      .meta({
        description:
          'Input only. The credentials password. This is write only and can not be read in a GET operation.',
      })
      .exactOptional(),
    thumbprint: z
      .string()
      .meta({ description: 'The thumbprint representing the certificate for the vcenter.' })
      .exactOptional(),
    username: z.string().meta({ description: 'The credentials username.' }).exactOptional(),
    vcenterIp: z
      .string()
      .meta({ description: 'The ip address of the vcenter this Source represents.' })
      .exactOptional(),
  })
  .meta({
    description:
      'VmwareSourceDetails message describes a specific source details for the vmware source type.',
  })

export type VmwareSourceDetails = z.infer<typeof VmwareSourceDetailsSchema>

export const SourceSchema = z
  .object({
    aws: AwsSourceDetailsSchema.meta({ description: 'AWS type source details.' }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The create time timestamp.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User-provided description of the source.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'Output only. Provides details on the state of the Source in case of an error.',
      readOnly: true,
    }).exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'The labels of the source.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The Source name.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The update time timestamp.', readOnly: true })
      .exactOptional(),
    vmware: VmwareSourceDetailsSchema.meta({
      description: 'Vmware type source details.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Source message describes a specific vm migration Source resource. It contains the source environment information.',
  })

export type Source = z.infer<typeof SourceSchema>

export const ListSourcesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    sources: z
      .array(SourceSchema)
      .meta({ description: 'Output only. The list of sources response.', readOnly: true })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListSources' request." })

export type ListSourcesResponse = z.infer<typeof ListSourcesResponseSchema>

export const TargetProjectSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The target project's description." })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The name of the target project.', readOnly: true })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'The target project ID (number) or project name.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The last time the target project resource was updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TargetProject message represents a target Compute Engine project for a migration or a clone.',
  })

export type TargetProject = z.infer<typeof TargetProjectSchema>

export const ListTargetProjectsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    targetProjects: z
      .array(TargetProjectSchema)
      .meta({ description: 'Output only. The list of target response.', readOnly: true })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListTargetProjects' call." })

export type ListTargetProjectsResponse = z.infer<typeof ListTargetProjectsResponseSchema>

export const VmUtilizationMetricsSchema = z
  .object({
    cpuAverage: z.int32().meta({ description: 'Average CPU usage, percent.' }).exactOptional(),
    cpuAveragePercent: z
      .int32()
      .meta({ description: 'Average CPU usage, percent.' })
      .exactOptional(),
    cpuMax: z.int32().meta({ description: 'Max CPU usage, percent.' }).exactOptional(),
    cpuMaxPercent: z.int32().meta({ description: 'Max CPU usage, percent.' }).exactOptional(),
    diskIoRateAverage: z
      .string()
      .meta({ description: 'Average disk IO rate, in kilobytes per second.' })
      .exactOptional(),
    diskIoRateAverageKbps: z
      .string()
      .meta({ description: 'Average disk IO rate, in kilobytes per second.' })
      .exactOptional(),
    diskIoRateMax: z
      .string()
      .meta({ description: 'Max disk IO rate, in kilobytes per second.' })
      .exactOptional(),
    diskIoRateMaxKbps: z
      .string()
      .meta({ description: 'Max disk IO rate, in kilobytes per second.' })
      .exactOptional(),
    memoryAverage: z
      .int32()
      .meta({ description: 'Average memory usage, percent.' })
      .exactOptional(),
    memoryAveragePercent: z
      .int32()
      .meta({ description: 'Average memory usage, percent.' })
      .exactOptional(),
    memoryMax: z.int32().meta({ description: 'Max memory usage, percent.' }).exactOptional(),
    memoryMaxPercent: z.int32().meta({ description: 'Max memory usage, percent.' }).exactOptional(),
    networkThroughputAverage: z
      .string()
      .meta({
        description:
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      })
      .exactOptional(),
    networkThroughputAverageKbps: z
      .string()
      .meta({
        description:
          'Average network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      })
      .exactOptional(),
    networkThroughputMax: z
      .string()
      .meta({
        description:
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      })
      .exactOptional(),
    networkThroughputMaxKbps: z
      .string()
      .meta({
        description:
          'Max network throughput (combined transmit-rates and receive-rates), in kilobytes per second.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Utilization metrics values for a single VM.' })

export type VmUtilizationMetrics = z.infer<typeof VmUtilizationMetricsSchema>

export const VmUtilizationInfoSchema = z
  .object({
    utilization: VmUtilizationMetricsSchema.meta({
      description: 'Utilization metrics for this VM.',
    }).exactOptional(),
    vmId: z.string().meta({ description: "The VM's ID in the source." }).exactOptional(),
    vmwareVmDetails: VmwareVmDetailsSchema.meta({
      description: 'The description of the VM in a Source of type Vmware.',
    }).exactOptional(),
  })
  .meta({ description: 'Utilization information of a single VM.' })

export type VmUtilizationInfo = z.infer<typeof VmUtilizationInfoSchema>

export const UtilizationReportSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The report display name, as assigned by the user.' })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'Output only. Provides details on the state of the report in case of an error.',
      readOnly: true,
    }).exactOptional(),
    frameEndTime: z
      .string()
      .meta({
        description:
          'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The report unique name.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'SUCCEEDED', 'FAILED'])
      .meta({ description: 'Output only. Current state of the report.', readOnly: true })
      .exactOptional(),
    stateTime: z
      .string()
      .meta({ description: 'Output only. The time the state was last set.', readOnly: true })
      .exactOptional(),
    timeFrame: z
      .enum(['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR'])
      .meta({ description: 'Time frame of the report.' })
      .exactOptional(),
    vmCount: z
      .int32()
      .meta({
        description: 'Output only. Total number of VMs included in the report.',
        readOnly: true,
      })
      .exactOptional(),
    vms: z
      .array(VmUtilizationInfoSchema)
      .meta({
        description:
          'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
      })
      .exactOptional(),
    vmsCount: z
      .int32()
      .meta({
        description: 'Output only. Total number of VMs included in the report.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Utilization report details the utilization (CPU, memory, etc.) of selected source VMs.',
  })

export type UtilizationReport = z.infer<typeof UtilizationReportSchema>

export const ListUtilizationReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Output only. A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        readOnly: true,
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Output only. Locations that could not be reached.', readOnly: true })
      .exactOptional(),
    utilizationReports: z
      .array(UtilizationReportSchema)
      .meta({ description: 'Output only. The list of reports.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Response message for 'ListUtilizationReports' request." })

export type ListUtilizationReportsResponse = z.infer<typeof ListUtilizationReportsResponseSchema>

export const MigrationErrorSchema = z
  .object({
    actionItem: LocalizedMessageSchema.meta({
      description: 'Output only. Suggested action for solving the error.',
      readOnly: true,
    }).exactOptional(),
    code: z
      .enum([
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
      ])
      .meta({ description: 'Output only. The error code.', readOnly: true })
      .exactOptional(),
    errorMessage: LocalizedMessageSchema.meta({
      description: 'Output only. The localized error message.',
      readOnly: true,
    }).exactOptional(),
    errorTime: z
      .string()
      .meta({ description: 'Output only. The time the error occurred.', readOnly: true })
      .exactOptional(),
    helpLinks: z
      .array(LinkSchema)
      .meta({
        description:
          'Output only. URL(s) pointing to additional information on handling the current error.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents migration resource error information that can be used with google.rpc.Status message. MigrationError is used to present the user with error information in migration operations.',
  })

export type MigrationError = z.infer<typeof MigrationErrorSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    requestedCancellation: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PauseMigrationRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'PauseMigration' request." })

export type PauseMigrationRequest = z.infer<typeof PauseMigrationRequestSchema>

export const RemoveGroupMigrationRequestSchema = z
  .object({
    migratingVm: z.string().meta({ description: 'The MigratingVm to remove.' }).exactOptional(),
  })
  .meta({ description: "Request message for 'RemoveMigration' request." })

export type RemoveGroupMigrationRequest = z.infer<typeof RemoveGroupMigrationRequestSchema>

export const ResumeMigrationRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'ResumeMigration' request." })

export type ResumeMigrationRequest = z.infer<typeof ResumeMigrationRequestSchema>

export const StartMigrationRequestSchema = z
  .object({})
  .meta({ description: "Request message for 'StartMigrationRequest' request." })

export type StartMigrationRequest = z.infer<typeof StartMigrationRequestSchema>

export const UpgradeApplianceRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      })
      .exactOptional(),
  })
  .meta({ description: "Request message for 'UpgradeAppliance' request." })

export type UpgradeApplianceRequest = z.infer<typeof UpgradeApplianceRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ datacenterConnector: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UpgradeApplianceRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1GroupAddGroupMigrationHandler = defineHandler({
  param: z.object({ group: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AddGroupMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1GroupRemoveGroupMigrationHandler = defineHandler({
  param: z.object({ group: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemoveGroupMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmFinalizeMigrationHandler = defineHandler({
  param: z.object({ migratingVm: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FinalizeMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmPauseMigrationHandler = defineHandler({
  param: z.object({ migratingVm: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PauseMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmResumeMigrationHandler = defineHandler({
  param: z.object({ migratingVm: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ResumeMigrationRequestSchema,
  response: OperationSchema,
})

export const postV1alpha1MigratingVmStartMigrationHandler = defineHandler({
  param: z.object({ migratingVm: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartMigrationRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: TargetProjectSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: TargetProjectSchema,
  response: OperationSchema,
})

export const getV1alpha1NameLocationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListLocationsResponseSchema,
})

export const getV1alpha1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1alpha1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelCutoverJobRequestSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentCloneJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCloneJobsResponseSchema,
})

export const postV1alpha1ParentCloneJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cloneJobId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: CloneJobSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentCutoverJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCutoverJobsResponseSchema,
})

export const postV1alpha1ParentCutoverJobsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cutoverJobId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: CutoverJobSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDatacenterConnectorsResponseSchema,
})

export const postV1alpha1ParentDatacenterConnectorsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    datacenterConnectorId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: DatacenterConnectorSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListGroupsResponseSchema,
})

export const postV1alpha1ParentGroupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    groupId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: GroupSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentMigratingVmsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z
      .enum(['MIGRATING_VM_VIEW_UNSPECIFIED', 'MIGRATING_VM_VIEW_BASIC', 'MIGRATING_VM_VIEW_FULL'])
      .exactOptional(),
  }),
  response: ListMigratingVmsResponseSchema,
})

export const postV1alpha1ParentMigratingVmsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    migratingVmId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: MigratingVmSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentReplicationCyclesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListReplicationCyclesResponseSchema,
})

export const getV1alpha1ParentSourcesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSourcesResponseSchema,
})

export const postV1alpha1ParentSourcesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    sourceId: z.string().exactOptional(),
  }),
  json: SourceSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentTargetProjectsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTargetProjectsResponseSchema,
})

export const postV1alpha1ParentTargetProjectsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    targetProjectId: z.string().exactOptional(),
  }),
  json: TargetProjectSchema,
  response: OperationSchema,
})

export const getV1alpha1ParentUtilizationReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: ListUtilizationReportsResponseSchema,
})

export const postV1alpha1ParentUtilizationReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
    utilizationReportId: z.string().exactOptional(),
  }),
  json: UtilizationReportSchema,
  response: OperationSchema,
})

export const getV1alpha1SourceFetchInventoryHandler = defineHandler({
  param: z.object({ source: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    forceRefresh: z.stringbool().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: FetchInventoryResponseSchema,
})
