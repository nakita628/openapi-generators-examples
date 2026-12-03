import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceleratorSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.string(), v.description('The number of accelerators of this type.')),
      installGpuDrivers: v.pipe(
        v.boolean(),
        v.description('Deprecated: please use instances[0].install_gpu_drivers instead.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The accelerator type. For example, "nvidia-tesla-t4". See `gcloud compute accelerator-types list`.',
        ),
      ),
    }),
  ),
  v.description('Accelerator describes Compute Engine accelerators to be attached to the VM.'),
)

export type Accelerator = v.InferOutput<typeof AcceleratorSchema>

export const ActionConditionSchema = v.pipe(
  v.partial(
    v.object({
      exitCodes: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.description(
          'Exit codes of a task execution. If there are more than 1 exit codes, when task executes with any of the exit code in the list, the condition is met and the action will be executed.',
        ),
      ),
    }),
  ),
  v.description('Conditions for actions to deal with task failures.'),
)

export type ActionCondition = v.InferOutput<typeof ActionConditionSchema>

export const TaskExecutionSchema = v.pipe(
  v.partial(
    v.object({
      exitCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'When task is completed as the status of FAILED or SUCCEEDED, exit code is for one task execution result, default is 0 as success.',
        ),
      ),
    }),
  ),
  v.description(
    'This Task Execution field includes detail information for task execution procedures, based on StatusEvent types.',
  ),
)

export type TaskExecution = v.InferOutput<typeof TaskExecutionSchema>

export const StatusEventSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the event.')),
      eventTime: v.pipe(v.string(), v.description('The time this event occurred.')),
      taskExecution: v.pipe(TaskExecutionSchema, v.description('Task Execution')),
      taskState: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'ASSIGNED',
          'RUNNING',
          'FAILED',
          'SUCCEEDED',
          'UNEXECUTED',
        ]),
        v.description('Task State'),
      ),
      type: v.pipe(v.string(), v.description('Type of the event.')),
    }),
  ),
  v.description('Status event'),
)

export type StatusEvent = v.InferOutput<typeof StatusEventSchema>

export const TaskStatusSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'ASSIGNED',
          'RUNNING',
          'FAILED',
          'SUCCEEDED',
          'UNEXECUTED',
        ]),
        v.description('Task state'),
      ),
      statusEvents: v.pipe(
        v.array(StatusEventSchema),
        v.description('Detailed info about why the state is reached.'),
      ),
    }),
  ),
  v.description('Status of a task'),
)

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const AgentTaskInfoSchema = v.pipe(
  v.partial(
    v.object({
      runnable: v.pipe(
        v.string(),
        v.description(
          'The highest index of a runnable started by the agent for this task. The runnables are indexed from 1. Value 0 is undefined.',
        ),
      ),
      taskId: v.pipe(v.string(), v.description('ID of the Task')),
      taskStatus: v.pipe(
        TaskStatusSchema,
        v.description(
          'The status of the Task. If we need agent specific fields we should fork the public TaskStatus into an agent specific one. Or add them below.',
        ),
      ),
    }),
  ),
  v.description('Task Info'),
)

export type AgentTaskInfo = v.InferOutput<typeof AgentTaskInfoSchema>

export const AgentInfoSchema = v.pipe(
  v.partial(
    v.object({
      jobId: v.pipe(v.string(), v.description('The assigned Job ID')),
      reportTime: v.pipe(v.string(), v.description('When the AgentInfo is generated.')),
      state: v.pipe(
        v.picklist(['AGENT_STATE_UNSPECIFIED', 'AGENT_STARTING', 'AGENT_RUNNING', 'AGENT_STOPPED']),
        v.description('Agent state.'),
      ),
      taskGroupId: v.pipe(v.string(), v.description('The assigned task group ID.')),
      tasks: v.pipe(v.array(AgentTaskInfoSchema), v.description('Task Info.')),
    }),
  ),
  v.description('VM Agent Info.'),
)

export type AgentInfo = v.InferOutput<typeof AgentInfoSchema>

