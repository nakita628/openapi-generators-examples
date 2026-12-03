import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceleratorSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of accelerators of this type.' }),
  ),
  installGpuDrivers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated: please use instances[0].install_gpu_drivers instead.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The accelerator type. For example, "nvidia-tesla-t4". See `gcloud compute accelerator-types list`.',
    }),
  ),
}).annotate({
  description: 'Accelerator describes Compute Engine accelerators to be attached to the VM.',
})

export type Accelerator = Schema.Schema.Type<typeof AcceleratorSchema>

export const ActionConditionSchema = Schema.Struct({
  exitCodes: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'Exit codes of a task execution. If there are more than 1 exit codes, when task executes with any of the exit code in the list, the condition is met and the action will be executed.',
    }),
  ),
}).annotate({ description: 'Conditions for actions to deal with task failures.' })

export type ActionCondition = Schema.Schema.Type<typeof ActionConditionSchema>

export const TaskExecutionSchema = Schema.Struct({
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'When task is completed as the status of FAILED or SUCCEEDED, exit code is for one task execution result, default is 0 as success.',
    }),
  ),
}).annotate({
  description:
    'This Task Execution field includes detail information for task execution procedures, based on StatusEvent types.',
})

export type TaskExecution = Schema.Schema.Type<typeof TaskExecutionSchema>

export const StatusEventSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the event.' }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time this event occurred.' }),
  ),
  taskExecution: Schema.optionalKey(
    TaskExecutionSchema.annotate({ description: 'Task Execution' }),
  ),
  taskState: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'ASSIGNED',
      'RUNNING',
      'FAILED',
      'SUCCEEDED',
      'UNEXECUTED',
    ]).annotate({ description: 'Task State' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the event.' })),
}).annotate({ description: 'Status event' })

export type StatusEvent = Schema.Schema.Type<typeof StatusEventSchema>

export const TaskStatusSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'ASSIGNED',
      'RUNNING',
      'FAILED',
      'SUCCEEDED',
      'UNEXECUTED',
    ]).annotate({ description: 'Task state' }),
  ),
  statusEvents: Schema.optionalKey(
    Schema.Array(StatusEventSchema).annotate({
      description: 'Detailed info about why the state is reached.',
    }),
  ),
}).annotate({ description: 'Status of a task' })

export type TaskStatus = Schema.Schema.Type<typeof TaskStatusSchema>

export const AgentTaskInfoSchema = Schema.Struct({
  runnable: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The highest index of a runnable started by the agent for this task. The runnables are indexed from 1. Value 0 is undefined.',
    }),
  ),
  taskId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the Task' })),
  taskStatus: Schema.optionalKey(
    TaskStatusSchema.annotate({
      description:
        'The status of the Task. If we need agent specific fields we should fork the public TaskStatus into an agent specific one. Or add them below.',
    }),
  ),
}).annotate({ description: 'Task Info' })

export type AgentTaskInfo = Schema.Schema.Type<typeof AgentTaskInfoSchema>

export const AgentInfoSchema = Schema.Struct({
  jobId: Schema.optionalKey(Schema.String.annotate({ description: 'The assigned Job ID' })),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the AgentInfo is generated.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'AGENT_STATE_UNSPECIFIED',
      'AGENT_STARTING',
      'AGENT_RUNNING',
      'AGENT_STOPPED',
    ]).annotate({ description: 'Agent state.' }),
  ),
  taskGroupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The assigned task group ID.' }),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(AgentTaskInfoSchema).annotate({ description: 'Task Info.' }),
  ),
}).annotate({ description: 'VM Agent Info.' })

export type AgentInfo = Schema.Schema.Type<typeof AgentInfoSchema>

export const AgentMetadataSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the VM agent started. Use agent_startup_time instead.',
    }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full name of the entity that created this vm. For MIG, this path is: projects/{project}/regions/{region}/InstanceGroupManagers/{igm} The value is retrieved from the vm metadata key of "created-by".',
    }),
  ),
  imageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'image version for the VM that this agent is installed on.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'GCP instance name (go/instance-name).' }),
  ),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'GCP instance ID (go/instance-id).' }),
  ),
  instancePreemptionNoticeReceived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the GCP instance has received preemption notice.' }),
  ),
  osRelease: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'parsed contents of /etc/os-release',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'agent binary version running on VM' }),
  ),
  zone: Schema.optionalKey(Schema.String.annotate({ description: 'Agent zone.' })),
}).annotate({ description: 'VM Agent Metadata.' })

