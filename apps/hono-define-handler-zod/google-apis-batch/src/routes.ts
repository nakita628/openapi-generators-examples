import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceleratorSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'The number of accelerators of this type.' })
      .exactOptional(),
    installGpuDrivers: z
      .boolean()
      .meta({ description: 'Deprecated: please use instances[0].install_gpu_drivers instead.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The accelerator type. For example, "nvidia-tesla-t4". See `gcloud compute accelerator-types list`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Accelerator describes Compute Engine accelerators to be attached to the VM.',
  })

export type Accelerator = z.infer<typeof AcceleratorSchema>

export const ActionConditionSchema = z
  .object({
    exitCodes: z
      .array(z.int32())
      .meta({
        description:
          'Exit codes of a task execution. If there are more than 1 exit codes, when task executes with any of the exit code in the list, the condition is met and the action will be executed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Conditions for actions to deal with task failures.' })

export type ActionCondition = z.infer<typeof ActionConditionSchema>

export const TaskExecutionSchema = z
  .object({
    exitCode: z
      .int32()
      .meta({
        description:
          'When task is completed as the status of FAILED or SUCCEEDED, exit code is for one task execution result, default is 0 as success.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This Task Execution field includes detail information for task execution procedures, based on StatusEvent types.',
  })

export type TaskExecution = z.infer<typeof TaskExecutionSchema>

export const StatusEventSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the event.' }).exactOptional(),
    eventTime: z.string().meta({ description: 'The time this event occurred.' }).exactOptional(),
    taskExecution: TaskExecutionSchema.meta({ description: 'Task Execution' }).exactOptional(),
    taskState: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'ASSIGNED',
        'RUNNING',
        'FAILED',
        'SUCCEEDED',
        'UNEXECUTED',
      ])
      .meta({ description: 'Task State' })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of the event.' }).exactOptional(),
  })
  .meta({ description: 'Status event' })

export type StatusEvent = z.infer<typeof StatusEventSchema>

export const TaskStatusSchema = z
  .object({
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'ASSIGNED',
        'RUNNING',
        'FAILED',
        'SUCCEEDED',
        'UNEXECUTED',
      ])
      .meta({ description: 'Task state' })
      .exactOptional(),
    statusEvents: z
      .array(StatusEventSchema)
      .meta({ description: 'Detailed info about why the state is reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Status of a task' })

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const AgentTaskInfoSchema = z
  .object({
    runnable: z
      .string()
      .meta({
        description:
          'The highest index of a runnable started by the agent for this task. The runnables are indexed from 1. Value 0 is undefined.',
      })
      .exactOptional(),
    taskId: z.string().meta({ description: 'ID of the Task' }).exactOptional(),
    taskStatus: TaskStatusSchema.meta({
      description:
        'The status of the Task. If we need agent specific fields we should fork the public TaskStatus into an agent specific one. Or add them below.',
    }).exactOptional(),
  })
  .meta({ description: 'Task Info' })

export type AgentTaskInfo = z.infer<typeof AgentTaskInfoSchema>

export const AgentInfoSchema = z
  .object({
    jobId: z.string().meta({ description: 'The assigned Job ID' }).exactOptional(),
    reportTime: z
      .string()
      .meta({ description: 'When the AgentInfo is generated.' })
      .exactOptional(),
    state: z
      .enum(['AGENT_STATE_UNSPECIFIED', 'AGENT_STARTING', 'AGENT_RUNNING', 'AGENT_STOPPED'])
      .meta({ description: 'Agent state.' })
      .exactOptional(),
    taskGroupId: z.string().meta({ description: 'The assigned task group ID.' }).exactOptional(),
    tasks: z.array(AgentTaskInfoSchema).meta({ description: 'Task Info.' }).exactOptional(),
  })
  .meta({ description: 'VM Agent Info.' })

export type AgentInfo = z.infer<typeof AgentInfoSchema>

export const AgentMetadataSchema = z
  .object({
    creationTime: z
      .string()
      .meta({ description: 'When the VM agent started. Use agent_startup_time instead.' })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description:
          'Full name of the entity that created this vm. For MIG, this path is: projects/{project}/regions/{region}/InstanceGroupManagers/{igm} The value is retrieved from the vm metadata key of "created-by".',
      })
      .exactOptional(),
    imageVersion: z
      .string()
      .meta({ description: 'image version for the VM that this agent is installed on.' })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'GCP instance name (go/instance-name).' })
      .exactOptional(),
    instanceId: z
      .string()
      .meta({ description: 'GCP instance ID (go/instance-id).' })
      .exactOptional(),
    instancePreemptionNoticeReceived: z
      .boolean()
      .meta({ description: 'If the GCP instance has received preemption notice.' })
      .exactOptional(),
    osRelease: z
      .record(z.string(), z.string())
      .meta({ description: 'parsed contents of /etc/os-release' })
      .exactOptional(),
    version: z.string().meta({ description: 'agent binary version running on VM' }).exactOptional(),
    zone: z.string().meta({ description: 'Agent zone.' }).exactOptional(),
  })
  .meta({ description: 'VM Agent Metadata.' })