export const AgentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      creationTime: v.pipe(
        v.string(),
        v.description('When the VM agent started. Use agent_startup_time instead.'),
      ),
      creator: v.pipe(
        v.string(),
        v.description(
          'Full name of the entity that created this vm. For MIG, this path is: projects/{project}/regions/{region}/InstanceGroupManagers/{igm} The value is retrieved from the vm metadata key of "created-by".',
        ),
      ),
      imageVersion: v.pipe(
        v.string(),
        v.description('image version for the VM that this agent is installed on.'),
      ),
      instance: v.pipe(v.string(), v.description('GCP instance name (go/instance-name).')),
      instanceId: v.pipe(v.string(), v.description('GCP instance ID (go/instance-id).')),
      instancePreemptionNoticeReceived: v.pipe(
        v.boolean(),
        v.description('If the GCP instance has received preemption notice.'),
      ),
      osRelease: v.pipe(
        v.record(v.string(), v.string()),
        v.description('parsed contents of /etc/os-release'),
      ),
      version: v.pipe(v.string(), v.description('agent binary version running on VM')),
      zone: v.pipe(v.string(), v.description('Agent zone.')),
    }),
  ),
  v.description('VM Agent Metadata.'),
)

export type AgentMetadata = v.InferOutput<typeof AgentMetadataSchema>

export const ComputeResourceSchema = v.pipe(
  v.partial(
    v.object({
      bootDiskMib: v.pipe(v.string(), v.description('Extra boot disk size in MiB for each task.')),
      cpuMilli: v.pipe(v.string(), v.description('The milliCPU count.')),
      memoryMib: v.pipe(v.string(), v.description('Memory in MiB.')),
    }),
  ),
  v.description('Compute resource requirements'),
)

export type ComputeResource = v.InferOutput<typeof ComputeResourceSchema>

export const KMSEnvMapSchema = v.partial(
  v.object({
    cipherText: v.pipe(
      v.string(),
      v.description('The value of the cipherText response from the `encrypt` method.'),
    ),
    keyName: v.pipe(
      v.string(),
      v.description('The name of the KMS key that will be used to decrypt the cipher text.'),
    ),
  }),
)

export type KMSEnvMap = v.InferOutput<typeof KMSEnvMapSchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      encryptedVariables: v.pipe(
        KMSEnvMapSchema,
        v.description(
          'An encrypted JSON dictionary where the key/value pairs correspond to environment variable names and their values.',
        ),
      ),
      secretVariables: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of environment variable names to Secret Manager secret names. The VM will access the named secrets to set the value of each environment variable.',
        ),
      ),
      variables: v.pipe(
        v.record(v.string(), v.string()),
        v.description('A map of environment variable names to values.'),
      ),
    }),
  ),
  v.description(
    'An Environment describes a collection of environment variables to set when executing Tasks.',
  ),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const LifecyclePolicySchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['ACTION_UNSPECIFIED', 'RETRY_TASK', 'FAIL_TASK']),
        v.description(
          'Action to execute when ActionCondition is true. When RETRY_TASK is specified, we will retry failed tasks if we notice any exit code match and fail tasks if no match is found. Likewise, when FAIL_TASK is specified, we will fail tasks if we notice any exit code match and retry tasks if no match is found.',
        ),
      ),
      actionCondition: v.pipe(
        ActionConditionSchema,
        v.description('Conditions that decide why a task failure is dealt with a specific action.'),
      ),
    }),
  ),
  v.description(
    'LifecyclePolicy describes how to deal with task failures based on different conditions.',
  ),
)

export type LifecyclePolicy = v.InferOutput<typeof LifecyclePolicySchema>

export const BarrierSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Barriers are identified by their index in runnable list. Names are not required, but if present should be an identifier.',
        ),
      ),
    }),
  ),
  v.description('Barrier runnable blocks until all tasks in a taskgroup reach it.'),
)

export type Barrier = v.InferOutput<typeof BarrierSchema>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      blockExternalNetwork: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, external network access to and from container will be blocked, containers that are with block_external_network as true can still communicate with each other, network cannot be specified in the `container.options` field.',
        ),
      ),
      commands: v.pipe(
        v.array(v.string()),
        v.description(
          'Overrides the `CMD` specified in the container. If there is an ENTRYPOINT (either in the container image or with the entrypoint field below) then commands are appended as arguments to the ENTRYPOINT.',
        ),
      ),
      entrypoint: v.pipe(
        v.string(),
        v.description('Overrides the `ENTRYPOINT` specified in the container.'),
      ),
      imageUri: v.pipe(v.string(), v.description('The URI to pull the container image from.')),
      options: v.pipe(
        v.string(),
        v.description(
          'Arbitrary additional options to include in the "docker run" command when running this container, e.g. "--network host".',
        ),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          'Optional password for logging in to a docker registry. If password matches `projects/*/secrets/*/versions/*` then Batch will read the password from the Secret Manager;',
        ),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'Optional username for logging in to a docker registry. If username matches `projects/*/secrets/*/versions/*` then Batch will read the username from the Secret Manager.',
        ),
      ),
      volumes: v.pipe(
        v.array(v.string()),
        v.description(
          "Volumes to mount (bind mount) from the host machine files or directories into the container, formatted to match docker run's --volume option, e.g. /foo:/bar, or /foo:/bar:ro",
        ),
      ),
    }),
  ),
  v.description('Container runnable.'),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ScriptSchema = v.pipe(
  v.partial(
    v.object({
      path: v.pipe(
        v.string(),
        v.description(
          'Script file path on the host VM. To specify an interpreter, please add a `#!`(also known as [shebang line](https://en.wikipedia.org/wiki/Shebang_(Unix))) as the first line of the file.(For example, to execute the script using bash, `#!/bin/bash` should be the first line of the file. To execute the script using`Python3`, `#!/usr/bin/env python3` should be the first line of the file.) Otherwise, the file will by default be excuted by `/bin/sh`.',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'Shell script text. To specify an interpreter, please add a `#!\\n` at the beginning of the text.(For example, to execute the script using bash, `#!/bin/bash\\n` should be added. To execute the script using`Python3`, `#!/usr/bin/env python3\\n` should be added.) Otherwise, the script will by default be excuted by `/bin/sh`.',
        ),
      ),
    }),
  ),
  v.description('Script runnable.'),
)