export type AgentMetadata = Schema.Schema.Type<typeof AgentMetadataSchema>

export const ComputeResourceSchema = Schema.Struct({
  bootDiskMib: Schema.optionalKey(
    Schema.String.annotate({ description: 'Extra boot disk size in MiB for each task.' }),
  ),
  cpuMilli: Schema.optionalKey(Schema.String.annotate({ description: 'The milliCPU count.' })),
  memoryMib: Schema.optionalKey(Schema.String.annotate({ description: 'Memory in MiB.' })),
}).annotate({ description: 'Compute resource requirements' })

export type ComputeResource = Schema.Schema.Type<typeof ComputeResourceSchema>

export const KMSEnvMapSchema = Schema.Struct({
  cipherText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the cipherText response from the `encrypt` method.',
    }),
  ),
  keyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the KMS key that will be used to decrypt the cipher text.',
    }),
  ),
})

export type KMSEnvMap = Schema.Schema.Type<typeof KMSEnvMapSchema>

export const EnvironmentSchema = Schema.Struct({
  encryptedVariables: Schema.optionalKey(
    KMSEnvMapSchema.annotate({
      description:
        'An encrypted JSON dictionary where the key/value pairs correspond to environment variable names and their values.',
    }),
  ),
  secretVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map of environment variable names to Secret Manager secret names. The VM will access the named secrets to set the value of each environment variable.',
    }),
  ),
  variables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A map of environment variable names to values.',
    }),
  ),
}).annotate({
  description:
    'An Environment describes a collection of environment variables to set when executing Tasks.',
})

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const LifecyclePolicySchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['ACTION_UNSPECIFIED', 'RETRY_TASK', 'FAIL_TASK']).annotate({
      description:
        'Action to execute when ActionCondition is true. When RETRY_TASK is specified, we will retry failed tasks if we notice any exit code match and fail tasks if no match is found. Likewise, when FAIL_TASK is specified, we will fail tasks if we notice any exit code match and retry tasks if no match is found.',
    }),
  ),
  actionCondition: Schema.optionalKey(
    ActionConditionSchema.annotate({
      description: 'Conditions that decide why a task failure is dealt with a specific action.',
    }),
  ),
}).annotate({
  description:
    'LifecyclePolicy describes how to deal with task failures based on different conditions.',
})

export type LifecyclePolicy = Schema.Schema.Type<typeof LifecyclePolicySchema>

export const BarrierSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Barriers are identified by their index in runnable list. Names are not required, but if present should be an identifier.',
    }),
  ),
}).annotate({ description: 'Barrier runnable blocks until all tasks in a taskgroup reach it.' })

export type Barrier = Schema.Schema.Type<typeof BarrierSchema>

export const ContainerSchema = Schema.Struct({
  blockExternalNetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, external network access to and from container will be blocked, containers that are with block_external_network as true can still communicate with each other, network cannot be specified in the `container.options` field.',
    }),
  ),
  commands: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Overrides the `CMD` specified in the container. If there is an ENTRYPOINT (either in the container image or with the entrypoint field below) then commands are appended as arguments to the ENTRYPOINT.',
    }),
  ),
  entrypoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Overrides the `ENTRYPOINT` specified in the container.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI to pull the container image from.' }),
  ),
  options: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Arbitrary additional options to include in the "docker run" command when running this container, e.g. "--network host".',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional password for logging in to a docker registry. If password matches `projects/*/secrets/*/versions/*` then Batch will read the password from the Secret Manager;',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional username for logging in to a docker registry. If username matches `projects/*/secrets/*/versions/*` then Batch will read the username from the Secret Manager.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Volumes to mount (bind mount) from the host machine files or directories into the container, formatted to match docker run's --volume option, e.g. /foo:/bar, or /foo:/bar:ro",
    }),
  ),
}).annotate({ description: 'Container runnable.' })

export type Container = Schema.Schema.Type<typeof ContainerSchema>