export type AgentMetadata = z.infer<typeof AgentMetadataSchema>

export const ComputeResourceSchema = z
  .object({
    bootDiskMib: z
      .string()
      .meta({ description: 'Extra boot disk size in MiB for each task.' })
      .exactOptional(),
    cpuMilli: z.string().meta({ description: 'The milliCPU count.' }).exactOptional(),
    memoryMib: z.string().meta({ description: 'Memory in MiB.' }).exactOptional(),
  })
  .meta({ description: 'Compute resource requirements' })

export type ComputeResource = z.infer<typeof ComputeResourceSchema>

export const KMSEnvMapSchema = z.object({
  cipherText: z
    .string()
    .meta({ description: 'The value of the cipherText response from the `encrypt` method.' })
    .exactOptional(),
  keyName: z
    .string()
    .meta({ description: 'The name of the KMS key that will be used to decrypt the cipher text.' })
    .exactOptional(),
})

export type KMSEnvMap = z.infer<typeof KMSEnvMapSchema>

export const EnvironmentSchema = z
  .object({
    encryptedVariables: KMSEnvMapSchema.meta({
      description:
        'An encrypted JSON dictionary where the key/value pairs correspond to environment variable names and their values.',
    }).exactOptional(),
    secretVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of environment variable names to Secret Manager secret names. The VM will access the named secrets to set the value of each environment variable.',
      })
      .exactOptional(),
    variables: z
      .record(z.string(), z.string())
      .meta({ description: 'A map of environment variable names to values.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Environment describes a collection of environment variables to set when executing Tasks.',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

export const LifecyclePolicySchema = z
  .object({
    action: z
      .enum(['ACTION_UNSPECIFIED', 'RETRY_TASK', 'FAIL_TASK'])
      .meta({
        description:
          'Action to execute when ActionCondition is true. When RETRY_TASK is specified, we will retry failed tasks if we notice any exit code match and fail tasks if no match is found. Likewise, when FAIL_TASK is specified, we will fail tasks if we notice any exit code match and retry tasks if no match is found.',
      })
      .exactOptional(),
    actionCondition: ActionConditionSchema.meta({
      description: 'Conditions that decide why a task failure is dealt with a specific action.',
    }).exactOptional(),
  })
  .meta({
    description:
      'LifecyclePolicy describes how to deal with task failures based on different conditions.',
  })

export type LifecyclePolicy = z.infer<typeof LifecyclePolicySchema>

export const BarrierSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Barriers are identified by their index in runnable list. Names are not required, but if present should be an identifier.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Barrier runnable blocks until all tasks in a taskgroup reach it.' })

export type Barrier = z.infer<typeof BarrierSchema>

export const ContainerSchema = z
  .object({
    blockExternalNetwork: z
      .boolean()
      .meta({
        description:
          'If set to true, external network access to and from container will be blocked, containers that are with block_external_network as true can still communicate with each other, network cannot be specified in the `container.options` field.',
      })
      .exactOptional(),
    commands: z
      .array(z.string())
      .meta({
        description:
          'Overrides the `CMD` specified in the container. If there is an ENTRYPOINT (either in the container image or with the entrypoint field below) then commands are appended as arguments to the ENTRYPOINT.',
      })
      .exactOptional(),
    entrypoint: z
      .string()
      .meta({ description: 'Overrides the `ENTRYPOINT` specified in the container.' })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({ description: 'The URI to pull the container image from.' })
      .exactOptional(),
    options: z
      .string()
      .meta({
        description:
          'Arbitrary additional options to include in the "docker run" command when running this container, e.g. "--network host".',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Optional password for logging in to a docker registry. If password matches `projects/*/secrets/*/versions/*` then Batch will read the password from the Secret Manager;',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'Optional username for logging in to a docker registry. If username matches `projects/*/secrets/*/versions/*` then Batch will read the username from the Secret Manager.',
      })
      .exactOptional(),
    volumes: z
      .array(z.string())
      .meta({
        description:
          "Volumes to mount (bind mount) from the host machine files or directories into the container, formatted to match docker run's --volume option, e.g. /foo:/bar, or /foo:/bar:ro",
      })
      .exactOptional(),
  })
  .meta({ description: 'Container runnable.' })

export type Container = z.infer<typeof ContainerSchema>

export const ScriptSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          'Script file path on the host VM. To specify an interpreter, please add a `#!`(also known as [shebang line](https://en.wikipedia.org/wiki/Shebang_(Unix))) as the first line of the file.(For example, to execute the script using bash, `#!/bin/bash` should be the first line of the file. To execute the script using`Python3`, `#!/usr/bin/env python3` should be the first line of the file.) Otherwise, the file will by default be excuted by `/bin/sh`.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Shell script text. To specify an interpreter, please add a `#!\\n` at the beginning of the text.(For example, to execute the script using bash, `#!/bin/bash\\n` should be added. To execute the script using`Python3`, `#!/usr/bin/env python3\\n` should be added.) Otherwise, the script will by default be excuted by `/bin/sh`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Script runnable.' })