export type Script = v.InferOutput<typeof ScriptSchema>

export const RunnableSchema = v.pipe(
  v.partial(
    v.object({
      alwaysRun: v.pipe(
        v.boolean(),
        v.description(
          "By default, after a Runnable fails, no further Runnable are executed. This flag indicates that this Runnable must be run even if the Task has already failed. This is useful for Runnables that copy output files off of the VM or for debugging. The always_run flag does not override the Task's overall max_run_duration. If the max_run_duration has expired then no further Runnables will execute, not even always_run Runnables.",
        ),
      ),
      background: v.pipe(
        v.boolean(),
        v.description(
          'This flag allows a Runnable to continue running in the background while the Task executes subsequent Runnables. This is useful to provide services to other Runnables (or to provide debugging support tools like SSH servers).',
        ),
      ),
      barrier: v.pipe(BarrierSchema, v.description('Barrier runnable.')),
      container: v.pipe(ContainerSchema, v.description('Container runnable.')),
      environment: v.pipe(
        EnvironmentSchema,
        v.description(
          'Environment variables for this Runnable (overrides variables set for the whole Task or TaskGroup).',
        ),
      ),
      ignoreExitStatus: v.pipe(
        v.boolean(),
        v.description(
          'Normally, a non-zero exit status causes the Task to fail. This flag allows execution of other Runnables to continue instead.',
        ),
      ),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('Labels for this Runnable.')),
      script: v.pipe(ScriptSchema, v.description('Script runnable.')),
      timeout: v.pipe(v.string(), v.description('Timeout for this Runnable.')),
    }),
  ),
  v.description(
    'Runnable describes instructions for executing a specific script or container as part of a Task.',
  ),
)

export type Runnable = v.InferOutput<typeof RunnableSchema>

export const GCSSchema = v.pipe(
  v.partial(
    v.object({
      remotePath: v.pipe(
        v.string(),
        v.description(
          'Remote path, either a bucket name or a subdirectory of a bucket, e.g.: bucket_name, bucket_name/subdirectory/',
        ),
      ),
    }),
  ),
  v.description('Represents a Google Cloud Storage volume.'),
)

export type GCS = v.InferOutput<typeof GCSSchema>

export const NFSSchema = v.pipe(
  v.partial(
    v.object({
      remotePath: v.pipe(
        v.string(),
        v.description('Remote source path exported from the NFS, e.g., "/share".'),
      ),
      server: v.pipe(v.string(), v.description('The IP address of the NFS.')),
    }),
  ),
  v.description('Represents an NFS volume.'),
)

export type NFS = v.InferOutput<typeof NFSSchema>