export const ScriptSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Script file path on the host VM. To specify an interpreter, please add a `#!`(also known as [shebang line](https://en.wikipedia.org/wiki/Shebang_(Unix))) as the first line of the file.(For example, to execute the script using bash, `#!/bin/bash` should be the first line of the file. To execute the script using`Python3`, `#!/usr/bin/env python3` should be the first line of the file.) Otherwise, the file will by default be excuted by `/bin/sh`.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Shell script text. To specify an interpreter, please add a `#!\\n` at the beginning of the text.(For example, to execute the script using bash, `#!/bin/bash\\n` should be added. To execute the script using`Python3`, `#!/usr/bin/env python3\\n` should be added.) Otherwise, the script will by default be excuted by `/bin/sh`.',
    }),
  ),
}).annotate({ description: 'Script runnable.' })

export type Script = Schema.Schema.Type<typeof ScriptSchema>

export const RunnableSchema = Schema.Struct({
  alwaysRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "By default, after a Runnable fails, no further Runnable are executed. This flag indicates that this Runnable must be run even if the Task has already failed. This is useful for Runnables that copy output files off of the VM or for debugging. The always_run flag does not override the Task's overall max_run_duration. If the max_run_duration has expired then no further Runnables will execute, not even always_run Runnables.",
    }),
  ),
  background: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This flag allows a Runnable to continue running in the background while the Task executes subsequent Runnables. This is useful to provide services to other Runnables (or to provide debugging support tools like SSH servers).',
    }),
  ),
  barrier: Schema.optionalKey(BarrierSchema.annotate({ description: 'Barrier runnable.' })),
  container: Schema.optionalKey(ContainerSchema.annotate({ description: 'Container runnable.' })),
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({
      description:
        'Environment variables for this Runnable (overrides variables set for the whole Task or TaskGroup).',
    }),
  ),
  ignoreExitStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Normally, a non-zero exit status causes the Task to fail. This flag allows execution of other Runnables to continue instead.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels for this Runnable.',
    }),
  ),
  script: Schema.optionalKey(ScriptSchema.annotate({ description: 'Script runnable.' })),
  timeout: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timeout for this Runnable.' }),
  ),
}).annotate({
  description:
    'Runnable describes instructions for executing a specific script or container as part of a Task.',
})

export type Runnable = Schema.Schema.Type<typeof RunnableSchema>

export const GCSSchema = Schema.Struct({
  remotePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Remote path, either a bucket name or a subdirectory of a bucket, e.g.: bucket_name, bucket_name/subdirectory/',
    }),
  ),
}).annotate({ description: 'Represents a Google Cloud Storage volume.' })

export type GCS = Schema.Schema.Type<typeof GCSSchema>

export const NFSSchema = Schema.Struct({
  remotePath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Remote source path exported from the NFS, e.g., "/share".',
    }),
  ),
  server: Schema.optionalKey(Schema.String.annotate({ description: 'The IP address of the NFS.' })),
}).annotate({ description: 'Represents an NFS volume.' })

export type NFS = Schema.Schema.Type<typeof NFSSchema>