export type Script = z.infer<typeof ScriptSchema>

export const RunnableSchema = z
  .object({
    alwaysRun: z
      .boolean()
      .meta({
        description:
          "By default, after a Runnable fails, no further Runnable are executed. This flag indicates that this Runnable must be run even if the Task has already failed. This is useful for Runnables that copy output files off of the VM or for debugging. The always_run flag does not override the Task's overall max_run_duration. If the max_run_duration has expired then no further Runnables will execute, not even always_run Runnables.",
      })
      .exactOptional(),
    background: z
      .boolean()
      .meta({
        description:
          'This flag allows a Runnable to continue running in the background while the Task executes subsequent Runnables. This is useful to provide services to other Runnables (or to provide debugging support tools like SSH servers).',
      })
      .exactOptional(),
    barrier: BarrierSchema.meta({ description: 'Barrier runnable.' }).exactOptional(),
    container: ContainerSchema.meta({ description: 'Container runnable.' }).exactOptional(),
    environment: EnvironmentSchema.meta({
      description:
        'Environment variables for this Runnable (overrides variables set for the whole Task or TaskGroup).',
    }).exactOptional(),
    ignoreExitStatus: z
      .boolean()
      .meta({
        description:
          'Normally, a non-zero exit status causes the Task to fail. This flag allows execution of other Runnables to continue instead.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels for this Runnable.' })
      .exactOptional(),
    script: ScriptSchema.meta({ description: 'Script runnable.' }).exactOptional(),
    timeout: z.string().meta({ description: 'Timeout for this Runnable.' }).exactOptional(),
  })
  .meta({
    description:
      'Runnable describes instructions for executing a specific script or container as part of a Task.',
  })

export type Runnable = z.infer<typeof RunnableSchema>