export const VolumeSchema = v.pipe(
  v.partial(
    v.object({
      deviceName: v.pipe(
        v.string(),
        v.description(
          'Device name of an attached disk volume, which should align with a device_name specified by job.allocation_policy.instances[0].policy.disks[i].device_name or defined by the given instance template in job.allocation_policy.instances[0].instance_template.',
        ),
      ),
      gcs: v.pipe(GCSSchema, v.description('A Google Cloud Storage (GCS) volume.')),
      mountOptions: v.pipe(
        v.array(v.string()),
        v.description(
          'For Google Cloud Storage (GCS), mount options are the options supported by the gcsfuse tool (https://github.com/GoogleCloudPlatform/gcsfuse). For existing persistent disks, mount options provided by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html) except writing are supported. This is due to restrictions of multi-writer mode (https://cloud.google.com/compute/docs/disks/sharing-disks-between-vms). For other attached disks and Network File System (NFS), mount options are these supported by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html).',
        ),
      ),
      mountPath: v.pipe(
        v.string(),
        v.description('The mount path for the volume, e.g. /mnt/disks/share.'),
      ),
      nfs: v.pipe(
        NFSSchema,
        v.description('A Network File System (NFS) volume. For example, a Filestore file share.'),
      ),
    }),
  ),
  v.description('Volume describes a volume and parameters for it to be mounted to a VM.'),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const TaskSpecSchema = v.pipe(
  v.partial(
    v.object({
      computeResource: v.pipe(
        ComputeResourceSchema,
        v.description('ComputeResource requirements.'),
      ),
      environment: v.pipe(
        EnvironmentSchema,
        v.description('Environment variables to set before running the Task.'),
      ),
      environments: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Deprecated: please use environment(non-plural) instead.'),
      ),
      lifecyclePolicies: v.pipe(
        v.array(LifecyclePolicySchema),
        v.description(
          'Lifecycle management schema when any task in a task group is failed. Currently we only support one lifecycle policy. When the lifecycle policy condition is met, the action in the policy will execute. If task execution result does not meet with the defined lifecycle policy, we consider it as the default policy. Default policy means if the exit code is 0, exit task. If task ends with non-zero exit code, retry the task with max_retry_count.',
        ),
      ),
      maxRetryCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of retries on failures. The default, 0, which means never retry. The valid value range is [0, 10].',
        ),
      ),
      maxRunDuration: v.pipe(
        v.string(),
        v.description(
          'Maximum duration the task should run. The task will be killed and marked as FAILED if over this limit.',
        ),
      ),
      runnables: v.pipe(
        v.array(RunnableSchema),
        v.description(
          'The sequence of scripts or containers to run for this Task. Each Task using this TaskSpec executes its list of runnables in order. The Task succeeds if all of its runnables either exit with a zero status or any that exit with a non-zero status have the ignore_exit_status flag. Background runnables are killed automatically (if they have not already exited) a short time after all foreground runnables have completed. Even though this is likely to result in a non-zero exit status for the background runnable, these automatic kills are not treated as Task failures.',
        ),
      ),
      volumes: v.pipe(
        v.array(VolumeSchema),
        v.description('Volumes to mount before running Tasks using this TaskSpec.'),
      ),
    }),
  ),
  v.description('Spec of a task'),
)

export type TaskSpec = v.InferOutput<typeof TaskSpecSchema>

export const AgentTaskSchema = v.pipe(
  v.partial(
    v.object({
      intendedState: v.pipe(
        v.picklist(['INTENDED_STATE_UNSPECIFIED', 'ASSIGNED', 'CANCELLED', 'DELETED']),
        v.description('The intended state of the task.'),
      ),
      reachedBarrier: v.pipe(
        v.string(),
        v.description("The highest barrier reached by all tasks in the task's TaskGroup."),
      ),
      spec: v.pipe(TaskSpecSchema, v.description('Task Spec.')),
      status: v.pipe(TaskStatusSchema, v.description('Task status.')),
      task: v.pipe(v.string(), v.description('Task name.')),
      taskSource: v.pipe(
        v.picklist(['TASK_SOURCE_UNSPECIFIED', 'BATCH_INTERNAL', 'USER']),
        v.description('TaskSource represents the source of the task.'),
      ),
    }),
  ),
  v.description(
    'TODO(b/182501497) The message needs to be redefined when the Agent API server updates data in storage per the backend design.',
  ),
)

export type AgentTask = v.InferOutput<typeof AgentTaskSchema>

export const AgentTimingInfoSchema = v.pipe(
  v.partial(
    v.object({
      agentStartupTime: v.pipe(v.string(), v.description('Agent startup time')),
      bootTime: v.pipe(v.string(), v.description('Boot timestamp of the VM OS')),
      scriptStartupTime: v.pipe(v.string(), v.description('Startup time of the Batch VM script.')),
    }),
  ),
  v.description('VM timing information'),
)

export type AgentTimingInfo = v.InferOutput<typeof AgentTimingInfoSchema>