export const VolumeSchema = Schema.Struct({
  deviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Device name of an attached disk volume, which should align with a device_name specified by job.allocation_policy.instances[0].policy.disks[i].device_name or defined by the given instance template in job.allocation_policy.instances[0].instance_template.',
    }),
  ),
  gcs: Schema.optionalKey(
    GCSSchema.annotate({ description: 'A Google Cloud Storage (GCS) volume.' }),
  ),
  mountOptions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For Google Cloud Storage (GCS), mount options are the options supported by the gcsfuse tool (https://github.com/GoogleCloudPlatform/gcsfuse). For existing persistent disks, mount options provided by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html) except writing are supported. This is due to restrictions of multi-writer mode (https://cloud.google.com/compute/docs/disks/sharing-disks-between-vms). For other attached disks and Network File System (NFS), mount options are these supported by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html).',
    }),
  ),
  mountPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mount path for the volume, e.g. /mnt/disks/share.',
    }),
  ),
  nfs: Schema.optionalKey(
    NFSSchema.annotate({
      description: 'A Network File System (NFS) volume. For example, a Filestore file share.',
    }),
  ),
}).annotate({
  description: 'Volume describes a volume and parameters for it to be mounted to a VM.',
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const TaskSpecSchema = Schema.Struct({
  computeResource: Schema.optionalKey(
    ComputeResourceSchema.annotate({ description: 'ComputeResource requirements.' }),
  ),
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({
      description: 'Environment variables to set before running the Task.',
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Deprecated: please use environment(non-plural) instead.',
    }),
  ),
  lifecyclePolicies: Schema.optionalKey(
    Schema.Array(LifecyclePolicySchema).annotate({
      description:
        'Lifecycle management schema when any task in a task group is failed. Currently we only support one lifecycle policy. When the lifecycle policy condition is met, the action in the policy will execute. If task execution result does not meet with the defined lifecycle policy, we consider it as the default policy. Default policy means if the exit code is 0, exit task. If task ends with non-zero exit code, retry the task with max_retry_count.',
    }),
  ),
  maxRetryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of retries on failures. The default, 0, which means never retry. The valid value range is [0, 10].',
    }),
  ),
  maxRunDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum duration the task should run. The task will be killed and marked as FAILED if over this limit.',
    }),
  ),
  runnables: Schema.optionalKey(
    Schema.Array(RunnableSchema).annotate({
      description:
        'The sequence of scripts or containers to run for this Task. Each Task using this TaskSpec executes its list of runnables in order. The Task succeeds if all of its runnables either exit with a zero status or any that exit with a non-zero status have the ignore_exit_status flag. Background runnables are killed automatically (if they have not already exited) a short time after all foreground runnables have completed. Even though this is likely to result in a non-zero exit status for the background runnable, these automatic kills are not treated as Task failures.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({
      description: 'Volumes to mount before running Tasks using this TaskSpec.',
    }),
  ),
}).annotate({ description: 'Spec of a task' })

export type TaskSpec = Schema.Schema.Type<typeof TaskSpecSchema>

export const AgentTaskSchema = Schema.Struct({
  intendedState: Schema.optionalKey(
    Schema.Literals(['INTENDED_STATE_UNSPECIFIED', 'ASSIGNED', 'CANCELLED', 'DELETED']).annotate({
      description: 'The intended state of the task.',
    }),
  ),
  reachedBarrier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The highest barrier reached by all tasks in the task's TaskGroup.",
    }),
  ),
  spec: Schema.optionalKey(TaskSpecSchema.annotate({ description: 'Task Spec.' })),
  status: Schema.optionalKey(TaskStatusSchema.annotate({ description: 'Task status.' })),
  task: Schema.optionalKey(Schema.String.annotate({ description: 'Task name.' })),
  taskSource: Schema.optionalKey(
    Schema.Literals(['TASK_SOURCE_UNSPECIFIED', 'BATCH_INTERNAL', 'USER']).annotate({
      description: 'TaskSource represents the source of the task.',
    }),
  ),
}).annotate({
  description:
    'TODO(b/182501497) The message needs to be redefined when the Agent API server updates data in storage per the backend design.',
})

export type AgentTask = Schema.Schema.Type<typeof AgentTaskSchema>

export const AgentTimingInfoSchema = Schema.Struct({
  agentStartupTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Agent startup time' }),
  ),
  bootTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Boot timestamp of the VM OS' }),
  ),
  scriptStartupTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Startup time of the Batch VM script.' }),
  ),
}).annotate({ description: 'VM timing information' })

export type AgentTimingInfo = Schema.Schema.Type<typeof AgentTimingInfoSchema>

export const DiskSchema = Schema.Struct({
  diskInterface: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Local SSDs are available through both "SCSI" and "NVMe" interfaces. If not indicated, "NVMe" will be the default one for local ssds. We only support "SCSI" for persistent disks now.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a public or custom image used as the data source. For example, the following are all valid URLs: * Specify the image by its family name: projects/{project}/global/images/family/{image_family} * Specify the image version: projects/{project}/global/images/{image_version} You can also use Batch customized image in short names. The following image values are supported for a boot disk: * "batch-debian": use Batch Debian images. * "batch-centos": use Batch CentOS images. * "batch-cos": use Batch Container-Optimized images.',
    }),
  ),
  sizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Disk size in GB. For persistent disk, this field is ignored if `data_source` is `image` or `snapshot`. For local SSD, size_gb should be a multiple of 375GB, otherwise, the final size will be the next greater multiple of 375 GB. For boot disk, Batch will calculate the boot disk size based on source image and task requirements if you do not speicify the size. If both this field and the boot_disk_mib field in task spec's compute_resource are defined, Batch will only honor this field.",
    }),
  ),
  snapshot: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a snapshot used as the data source. Snapshot is not supported as boot disk now.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Disk type as shown in `gcloud compute disk-types list`. For example, local SSD uses type "local-ssd". Persistent disks and boot disks use "pd-balanced", "pd-extreme", "pd-ssd" or "pd-standard".',
    }),
  ),
}).annotate({
  description:
    'A new persistent disk or a local ssd. A VM can only have one local SSD setting but multiple local SSD partitions. See https://cloud.google.com/compute/docs/disks#pdspecs and https://cloud.google.com/compute/docs/disks#localssds.',
})