export const GCSSchema = z
  .object({
    remotePath: z
      .string()
      .meta({
        description:
          'Remote path, either a bucket name or a subdirectory of a bucket, e.g.: bucket_name, bucket_name/subdirectory/',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Google Cloud Storage volume.' })

export type GCS = z.infer<typeof GCSSchema>

export const NFSSchema = z
  .object({
    remotePath: z
      .string()
      .meta({ description: 'Remote source path exported from the NFS, e.g., "/share".' })
      .exactOptional(),
    server: z.string().meta({ description: 'The IP address of the NFS.' }).exactOptional(),
  })
  .meta({ description: 'Represents an NFS volume.' })

export type NFS = z.infer<typeof NFSSchema>

export const VolumeSchema = z
  .object({
    deviceName: z
      .string()
      .meta({
        description:
          'Device name of an attached disk volume, which should align with a device_name specified by job.allocation_policy.instances[0].policy.disks[i].device_name or defined by the given instance template in job.allocation_policy.instances[0].instance_template.',
      })
      .exactOptional(),
    gcs: GCSSchema.meta({ description: 'A Google Cloud Storage (GCS) volume.' }).exactOptional(),
    mountOptions: z
      .array(z.string())
      .meta({
        description:
          'For Google Cloud Storage (GCS), mount options are the options supported by the gcsfuse tool (https://github.com/GoogleCloudPlatform/gcsfuse). For existing persistent disks, mount options provided by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html) except writing are supported. This is due to restrictions of multi-writer mode (https://cloud.google.com/compute/docs/disks/sharing-disks-between-vms). For other attached disks and Network File System (NFS), mount options are these supported by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html).',
      })
      .exactOptional(),
    mountPath: z
      .string()
      .meta({ description: 'The mount path for the volume, e.g. /mnt/disks/share.' })
      .exactOptional(),
    nfs: NFSSchema.meta({
      description: 'A Network File System (NFS) volume. For example, a Filestore file share.',
    }).exactOptional(),
  })
  .meta({ description: 'Volume describes a volume and parameters for it to be mounted to a VM.' })

export type Volume = z.infer<typeof VolumeSchema>

export const TaskSpecSchema = z
  .object({
    computeResource: ComputeResourceSchema.meta({
      description: 'ComputeResource requirements.',
    }).exactOptional(),
    environment: EnvironmentSchema.meta({
      description: 'Environment variables to set before running the Task.',
    }).exactOptional(),
    environments: z
      .record(z.string(), z.string())
      .meta({ description: 'Deprecated: please use environment(non-plural) instead.' })
      .exactOptional(),
    lifecyclePolicies: z
      .array(LifecyclePolicySchema)
      .meta({
        description:
          'Lifecycle management schema when any task in a task group is failed. Currently we only support one lifecycle policy. When the lifecycle policy condition is met, the action in the policy will execute. If task execution result does not meet with the defined lifecycle policy, we consider it as the default policy. Default policy means if the exit code is 0, exit task. If task ends with non-zero exit code, retry the task with max_retry_count.',
      })
      .exactOptional(),
    maxRetryCount: z
      .int32()
      .meta({
        description:
          'Maximum number of retries on failures. The default, 0, which means never retry. The valid value range is [0, 10].',
      })
      .exactOptional(),
    maxRunDuration: z
      .string()
      .meta({
        description:
          'Maximum duration the task should run. The task will be killed and marked as FAILED if over this limit.',
      })
      .exactOptional(),
    runnables: z
      .array(RunnableSchema)
      .meta({
        description:
          'The sequence of scripts or containers to run for this Task. Each Task using this TaskSpec executes its list of runnables in order. The Task succeeds if all of its runnables either exit with a zero status or any that exit with a non-zero status have the ignore_exit_status flag. Background runnables are killed automatically (if they have not already exited) a short time after all foreground runnables have completed. Even though this is likely to result in a non-zero exit status for the background runnable, these automatic kills are not treated as Task failures.',
      })
      .exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({ description: 'Volumes to mount before running Tasks using this TaskSpec.' })
      .exactOptional(),
  })
  .meta({ description: 'Spec of a task' })

export type TaskSpec = z.infer<typeof TaskSpecSchema>

export const AgentTaskSchema = z
  .object({
    intendedState: z
      .enum(['INTENDED_STATE_UNSPECIFIED', 'ASSIGNED', 'CANCELLED', 'DELETED'])
      .meta({ description: 'The intended state of the task.' })
      .exactOptional(),
    reachedBarrier: z
      .string()
      .meta({ description: "The highest barrier reached by all tasks in the task's TaskGroup." })
      .exactOptional(),
    spec: TaskSpecSchema.meta({ description: 'Task Spec.' }).exactOptional(),
    status: TaskStatusSchema.meta({ description: 'Task status.' }).exactOptional(),
    task: z.string().meta({ description: 'Task name.' }).exactOptional(),
    taskSource: z
      .enum(['TASK_SOURCE_UNSPECIFIED', 'BATCH_INTERNAL', 'USER'])
      .meta({ description: 'TaskSource represents the source of the task.' })
      .exactOptional(),
  })
  .meta({
    description:
      'TODO(b/182501497) The message needs to be redefined when the Agent API server updates data in storage per the backend design.',
  })

export type AgentTask = z.infer<typeof AgentTaskSchema>

export const AgentTimingInfoSchema = z
  .object({
    agentStartupTime: z.string().meta({ description: 'Agent startup time' }).exactOptional(),
    bootTime: z.string().meta({ description: 'Boot timestamp of the VM OS' }).exactOptional(),
    scriptStartupTime: z
      .string()
      .meta({ description: 'Startup time of the Batch VM script.' })
      .exactOptional(),
  })
  .meta({ description: 'VM timing information' })

export type AgentTimingInfo = z.infer<typeof AgentTimingInfoSchema>

export const DiskSchema = z
  .object({
    diskInterface: z
      .string()
      .meta({
        description:
          'Local SSDs are available through both "SCSI" and "NVMe" interfaces. If not indicated, "NVMe" will be the default one for local ssds. We only support "SCSI" for persistent disks now.',
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Name of a public or custom image used as the data source. For example, the following are all valid URLs: * Specify the image by its family name: projects/{project}/global/images/family/{image_family} * Specify the image version: projects/{project}/global/images/{image_version} You can also use Batch customized image in short names. The following image values are supported for a boot disk: * "batch-debian": use Batch Debian images. * "batch-centos": use Batch CentOS images. * "batch-cos": use Batch Container-Optimized images.',
      })
      .exactOptional(),
    sizeGb: z
      .string()
      .meta({
        description:
          "Disk size in GB. For persistent disk, this field is ignored if `data_source` is `image` or `snapshot`. For local SSD, size_gb should be a multiple of 375GB, otherwise, the final size will be the next greater multiple of 375 GB. For boot disk, Batch will calculate the boot disk size based on source image and task requirements if you do not speicify the size. If both this field and the boot_disk_mib field in task spec's compute_resource are defined, Batch will only honor this field.",
      })
      .exactOptional(),
    snapshot: z
      .string()
      .meta({
        description:
          'Name of a snapshot used as the data source. Snapshot is not supported as boot disk now.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Disk type as shown in `gcloud compute disk-types list`. For example, local SSD uses type "local-ssd". Persistent disks and boot disks use "pd-balanced", "pd-extreme", "pd-ssd" or "pd-standard".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A new persistent disk or a local ssd. A VM can only have one local SSD setting but multiple local SSD partitions. See https://cloud.google.com/compute/docs/disks#pdspecs and https://cloud.google.com/compute/docs/disks#localssds.',
  })

export type Disk = z.infer<typeof DiskSchema>

export const AttachedDiskSchema = z
  .object({
    deviceName: z
      .string()
      .meta({
        description:
          'Device name that the guest operating system will see. It is used by Runnable.volumes field to mount disks. So please specify the device_name if you want Batch to help mount the disk, and it should match the device_name field in volumes.',
      })
      .exactOptional(),
    existingDisk: z.string().meta({ description: 'Name of an existing PD.' }).exactOptional(),
    newDisk: DiskSchema.exactOptional(),
  })
  .meta({
    description:
      'A new or an existing persistent disk (PD) or a local ssd attached to a VM instance.',
  })

export type AttachedDisk = z.infer<typeof AttachedDiskSchema>

export const InstancePolicySchema = z
  .object({
    accelerators: z
      .array(AcceleratorSchema)
      .meta({ description: 'The accelerators attached to each VM instance.' })
      .exactOptional(),
    bootDisk: DiskSchema.meta({
      description:
        'Boot disk to be created and attached to each VM by this InstancePolicy. Boot disk will be deleted when the VM is deleted. Batch API now only supports booting from image.',
    }).exactOptional(),
    disks: z
      .array(AttachedDiskSchema)
      .meta({
        description:
          'Non-boot disks to be attached for each VM created by this InstancePolicy. New disks will be deleted when the VM is deleted.',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({ description: 'The Compute Engine machine type.' })
      .exactOptional(),
    minCpuPlatform: z
      .string()
      .meta({
        description:
          'The minimum CPU platform. See https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform. Not yet implemented.',
      })
      .exactOptional(),
    provisioningModel: z
      .enum(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE'])
      .meta({ description: 'The provisioning model.' })
      .exactOptional(),
  })
  .meta({
    description:
      'InstancePolicy describes an instance type and resources attached to each VM created by this InstancePolicy.',
  })

export type InstancePolicy = z.infer<typeof InstancePolicySchema>

export const InstancePolicyOrTemplateSchema = z
  .object({
    installGpuDrivers: z
      .boolean()
      .meta({
        description:
          'Set this field true if users want Batch to help fetch drivers from a third party location and install them for GPUs specified in policy.accelerators or instance_template on their behalf. Default is false.',
      })
      .exactOptional(),
    instanceTemplate: z
      .string()
      .meta({
        description:
          "Name of an instance template used to create VMs. Named the field as 'instance_template' instead of 'template' to avoid c++ keyword conflict.",
      })
      .exactOptional(),
    policy: InstancePolicySchema.meta({ description: 'InstancePolicy.' }).exactOptional(),
  })
  .meta({ description: 'Either an InstancePolicy or an instance template.' })

export type InstancePolicyOrTemplate = z.infer<typeof InstancePolicyOrTemplateSchema>

export const LocationPolicySchema = z.object({
  allowedLocations: z
    .array(z.string())
    .meta({
      description:
        'A list of allowed location names represented by internal URLs. Each location can be a region or a zone. Only one region or multiple zones in one region is supported now. For example, ["regions/us-central1"] allow VMs in any zones in region us-central1. ["zones/us-central1-a", "zones/us-central1-c"] only allow VMs in zones us-central1-a and us-central1-c. All locations end up in different regions would cause errors. For example, ["regions/us-central1", "zones/us-central1-a", "zones/us-central1-b", "zones/us-west1-a"] contains 2 regions "us-central1" and "us-west1". An error is expected in this case.',
    })
    .exactOptional(),
})

export type LocationPolicy = z.infer<typeof LocationPolicySchema>

export const NetworkInterfaceSchema = z
  .object({
    network: z
      .string()
      .meta({
        description:
          'The URL of an existing network resource. You can specify the network as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} * projects/{project}/global/networks/{network} * global/networks/{network}',
      })
      .exactOptional(),
    noExternalIpAddress: z
      .boolean()
      .meta({
        description:
          'Default is false (with an external IP address). Required if no external public IP address is attached to the VM. If no external public IP address, additional configuration is required to allow the VM to access Google Services. See https://cloud.google.com/vpc/docs/configure-private-google-access and https://cloud.google.com/nat/docs/gce-example#create-nat for more information.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'The URL of an existing subnetwork resource in the network. You can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetwork} * projects/{project}/regions/{region}/subnetworks/{subnetwork} * regions/{region}/subnetworks/{subnetwork}',
      })
      .exactOptional(),
  })
  .meta({ description: 'A network interface.' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkPolicySchema = z
  .object({
    networkInterfaces: z
      .array(NetworkInterfaceSchema)
      .meta({ description: 'Network configurations.' })
      .exactOptional(),
  })
  .meta({ description: 'NetworkPolicy describes VM instance network configurations.' })

export type NetworkPolicy = z.infer<typeof NetworkPolicySchema>

export const PlacementPolicySchema = z
  .object({
    collocation: z
      .string()
      .meta({
        description:
          'UNSPECIFIED vs. COLLOCATED (default UNSPECIFIED). Use COLLOCATED when you want VMs to be located close to each other for low network latency between the VMs. No placement policy will be generated when collocation is UNSPECIFIED.',
      })
      .exactOptional(),
    maxDistance: z
      .string()
      .meta({
        description:
          'When specified, causes the job to fail if more than max_distance logical switches are required between VMs. Batch uses the most compact possible placement of VMs even when max_distance is not specified. An explicit max_distance makes that level of compactness a strict requirement. Not yet implemented',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PlacementPolicy describes a group placement policy for the VMs controlled by this AllocationPolicy.',
  })

export type PlacementPolicy = z.infer<typeof PlacementPolicySchema>

export const ServiceAccountSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used. If instance template is being used, the service account has to be specified in the instance template and it has to match the email field here.',
      })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Carries information about a Google Cloud service account.' })

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const AllocationPolicySchema = z
  .object({
    instances: z
      .array(InstancePolicyOrTemplateSchema)
      .meta({
        description:
          'Describe instances that can be created by this AllocationPolicy. Only instances[0] is supported now.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels applied to all VM instances and other resources created by AllocationPolicy. Labels could be user provided or system generated. You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
      })
      .exactOptional(),
    location: LocationPolicySchema.meta({
      description: 'Location where compute resources should be allocated for the Job.',
    }).exactOptional(),
    network: NetworkPolicySchema.meta({ description: 'The network policy.' }).exactOptional(),
    placement: PlacementPolicySchema.meta({ description: 'The placement policy.' }).exactOptional(),
    serviceAccount: ServiceAccountSchema.meta({
      description: 'Service account that VMs will run as.',
    }).exactOptional(),
  })
  .meta({
    description:
      "A Job's resource allocation policy describes when, where, and how compute resources should be allocated for the Job.",
  })

export type AllocationPolicy = z.infer<typeof AllocationPolicySchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const InstanceStatusSchema = z
  .object({
    bootDisk: DiskSchema.meta({ description: 'The VM boot disk.' }).exactOptional(),
    machineType: z
      .string()
      .meta({ description: 'The Compute Engine machine type.' })
      .exactOptional(),
    provisioningModel: z
      .enum(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE'])
      .meta({ description: 'The VM instance provisioning model.' })
      .exactOptional(),
    taskPack: z
      .string()
      .meta({ description: 'The max number of tasks can be assigned to this instance type.' })
      .exactOptional(),
  })
  .meta({ description: 'VM instance status.' })

export type InstanceStatus = z.infer<typeof InstanceStatusSchema>

export const LogsPolicySchema = z
  .object({
    destination: z
      .enum(['DESTINATION_UNSPECIFIED', 'CLOUD_LOGGING', 'PATH'])
      .meta({ description: 'Where logs should be saved.' })
      .exactOptional(),
    logsPath: z
      .string()
      .meta({
        description:
          'The path to which logs are saved when the destination = PATH. This can be a local file path on the VM, or under the mount point of a Persistent Disk or Filestore, or a Cloud Storage path.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "LogsPolicy describes how outputs from a Job's Tasks (stdout/stderr) will be preserved.",
  })

export type LogsPolicy = z.infer<typeof LogsPolicySchema>

export const MessageSchema = z
  .object({
    newJobState: z
      .enum([
        'STATE_UNSPECIFIED',
        'QUEUED',
        'SCHEDULED',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'DELETION_IN_PROGRESS',
      ])
      .meta({ description: 'The new job state.' })
      .exactOptional(),
    newTaskState: z
      .enum([
        'STATE_UNSPECIFIED',
        'PENDING',
        'ASSIGNED',
        'RUNNING',
        'FAILED',
        'SUCCEEDED',
        'UNEXECUTED',
      ])
      .meta({ description: 'The new task state.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'JOB_STATE_CHANGED', 'TASK_STATE_CHANGED'])
      .meta({ description: 'The message type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message details. Describe the attribute that a message should have. Without specified message attributes, no message will be sent by default.',
  })

export type Message = z.infer<typeof MessageSchema>

export const JobNotificationSchema = z
  .object({
    message: MessageSchema.meta({
      description:
        'The attribute requirements of messages to be sent to this Pub/Sub topic. Without this field, no message will be sent.',
    }).exactOptional(),
    pubsubTopic: z
      .string()
      .meta({
        description:
          'The Pub/Sub topic where notifications like the job state changes will be published. This topic exist in the same project as the job and billings will be charged to this project. If not specified, no Pub/Sub messages will be sent. Topic format: `projects/{project}/topics/{topic}`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Notification configurations.' })

export type JobNotification = z.infer<typeof JobNotificationSchema>

export const TaskGroupStatusSchema = z
  .object({
    counts: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Count of task in each state in the TaskGroup. The map key is task state name.',
      })
      .exactOptional(),
    instances: z
      .array(InstanceStatusSchema)
      .meta({ description: 'Status of instances allocated for the TaskGroup.' })
      .exactOptional(),
  })
  .meta({ description: 'Aggregated task status for a TaskGroup.' })

export type TaskGroupStatus = z.infer<typeof TaskGroupStatusSchema>

export const JobStatusSchema = z
  .object({
    runDuration: z
      .string()
      .meta({ description: 'The duration of time that the Job spent in status RUNNING.' })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'QUEUED',
        'SCHEDULED',
        'RUNNING',
        'SUCCEEDED',
        'FAILED',
        'DELETION_IN_PROGRESS',
      ])
      .meta({ description: 'Job state' })
      .exactOptional(),
    statusEvents: z
      .array(StatusEventSchema)
      .meta({ description: 'Job status events' })
      .exactOptional(),
    taskGroups: z
      .record(z.string(), TaskGroupStatusSchema)
      .meta({
        description:
          'Aggregated task status for each TaskGroup in the Job. The map key is TaskGroup ID.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Job status.' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const TaskGroupSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. TaskGroup name. The system generates this field based on parent Job name. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01".',
        readOnly: true,
      })
      .exactOptional(),
    parallelism: z
      .string()
      .meta({
        description:
          'Max number of tasks that can run in parallel. Default to min(task_count, 1000). Field parallelism must be 1 if the scheduling_policy is IN_ORDER.',
      })
      .exactOptional(),
    permissiveSsh: z
      .boolean()
      .meta({
        description:
          'When true, Batch will configure SSH to allow passwordless login between VMs running the Batch tasks in the same TaskGroup.',
      })
      .exactOptional(),
    requireHostsFile: z
      .boolean()
      .meta({
        description:
          'When true, Batch will populate a file with a list of all VMs assigned to the TaskGroup and set the BATCH_HOSTS_FILE environment variable to the path of that file. Defaults to false.',
      })
      .exactOptional(),
    taskCount: z
      .string()
      .meta({ description: 'Number of Tasks in the TaskGroup. Default is 1.' })
      .exactOptional(),
    taskCountPerNode: z
      .string()
      .meta({
        description:
          'Max number of tasks that can be run on a VM at the same time. If not specified, the system will decide a value based on available compute resources on a VM and task requirements.',
      })
      .exactOptional(),
    taskEnvironments: z
      .array(EnvironmentSchema)
      .meta({
        description:
          "An array of environment variable mappings, which are passed to Tasks with matching indices. If task_environments is used then task_count should not be specified in the request (and will be ignored). Task count will be the length of task_environments. Tasks get a BATCH_TASK_INDEX and BATCH_TASK_COUNT environment variable, in addition to any environment variables set in task_environments, specifying the number of Tasks in the Task's parent TaskGroup, and the specific Task's index in the TaskGroup (0 through BATCH_TASK_COUNT - 1). task_environments supports up to 200 entries.",
      })
      .exactOptional(),
    taskSpec: TaskSpecSchema.meta({
      description: 'Required. Tasks in the group share the same task spec.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A TaskGroup contains one or multiple Tasks that share the same Runnable but with different runtime parameters.',
  })

export type TaskGroup = z.infer<typeof TaskGroupSchema>

export const JobSchema = z
  .object({
    allocationPolicy: AllocationPolicySchema.meta({
      description: 'Compute resource allocation for all TaskGroups in the Job.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. When the Job was created.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels for the Job. Labels could be user provided or system generated. For example, "labels": { "department": "finance", "environment": "test" } You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
      })
      .exactOptional(),
    logsPolicy: LogsPolicySchema.meta({
      description: 'Log preservation policy for the Job.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".',
        readOnly: true,
      })
      .exactOptional(),
    notifications: z
      .array(JobNotificationSchema)
      .meta({ description: 'Notification configurations.' })
      .exactOptional(),
    priority: z
      .string()
      .meta({
        description:
          'Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.',
      })
      .exactOptional(),
    status: JobStatusSchema.meta({
      description: 'Output only. Job status. It is read only for users.',
      readOnly: true,
    }).exactOptional(),
    taskGroups: z
      .array(TaskGroupSchema)
      .meta({
        description: 'Required. TaskGroups in the Job. Only one TaskGroup is supported now.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description: 'Output only. A system generated unique ID (in UUID4 format) for the Job.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last time the Job was updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The Cloud Batch Job description.' })

export type Job = z.infer<typeof JobSchema>

export const ListJobsResponseSchema = z
  .object({
    jobs: z.array(JobSchema).meta({ description: 'Jobs.' }).exactOptional(),
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'ListJob Response.' })

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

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

export const TaskSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Task name. The name is generated from the parent TaskGroup name and \'id\' field. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01/tasks/task01".',
      })
      .exactOptional(),
    status: TaskStatusSchema.meta({ description: 'Task Status.' }).exactOptional(),
  })
  .meta({ description: 'A Cloud Batch task.' })

export type Task = z.infer<typeof TaskSchema>

export const ListTasksResponseSchema = z
  .object({
    nextPageToken: z.string().meta({ description: 'Next page token.' }).exactOptional(),
    tasks: z.array(TaskSchema).meta({ description: 'Tasks.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'ListTasks Response.' })

export type ListTasksResponse = z.infer<typeof ListTasksResponseSchema>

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

export const ReportAgentStateRequestSchema = z
  .object({
    agentInfo: AgentInfoSchema.meta({ description: 'Agent info.' }).exactOptional(),
    agentTimingInfo: AgentTimingInfoSchema.meta({
      description: 'Agent timing info.',
    }).exactOptional(),
    metadata: AgentMetadataSchema.meta({ description: 'Agent metadata.' }).exactOptional(),
  })
  .meta({
    description:
      "Request to report agent's state. The Request itself implies the agent is healthy.",
  })

export type ReportAgentStateRequest = z.infer<typeof ReportAgentStateRequestSchema>

export const ReportAgentStateResponseSchema = z
  .object({
    defaultReportInterval: z
      .string()
      .meta({ description: 'Default report interval override' })
      .exactOptional(),
    minReportInterval: z
      .string()
      .meta({ description: 'Minimum report interval override' })
      .exactOptional(),
    tasks: z
      .array(AgentTaskSchema)
      .meta({ description: 'Tasks assigned to the agent' })
      .exactOptional(),
  })
  .meta({ description: 'Response to ReportAgentStateRequest.' })

export type ReportAgentStateResponse = z.infer<typeof ReportAgentStateResponseSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1NameHandler = defineHandler({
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
    reason: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentJobsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListJobsResponseSchema,
})

export const postV1ParentJobsHandler = defineHandler({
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
    jobId: z.string().exactOptional(),
    requestId: z.string().exactOptional(),
  }),
  json: JobSchema,
  response: JobSchema,
})

export const postV1ParentStateReportHandler = defineHandler({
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
  }),
  json: ReportAgentStateRequestSchema,
  response: ReportAgentStateResponseSchema,
})

export const getV1ParentTasksHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTasksResponseSchema,
})