export const DiskSchema = v.pipe(
  v.partial(
    v.object({
      diskInterface: v.pipe(
        v.string(),
        v.description(
          'Local SSDs are available through both "SCSI" and "NVMe" interfaces. If not indicated, "NVMe" will be the default one for local ssds. We only support "SCSI" for persistent disks now.',
        ),
      ),
      image: v.pipe(
        v.string(),
        v.description(
          'Name of a public or custom image used as the data source. For example, the following are all valid URLs: * Specify the image by its family name: projects/{project}/global/images/family/{image_family} * Specify the image version: projects/{project}/global/images/{image_version} You can also use Batch customized image in short names. The following image values are supported for a boot disk: * "batch-debian": use Batch Debian images. * "batch-centos": use Batch CentOS images. * "batch-cos": use Batch Container-Optimized images.',
        ),
      ),
      sizeGb: v.pipe(
        v.string(),
        v.description(
          "Disk size in GB. For persistent disk, this field is ignored if `data_source` is `image` or `snapshot`. For local SSD, size_gb should be a multiple of 375GB, otherwise, the final size will be the next greater multiple of 375 GB. For boot disk, Batch will calculate the boot disk size based on source image and task requirements if you do not speicify the size. If both this field and the boot_disk_mib field in task spec's compute_resource are defined, Batch will only honor this field.",
        ),
      ),
      snapshot: v.pipe(
        v.string(),
        v.description(
          'Name of a snapshot used as the data source. Snapshot is not supported as boot disk now.',
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Disk type as shown in `gcloud compute disk-types list`. For example, local SSD uses type "local-ssd". Persistent disks and boot disks use "pd-balanced", "pd-extreme", "pd-ssd" or "pd-standard".',
        ),
      ),
    }),
  ),
  v.description(
    'A new persistent disk or a local ssd. A VM can only have one local SSD setting but multiple local SSD partitions. See https://cloud.google.com/compute/docs/disks#pdspecs and https://cloud.google.com/compute/docs/disks#localssds.',
  ),
)

export type Disk = v.InferOutput<typeof DiskSchema>

export const AttachedDiskSchema = v.pipe(
  v.partial(
    v.object({
      deviceName: v.pipe(
        v.string(),
        v.description(
          'Device name that the guest operating system will see. It is used by Runnable.volumes field to mount disks. So please specify the device_name if you want Batch to help mount the disk, and it should match the device_name field in volumes.',
        ),
      ),
      existingDisk: v.pipe(v.string(), v.description('Name of an existing PD.')),
      newDisk: DiskSchema,
    }),
  ),
  v.description(
    'A new or an existing persistent disk (PD) or a local ssd attached to a VM instance.',
  ),
)

export type AttachedDisk = v.InferOutput<typeof AttachedDiskSchema>

export const InstancePolicySchema = v.pipe(
  v.partial(
    v.object({
      accelerators: v.pipe(
        v.array(AcceleratorSchema),
        v.description('The accelerators attached to each VM instance.'),
      ),
      bootDisk: v.pipe(
        DiskSchema,
        v.description(
          'Boot disk to be created and attached to each VM by this InstancePolicy. Boot disk will be deleted when the VM is deleted. Batch API now only supports booting from image.',
        ),
      ),
      disks: v.pipe(
        v.array(AttachedDiskSchema),
        v.description(
          'Non-boot disks to be attached for each VM created by this InstancePolicy. New disks will be deleted when the VM is deleted.',
        ),
      ),
      machineType: v.pipe(v.string(), v.description('The Compute Engine machine type.')),
      minCpuPlatform: v.pipe(
        v.string(),
        v.description(
          'The minimum CPU platform. See https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform. Not yet implemented.',
        ),
      ),
      provisioningModel: v.pipe(
        v.picklist(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE']),
        v.description('The provisioning model.'),
      ),
    }),
  ),
  v.description(
    'InstancePolicy describes an instance type and resources attached to each VM created by this InstancePolicy.',
  ),
)

export type InstancePolicy = v.InferOutput<typeof InstancePolicySchema>

export const InstancePolicyOrTemplateSchema = v.pipe(
  v.partial(
    v.object({
      installGpuDrivers: v.pipe(
        v.boolean(),
        v.description(
          'Set this field true if users want Batch to help fetch drivers from a third party location and install them for GPUs specified in policy.accelerators or instance_template on their behalf. Default is false.',
        ),
      ),
      instanceTemplate: v.pipe(
        v.string(),
        v.description(
          "Name of an instance template used to create VMs. Named the field as 'instance_template' instead of 'template' to avoid c++ keyword conflict.",
        ),
      ),
      policy: v.pipe(InstancePolicySchema, v.description('InstancePolicy.')),
    }),
  ),
  v.description('Either an InstancePolicy or an instance template.'),
)

export type InstancePolicyOrTemplate = v.InferOutput<typeof InstancePolicyOrTemplateSchema>

export const LocationPolicySchema = v.partial(
  v.object({
    allowedLocations: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of allowed location names represented by internal URLs. Each location can be a region or a zone. Only one region or multiple zones in one region is supported now. For example, ["regions/us-central1"] allow VMs in any zones in region us-central1. ["zones/us-central1-a", "zones/us-central1-c"] only allow VMs in zones us-central1-a and us-central1-c. All locations end up in different regions would cause errors. For example, ["regions/us-central1", "zones/us-central1-a", "zones/us-central1-b", "zones/us-west1-a"] contains 2 regions "us-central1" and "us-west1". An error is expected in this case.',
      ),
    ),
  }),
)