export type Disk = Schema.Schema.Type<typeof DiskSchema>

export const AttachedDiskSchema = Schema.Struct({
  deviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Device name that the guest operating system will see. It is used by Runnable.volumes field to mount disks. So please specify the device_name if you want Batch to help mount the disk, and it should match the device_name field in volumes.',
    }),
  ),
  existingDisk: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of an existing PD.' }),
  ),
  newDisk: Schema.optionalKey(DiskSchema),
}).annotate({
  description:
    'A new or an existing persistent disk (PD) or a local ssd attached to a VM instance.',
})

export type AttachedDisk = Schema.Schema.Type<typeof AttachedDiskSchema>

export const InstancePolicySchema = Schema.Struct({
  accelerators: Schema.optionalKey(
    Schema.Array(AcceleratorSchema).annotate({
      description: 'The accelerators attached to each VM instance.',
    }),
  ),
  bootDisk: Schema.optionalKey(
    DiskSchema.annotate({
      description:
        'Boot disk to be created and attached to each VM by this InstancePolicy. Boot disk will be deleted when the VM is deleted. Batch API now only supports booting from image.',
    }),
  ),
  disks: Schema.optionalKey(
    Schema.Array(AttachedDiskSchema).annotate({
      description:
        'Non-boot disks to be attached for each VM created by this InstancePolicy. New disks will be deleted when the VM is deleted.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Compute Engine machine type.' }),
  ),
  minCpuPlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The minimum CPU platform. See https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform. Not yet implemented.',
    }),
  ),
  provisioningModel: Schema.optionalKey(
    Schema.Literals(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE']).annotate(
      { description: 'The provisioning model.' },
    ),
  ),
}).annotate({
  description:
    'InstancePolicy describes an instance type and resources attached to each VM created by this InstancePolicy.',
})

export type InstancePolicy = Schema.Schema.Type<typeof InstancePolicySchema>

export const InstancePolicyOrTemplateSchema = Schema.Struct({
  installGpuDrivers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this field true if users want Batch to help fetch drivers from a third party location and install them for GPUs specified in policy.accelerators or instance_template on their behalf. Default is false.',
    }),
  ),
  instanceTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of an instance template used to create VMs. Named the field as 'instance_template' instead of 'template' to avoid c++ keyword conflict.",
    }),
  ),
  policy: Schema.optionalKey(InstancePolicySchema.annotate({ description: 'InstancePolicy.' })),
}).annotate({ description: 'Either an InstancePolicy or an instance template.' })

export type InstancePolicyOrTemplate = Schema.Schema.Type<typeof InstancePolicyOrTemplateSchema>

export const LocationPolicySchema = Schema.Struct({
  allowedLocations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of allowed location names represented by internal URLs. Each location can be a region or a zone. Only one region or multiple zones in one region is supported now. For example, ["regions/us-central1"] allow VMs in any zones in region us-central1. ["zones/us-central1-a", "zones/us-central1-c"] only allow VMs in zones us-central1-a and us-central1-c. All locations end up in different regions would cause errors. For example, ["regions/us-central1", "zones/us-central1-a", "zones/us-central1-b", "zones/us-west1-a"] contains 2 regions "us-central1" and "us-west1". An error is expected in this case.',
    }),
  ),
})

export type LocationPolicy = Schema.Schema.Type<typeof LocationPolicySchema>

export const NetworkInterfaceSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of an existing network resource. You can specify the network as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} * projects/{project}/global/networks/{network} * global/networks/{network}',
    }),
  ),
  noExternalIpAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Default is false (with an external IP address). Required if no external public IP address is attached to the VM. If no external public IP address, additional configuration is required to allow the VM to access Google Services. See https://cloud.google.com/vpc/docs/configure-private-google-access and https://cloud.google.com/nat/docs/gce-example#create-nat for more information.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of an existing subnetwork resource in the network. You can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetwork} * projects/{project}/regions/{region}/subnetworks/{subnetwork} * regions/{region}/subnetworks/{subnetwork}',
    }),
  ),
}).annotate({ description: 'A network interface.' })

export type NetworkInterface = Schema.Schema.Type<typeof NetworkInterfaceSchema>

export const NetworkPolicySchema = Schema.Struct({
  networkInterfaces: Schema.optionalKey(
    Schema.Array(NetworkInterfaceSchema).annotate({ description: 'Network configurations.' }),
  ),
}).annotate({ description: 'NetworkPolicy describes VM instance network configurations.' })

export type NetworkPolicy = Schema.Schema.Type<typeof NetworkPolicySchema>

export const PlacementPolicySchema = Schema.Struct({
  collocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UNSPECIFIED vs. COLLOCATED (default UNSPECIFIED). Use COLLOCATED when you want VMs to be located close to each other for low network latency between the VMs. No placement policy will be generated when collocation is UNSPECIFIED.',
    }),
  ),
  maxDistance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When specified, causes the job to fail if more than max_distance logical switches are required between VMs. Batch uses the most compact possible placement of VMs even when max_distance is not specified. An explicit max_distance makes that level of compactness a strict requirement. Not yet implemented',
    }),
  ),
}).annotate({
  description:
    'PlacementPolicy describes a group placement policy for the VMs controlled by this AllocationPolicy.',
})

export type PlacementPolicy = Schema.Schema.Type<typeof PlacementPolicySchema>

export const ServiceAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used. If instance template is being used, the service account has to be specified in the instance template and it has to match the email field here.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
    }),
  ),
}).annotate({ description: 'Carries information about a Google Cloud service account.' })

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const AllocationPolicySchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(InstancePolicyOrTemplateSchema).annotate({
      description:
        'Describe instances that can be created by this AllocationPolicy. Only instances[0] is supported now.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels applied to all VM instances and other resources created by AllocationPolicy. Labels could be user provided or system generated. You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
    }),
  ),
  location: Schema.optionalKey(
    LocationPolicySchema.annotate({
      description: 'Location where compute resources should be allocated for the Job.',
    }),
  ),
  network: Schema.optionalKey(NetworkPolicySchema.annotate({ description: 'The network policy.' })),
  placement: Schema.optionalKey(
    PlacementPolicySchema.annotate({ description: 'The placement policy.' }),
  ),
  serviceAccount: Schema.optionalKey(
    ServiceAccountSchema.annotate({ description: 'Service account that VMs will run as.' }),
  ),
}).annotate({
  description:
    "A Job's resource allocation policy describes when, where, and how compute resources should be allocated for the Job.",
})

export type AllocationPolicy = Schema.Schema.Type<typeof AllocationPolicySchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const InstanceStatusSchema = Schema.Struct({
  bootDisk: Schema.optionalKey(DiskSchema.annotate({ description: 'The VM boot disk.' })),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Compute Engine machine type.' }),
  ),
  provisioningModel: Schema.optionalKey(
    Schema.Literals(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE']).annotate(
      { description: 'The VM instance provisioning model.' },
    ),
  ),
  taskPack: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The max number of tasks can be assigned to this instance type.',
    }),
  ),
}).annotate({ description: 'VM instance status.' })

export type InstanceStatus = Schema.Schema.Type<typeof InstanceStatusSchema>

export const LogsPolicySchema = Schema.Struct({
  destination: Schema.optionalKey(
    Schema.Literals(['DESTINATION_UNSPECIFIED', 'CLOUD_LOGGING', 'PATH']).annotate({
      description: 'Where logs should be saved.',
    }),
  ),
  logsPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path to which logs are saved when the destination = PATH. This can be a local file path on the VM, or under the mount point of a Persistent Disk or Filestore, or a Cloud Storage path.',
    }),
  ),
}).annotate({
  description:
    "LogsPolicy describes how outputs from a Job's Tasks (stdout/stderr) will be preserved.",
})