export type LocationPolicy = v.InferOutput<typeof LocationPolicySchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      network: v.pipe(
        v.string(),
        v.description(
          'The URL of an existing network resource. You can specify the network as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} * projects/{project}/global/networks/{network} * global/networks/{network}',
        ),
      ),
      noExternalIpAddress: v.pipe(
        v.boolean(),
        v.description(
          'Default is false (with an external IP address). Required if no external public IP address is attached to the VM. If no external public IP address, additional configuration is required to allow the VM to access Google Services. See https://cloud.google.com/vpc/docs/configure-private-google-access and https://cloud.google.com/nat/docs/gce-example#create-nat for more information.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'The URL of an existing subnetwork resource in the network. You can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetwork} * projects/{project}/regions/{region}/subnetworks/{subnetwork} * regions/{region}/subnetworks/{subnetwork}',
        ),
      ),
    }),
  ),
  v.description('A network interface.'),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkPolicySchema = v.pipe(
  v.partial(
    v.object({
      networkInterfaces: v.pipe(
        v.array(NetworkInterfaceSchema),
        v.description('Network configurations.'),
      ),
    }),
  ),
  v.description('NetworkPolicy describes VM instance network configurations.'),
)

export type NetworkPolicy = v.InferOutput<typeof NetworkPolicySchema>

export const PlacementPolicySchema = v.pipe(
  v.partial(
    v.object({
      collocation: v.pipe(
        v.string(),
        v.description(
          'UNSPECIFIED vs. COLLOCATED (default UNSPECIFIED). Use COLLOCATED when you want VMs to be located close to each other for low network latency between the VMs. No placement policy will be generated when collocation is UNSPECIFIED.',
        ),
      ),
      maxDistance: v.pipe(
        v.string(),
        v.description(
          'When specified, causes the job to fail if more than max_distance logical switches are required between VMs. Batch uses the most compact possible placement of VMs even when max_distance is not specified. An explicit max_distance makes that level of compactness a strict requirement. Not yet implemented',
        ),
      ),
    }),
  ),
  v.description(
    'PlacementPolicy describes a group placement policy for the VMs controlled by this AllocationPolicy.',
  ),
)

export type PlacementPolicy = v.InferOutput<typeof PlacementPolicySchema>

export const ServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used. If instance template is being used, the service account has to be specified in the instance template and it has to match the email field here.',
        ),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
        ),
      ),
    }),
  ),
  v.description('Carries information about a Google Cloud service account.'),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const AllocationPolicySchema = v.pipe(
  v.partial(
    v.object({
      instances: v.pipe(
        v.array(InstancePolicyOrTemplateSchema),
        v.description(
          'Describe instances that can be created by this AllocationPolicy. Only instances[0] is supported now.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels applied to all VM instances and other resources created by AllocationPolicy. Labels could be user provided or system generated. You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
        ),
      ),
      location: v.pipe(
        LocationPolicySchema,
        v.description('Location where compute resources should be allocated for the Job.'),
      ),
      network: v.pipe(NetworkPolicySchema, v.description('The network policy.')),
      placement: v.pipe(PlacementPolicySchema, v.description('The placement policy.')),
      serviceAccount: v.pipe(
        ServiceAccountSchema,
        v.description('Service account that VMs will run as.'),
      ),
    }),
  ),
  v.description(
    "A Job's resource allocation policy describes when, where, and how compute resources should be allocated for the Job.",
  ),
)