export type LogsPolicy = Schema.Schema.Type<typeof LogsPolicySchema>

export const MessageSchema = Schema.Struct({
  newJobState: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'QUEUED',
      'SCHEDULED',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'DELETION_IN_PROGRESS',
    ]).annotate({ description: 'The new job state.' }),
  ),
  newTaskState: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'PENDING',
      'ASSIGNED',
      'RUNNING',
      'FAILED',
      'SUCCEEDED',
      'UNEXECUTED',
    ]).annotate({ description: 'The new task state.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'JOB_STATE_CHANGED', 'TASK_STATE_CHANGED']).annotate({
      description: 'The message type.',
    }),
  ),
}).annotate({
  description:
    'Message details. Describe the attribute that a message should have. Without specified message attributes, no message will be sent by default.',
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const JobNotificationSchema = Schema.Struct({
  message: Schema.optionalKey(
    MessageSchema.annotate({
      description:
        'The attribute requirements of messages to be sent to this Pub/Sub topic. Without this field, no message will be sent.',
    }),
  ),
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Pub/Sub topic where notifications like the job state changes will be published. This topic exist in the same project as the job and billings will be charged to this project. If not specified, no Pub/Sub messages will be sent. Topic format: `projects/{project}/topics/{topic}`.',
    }),
  ),
}).annotate({ description: 'Notification configurations.' })

export type JobNotification = Schema.Schema.Type<typeof JobNotificationSchema>

export const TaskGroupStatusSchema = Schema.Struct({
  counts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Count of task in each state in the TaskGroup. The map key is task state name.',
    }),
  ),
  instances: Schema.optionalKey(
    Schema.Array(InstanceStatusSchema).annotate({
      description: 'Status of instances allocated for the TaskGroup.',
    }),
  ),
}).annotate({ description: 'Aggregated task status for a TaskGroup.' })

export type TaskGroupStatus = Schema.Schema.Type<typeof TaskGroupStatusSchema>

export const JobStatusSchema = Schema.Struct({
  runDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration of time that the Job spent in status RUNNING.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'QUEUED',
      'SCHEDULED',
      'RUNNING',
      'SUCCEEDED',
      'FAILED',
      'DELETION_IN_PROGRESS',
    ]).annotate({ description: 'Job state' }),
  ),
  statusEvents: Schema.optionalKey(
    Schema.Array(StatusEventSchema).annotate({ description: 'Job status events' }),
  ),
  taskGroups: Schema.optionalKey(
    Schema.Record(Schema.String, TaskGroupStatusSchema).annotate({
      description:
        'Aggregated task status for each TaskGroup in the Job. The map key is TaskGroup ID.',
    }),
  ),
}).annotate({ description: 'Job status.' })

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const TaskGroupSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. TaskGroup name. The system generates this field based on parent Job name. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01".',
      readOnly: true,
    }),
  ),
  parallelism: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max number of tasks that can run in parallel. Default to min(task_count, 1000). Field parallelism must be 1 if the scheduling_policy is IN_ORDER.',
    }),
  ),
  permissiveSsh: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, Batch will configure SSH to allow passwordless login between VMs running the Batch tasks in the same TaskGroup.',
    }),
  ),
  requireHostsFile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, Batch will populate a file with a list of all VMs assigned to the TaskGroup and set the BATCH_HOSTS_FILE environment variable to the path of that file. Defaults to false.',
    }),
  ),
  taskCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of Tasks in the TaskGroup. Default is 1.' }),
  ),
  taskCountPerNode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max number of tasks that can be run on a VM at the same time. If not specified, the system will decide a value based on available compute resources on a VM and task requirements.',
    }),
  ),
  taskEnvironments: Schema.optionalKey(
    Schema.Array(EnvironmentSchema).annotate({
      description:
        "An array of environment variable mappings, which are passed to Tasks with matching indices. If task_environments is used then task_count should not be specified in the request (and will be ignored). Task count will be the length of task_environments. Tasks get a BATCH_TASK_INDEX and BATCH_TASK_COUNT environment variable, in addition to any environment variables set in task_environments, specifying the number of Tasks in the Task's parent TaskGroup, and the specific Task's index in the TaskGroup (0 through BATCH_TASK_COUNT - 1). task_environments supports up to 200 entries.",
    }),
  ),
  taskSpec: Schema.optionalKey(
    TaskSpecSchema.annotate({
      description: 'Required. Tasks in the group share the same task spec.',
    }),
  ),
}).annotate({
  description:
    'A TaskGroup contains one or multiple Tasks that share the same Runnable but with different runtime parameters.',
})