export type AllocationPolicy = v.InferOutput<typeof AllocationPolicySchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const InstanceStatusSchema = v.pipe(
  v.partial(
    v.object({
      bootDisk: v.pipe(DiskSchema, v.description('The VM boot disk.')),
      machineType: v.pipe(v.string(), v.description('The Compute Engine machine type.')),
      provisioningModel: v.pipe(
        v.picklist(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE']),
        v.description('The VM instance provisioning model.'),
      ),
      taskPack: v.pipe(
        v.string(),
        v.description('The max number of tasks can be assigned to this instance type.'),
      ),
    }),
  ),
  v.description('VM instance status.'),
)

export type InstanceStatus = v.InferOutput<typeof InstanceStatusSchema>

export const LogsPolicySchema = v.pipe(
  v.partial(
    v.object({
      destination: v.pipe(
        v.picklist(['DESTINATION_UNSPECIFIED', 'CLOUD_LOGGING', 'PATH']),
        v.description('Where logs should be saved.'),
      ),
      logsPath: v.pipe(
        v.string(),
        v.description(
          'The path to which logs are saved when the destination = PATH. This can be a local file path on the VM, or under the mount point of a Persistent Disk or Filestore, or a Cloud Storage path.',
        ),
      ),
    }),
  ),
  v.description(
    "LogsPolicy describes how outputs from a Job's Tasks (stdout/stderr) will be preserved.",
  ),
)

export type LogsPolicy = v.InferOutput<typeof LogsPolicySchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      newJobState: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'QUEUED',
          'SCHEDULED',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'DELETION_IN_PROGRESS',
        ]),
        v.description('The new job state.'),
      ),
      newTaskState: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'PENDING',
          'ASSIGNED',
          'RUNNING',
          'FAILED',
          'SUCCEEDED',
          'UNEXECUTED',
        ]),
        v.description('The new task state.'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'JOB_STATE_CHANGED', 'TASK_STATE_CHANGED']),
        v.description('The message type.'),
      ),
    }),
  ),
  v.description(
    'Message details. Describe the attribute that a message should have. Without specified message attributes, no message will be sent by default.',
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const JobNotificationSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        MessageSchema,
        v.description(
          'The attribute requirements of messages to be sent to this Pub/Sub topic. Without this field, no message will be sent.',
        ),
      ),
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          'The Pub/Sub topic where notifications like the job state changes will be published. This topic exist in the same project as the job and billings will be charged to this project. If not specified, no Pub/Sub messages will be sent. Topic format: `projects/{project}/topics/{topic}`.',
        ),
      ),
    }),
  ),
  v.description('Notification configurations.'),
)

export type JobNotification = v.InferOutput<typeof JobNotificationSchema>

export const TaskGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      counts: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Count of task in each state in the TaskGroup. The map key is task state name.',
        ),
      ),
      instances: v.pipe(
        v.array(InstanceStatusSchema),
        v.description('Status of instances allocated for the TaskGroup.'),
      ),
    }),
  ),
  v.description('Aggregated task status for a TaskGroup.'),
)

export type TaskGroupStatus = v.InferOutput<typeof TaskGroupStatusSchema>

export const JobStatusSchema = v.pipe(
  v.partial(
    v.object({
      runDuration: v.pipe(
        v.string(),
        v.description('The duration of time that the Job spent in status RUNNING.'),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'QUEUED',
          'SCHEDULED',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'DELETION_IN_PROGRESS',
        ]),
        v.description('Job state'),
      ),
      statusEvents: v.pipe(v.array(StatusEventSchema), v.description('Job status events')),
      taskGroups: v.pipe(
        v.record(v.string(), TaskGroupStatusSchema),
        v.description(
          'Aggregated task status for each TaskGroup in the Job. The map key is TaskGroup ID.',
        ),
      ),
    }),
  ),
  v.description('Job status.'),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const TaskGroupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. TaskGroup name. The system generates this field based on parent Job name. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01".',
        ),
        v.metadata({ readOnly: true }),
      ),
      parallelism: v.pipe(
        v.string(),
        v.description(
          'Max number of tasks that can run in parallel. Default to min(task_count, 1000). Field parallelism must be 1 if the scheduling_policy is IN_ORDER.',
        ),
      ),
      permissiveSsh: v.pipe(
        v.boolean(),
        v.description(
          'When true, Batch will configure SSH to allow passwordless login between VMs running the Batch tasks in the same TaskGroup.',
        ),
      ),
      requireHostsFile: v.pipe(
        v.boolean(),
        v.description(
          'When true, Batch will populate a file with a list of all VMs assigned to the TaskGroup and set the BATCH_HOSTS_FILE environment variable to the path of that file. Defaults to false.',
        ),
      ),
      taskCount: v.pipe(
        v.string(),
        v.description('Number of Tasks in the TaskGroup. Default is 1.'),
      ),
      taskCountPerNode: v.pipe(
        v.string(),
        v.description(
          'Max number of tasks that can be run on a VM at the same time. If not specified, the system will decide a value based on available compute resources on a VM and task requirements.',
        ),
      ),
      taskEnvironments: v.pipe(
        v.array(EnvironmentSchema),
        v.description(
          "An array of environment variable mappings, which are passed to Tasks with matching indices. If task_environments is used then task_count should not be specified in the request (and will be ignored). Task count will be the length of task_environments. Tasks get a BATCH_TASK_INDEX and BATCH_TASK_COUNT environment variable, in addition to any environment variables set in task_environments, specifying the number of Tasks in the Task's parent TaskGroup, and the specific Task's index in the TaskGroup (0 through BATCH_TASK_COUNT - 1). task_environments supports up to 200 entries.",
        ),
      ),
      taskSpec: v.pipe(
        TaskSpecSchema,
        v.description('Required. Tasks in the group share the same task spec.'),
      ),
    }),
  ),
  v.description(
    'A TaskGroup contains one or multiple Tasks that share the same Runnable but with different runtime parameters.',
  ),
)

export type TaskGroup = v.InferOutput<typeof TaskGroupSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      allocationPolicy: v.pipe(
        AllocationPolicySchema,
        v.description('Compute resource allocation for all TaskGroups in the Job.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. When the Job was created.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Labels for the Job. Labels could be user provided or system generated. For example, "labels": { "department": "finance", "environment": "test" } You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
        ),
      ),
      logsPolicy: v.pipe(LogsPolicySchema, v.description('Log preservation policy for the Job.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".',
        ),
        v.metadata({ readOnly: true }),
      ),
      notifications: v.pipe(
        v.array(JobNotificationSchema),
        v.description('Notification configurations.'),
      ),
      priority: v.pipe(
        v.string(),
        v.description(
          'Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.',
        ),
      ),
      status: v.pipe(
        JobStatusSchema,
        v.description('Output only. Job status. It is read only for users.'),
        v.metadata({ readOnly: true }),
      ),
      taskGroups: v.pipe(
        v.array(TaskGroupSchema),
        v.description('Required. TaskGroups in the Job. Only one TaskGroup is supported now.'),
      ),
      uid: v.pipe(
        v.string(),
        v.description('Output only. A system generated unique ID (in UUID4 format) for the Job.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The last time the Job was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The Cloud Batch Job description.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const ListJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.pipe(v.array(JobSchema), v.description('Jobs.')),
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('ListJob Response.'),
)

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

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

export const TaskSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Task name. The name is generated from the parent TaskGroup name and \'id\' field. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01/tasks/task01".',
        ),
      ),
      status: v.pipe(TaskStatusSchema, v.description('Task Status.')),
    }),
  ),
  v.description('A Cloud Batch task.'),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const ListTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('Next page token.')),
      tasks: v.pipe(v.array(TaskSchema), v.description('Tasks.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('ListTasks Response.'),
)

export type ListTasksResponse = v.InferOutput<typeof ListTasksResponseSchema>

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

export const ReportAgentStateRequestSchema = v.pipe(
  v.partial(
    v.object({
      agentInfo: v.pipe(AgentInfoSchema, v.description('Agent info.')),
      agentTimingInfo: v.pipe(AgentTimingInfoSchema, v.description('Agent timing info.')),
      metadata: v.pipe(AgentMetadataSchema, v.description('Agent metadata.')),
    }),
  ),
  v.description(
    "Request to report agent's state. The Request itself implies the agent is healthy.",
  ),
)

export type ReportAgentStateRequest = v.InferOutput<typeof ReportAgentStateRequestSchema>

export const ReportAgentStateResponseSchema = v.pipe(
  v.partial(
    v.object({
      defaultReportInterval: v.pipe(v.string(), v.description('Default report interval override')),
      minReportInterval: v.pipe(v.string(), v.description('Minimum report interval override')),
      tasks: v.pipe(v.array(AgentTaskSchema), v.description('Tasks assigned to the agent')),
    }),
  ),
  v.description('Response to ReportAgentStateRequest.'),
)

export type ReportAgentStateResponse = v.InferOutput<typeof ReportAgentStateResponseSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1NameHandler = defineHandler({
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
      reason: v.string(),
      requestId: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const getV1ParentJobsHandler = defineHandler({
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
  response: ListJobsResponseSchema,
})

export const postV1ParentJobsHandler = defineHandler({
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
      jobId: v.string(),
      requestId: v.string(),
    }),
  ),
  json: JobSchema,
  response: JobSchema,
})

export const postV1ParentStateReportHandler = defineHandler({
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
    }),
  ),
  json: ReportAgentStateRequestSchema,
  response: ReportAgentStateResponseSchema,
})

export const getV1ParentTasksHandler = defineHandler({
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
  response: ListTasksResponseSchema,
})