export type TaskGroup = Schema.Schema.Type<typeof TaskGroupSchema>

export const JobSchema = Schema.Struct({
  allocationPolicy: Schema.optionalKey(
    AllocationPolicySchema.annotate({
      description: 'Compute resource allocation for all TaskGroups in the Job.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. When the Job was created.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels for the Job. Labels could be user provided or system generated. For example, "labels": { "department": "finance", "environment": "test" } You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
    }),
  ),
  logsPolicy: Schema.optionalKey(
    LogsPolicySchema.annotate({ description: 'Log preservation policy for the Job.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".',
      readOnly: true,
    }),
  ),
  notifications: Schema.optionalKey(
    Schema.Array(JobNotificationSchema).annotate({ description: 'Notification configurations.' }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.',
    }),
  ),
  status: Schema.optionalKey(
    JobStatusSchema.annotate({
      description: 'Output only. Job status. It is read only for users.',
      readOnly: true,
    }),
  ),
  taskGroups: Schema.optionalKey(
    Schema.Array(TaskGroupSchema).annotate({
      description: 'Required. TaskGroups in the Job. Only one TaskGroup is supported now.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A system generated unique ID (in UUID4 format) for the Job.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The last time the Job was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The Cloud Batch Job description.' })

export type Job = Schema.Schema.Type<typeof JobSchema>

export const ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(Schema.Array(JobSchema).annotate({ description: 'Jobs.' })),
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'ListJob Response.' })

export type ListJobsResponse = Schema.Schema.Type<typeof ListJobsResponseSchema>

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

export const TaskSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Task name. The name is generated from the parent TaskGroup name and \'id\' field. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01/tasks/task01".',
    }),
  ),
  status: Schema.optionalKey(TaskStatusSchema.annotate({ description: 'Task Status.' })),
}).annotate({ description: 'A Cloud Batch task.' })

export type Task = Schema.Schema.Type<typeof TaskSchema>

export const ListTasksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token.' })),
  tasks: Schema.optionalKey(Schema.Array(TaskSchema).annotate({ description: 'Tasks.' })),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'ListTasks Response.' })

export type ListTasksResponse = Schema.Schema.Type<typeof ListTasksResponseSchema>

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

export const ReportAgentStateRequestSchema = Schema.Struct({
  agentInfo: Schema.optionalKey(AgentInfoSchema.annotate({ description: 'Agent info.' })),
  agentTimingInfo: Schema.optionalKey(
    AgentTimingInfoSchema.annotate({ description: 'Agent timing info.' }),
  ),
  metadata: Schema.optionalKey(AgentMetadataSchema.annotate({ description: 'Agent metadata.' })),
}).annotate({
  description: "Request to report agent's state. The Request itself implies the agent is healthy.",
})

export type ReportAgentStateRequest = Schema.Schema.Type<typeof ReportAgentStateRequestSchema>

export const ReportAgentStateResponseSchema = Schema.Struct({
  defaultReportInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default report interval override' }),
  ),
  minReportInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum report interval override' }),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(AgentTaskSchema).annotate({ description: 'Tasks assigned to the agent' }),
  ),
}).annotate({ description: 'Response to ReportAgentStateRequest.' })

export type ReportAgentStateResponse = Schema.Schema.Type<typeof ReportAgentStateResponseSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1NameHandler = defineHandler({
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
      reason: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ParentJobsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListJobsResponseSchema),
})

export const postV1ParentJobsHandler = defineHandler({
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
      jobId: Schema.optionalKey(Schema.String),
      requestId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JobSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postV1ParentStateReportHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportAgentStateRequestSchema),
  response: Schema.toStandardSchemaV1(ReportAgentStateResponseSchema),
})

export const getV1ParentTasksHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListTasksResponseSchema),
})
