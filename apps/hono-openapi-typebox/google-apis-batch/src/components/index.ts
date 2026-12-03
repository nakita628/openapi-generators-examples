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

export const AcceleratorSchema = Type.Object(
  {
    count: Type.Optional(Type.String({ description: 'The number of accelerators of this type.' })),
    installGpuDrivers: Type.Optional(
      Type.Boolean({
        description: 'Deprecated: please use instances[0].install_gpu_drivers instead.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The accelerator type. For example, "nvidia-tesla-t4". See `gcloud compute accelerator-types list`.',
      }),
    ),
  },
  {
    ref: 'Accelerator',
    description: 'Accelerator describes Compute Engine accelerators to be attached to the VM.',
  },
)

export type Accelerator = Static<typeof AcceleratorSchema>

export const ActionConditionSchema = Type.Object(
  {
    exitCodes: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Exit codes of a task execution. If there are more than 1 exit codes, when task executes with any of the exit code in the list, the condition is met and the action will be executed.',
      }),
    ),
  },
  { ref: 'ActionCondition', description: 'Conditions for actions to deal with task failures.' },
)

export type ActionCondition = Static<typeof ActionConditionSchema>

export const TaskExecutionSchema = Type.Object(
  {
    exitCode: Type.Optional(
      Type.Integer({
        description:
          'When task is completed as the status of FAILED or SUCCEEDED, exit code is for one task execution result, default is 0 as success.',
      }),
    ),
  },
  {
    ref: 'TaskExecution',
    description:
      'This Task Execution field includes detail information for task execution procedures, based on StatusEvent types.',
  },
)

export type TaskExecution = Static<typeof TaskExecutionSchema>

export const StatusEventSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the event.' })),
    eventTime: Type.Optional(Type.String({ description: 'The time this event occurred.' })),
    taskExecution: Type.Optional(TaskExecutionSchema),
    taskState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ASSIGNED'),
          Type.Literal('RUNNING'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('UNEXECUTED'),
        ],
        { description: 'Task State' },
      ),
    ),
    type: Type.Optional(Type.String({ description: 'Type of the event.' })),
  },
  { ref: 'StatusEvent', description: 'Status event' },
)

export type StatusEvent = Static<typeof StatusEventSchema>

export const TaskStatusSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ASSIGNED'),
          Type.Literal('RUNNING'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('UNEXECUTED'),
        ],
        { description: 'Task state' },
      ),
    ),
    statusEvents: Type.Optional(
      Type.Array(StatusEventSchema, {
        description: 'Detailed info about why the state is reached.',
      }),
    ),
  },
  { ref: 'TaskStatus', description: 'Status of a task' },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const AgentTaskInfoSchema = Type.Object(
  {
    runnable: Type.Optional(
      Type.String({
        description:
          'The highest index of a runnable started by the agent for this task. The runnables are indexed from 1. Value 0 is undefined.',
      }),
    ),
    taskId: Type.Optional(Type.String({ description: 'ID of the Task' })),
    taskStatus: Type.Optional(TaskStatusSchema),
  },
  { ref: 'AgentTaskInfo', description: 'Task Info' },
)

export type AgentTaskInfo = Static<typeof AgentTaskInfoSchema>

export const AgentInfoSchema = Type.Object(
  {
    jobId: Type.Optional(Type.String({ description: 'The assigned Job ID' })),
    reportTime: Type.Optional(Type.String({ description: 'When the AgentInfo is generated.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('AGENT_STATE_UNSPECIFIED'),
          Type.Literal('AGENT_STARTING'),
          Type.Literal('AGENT_RUNNING'),
          Type.Literal('AGENT_STOPPED'),
        ],
        { description: 'Agent state.' },
      ),
    ),
    taskGroupId: Type.Optional(Type.String({ description: 'The assigned task group ID.' })),
    tasks: Type.Optional(Type.Array(AgentTaskInfoSchema, { description: 'Task Info.' })),
  },
  { ref: 'AgentInfo', description: 'VM Agent Info.' },
)

export type AgentInfo = Static<typeof AgentInfoSchema>

export const AgentMetadataSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.String({ description: 'When the VM agent started. Use agent_startup_time instead.' }),
    ),
    creator: Type.Optional(
      Type.String({
        description:
          'Full name of the entity that created this vm. For MIG, this path is: projects/{project}/regions/{region}/InstanceGroupManagers/{igm} The value is retrieved from the vm metadata key of "created-by".',
      }),
    ),
    imageVersion: Type.Optional(
      Type.String({ description: 'image version for the VM that this agent is installed on.' }),
    ),
    instance: Type.Optional(Type.String({ description: 'GCP instance name (go/instance-name).' })),
    instanceId: Type.Optional(Type.String({ description: 'GCP instance ID (go/instance-id).' })),
    instancePreemptionNoticeReceived: Type.Optional(
      Type.Boolean({ description: 'If the GCP instance has received preemption notice.' }),
    ),
    osRelease: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'parsed contents of /etc/os-release',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'agent binary version running on VM' })),
    zone: Type.Optional(Type.String({ description: 'Agent zone.' })),
  },
  { ref: 'AgentMetadata', description: 'VM Agent Metadata.' },
)

export type AgentMetadata = Static<typeof AgentMetadataSchema>

export const ComputeResourceSchema = Type.Object(
  {
    bootDiskMib: Type.Optional(
      Type.String({ description: 'Extra boot disk size in MiB for each task.' }),
    ),
    cpuMilli: Type.Optional(Type.String({ description: 'The milliCPU count.' })),
    memoryMib: Type.Optional(Type.String({ description: 'Memory in MiB.' })),
  },
  { ref: 'ComputeResource', description: 'Compute resource requirements' },
)

export type ComputeResource = Static<typeof ComputeResourceSchema>

export const KMSEnvMapSchema = Type.Object(
  {
    cipherText: Type.Optional(
      Type.String({
        description: 'The value of the cipherText response from the `encrypt` method.',
      }),
    ),
    keyName: Type.Optional(
      Type.String({
        description: 'The name of the KMS key that will be used to decrypt the cipher text.',
      }),
    ),
  },
  { ref: 'KMSEnvMap' },
)

export type KMSEnvMap = Static<typeof KMSEnvMapSchema>

export const EnvironmentSchema = Type.Object(
  {
    encryptedVariables: Type.Optional(KMSEnvMapSchema),
    secretVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map of environment variable names to Secret Manager secret names. The VM will access the named secrets to set the value of each environment variable.',
      }),
    ),
    variables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of environment variable names to values.',
      }),
    ),
  },
  {
    ref: 'Environment',
    description:
      'An Environment describes a collection of environment variables to set when executing Tasks.',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const LifecyclePolicySchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [Type.Literal('ACTION_UNSPECIFIED'), Type.Literal('RETRY_TASK'), Type.Literal('FAIL_TASK')],
        {
          description:
            'Action to execute when ActionCondition is true. When RETRY_TASK is specified, we will retry failed tasks if we notice any exit code match and fail tasks if no match is found. Likewise, when FAIL_TASK is specified, we will fail tasks if we notice any exit code match and retry tasks if no match is found.',
        },
      ),
    ),
    actionCondition: Type.Optional(ActionConditionSchema),
  },
  {
    ref: 'LifecyclePolicy',
    description:
      'LifecyclePolicy describes how to deal with task failures based on different conditions.',
  },
)

export type LifecyclePolicy = Static<typeof LifecyclePolicySchema>

export const BarrierSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Barriers are identified by their index in runnable list. Names are not required, but if present should be an identifier.',
      }),
    ),
  },
  {
    ref: 'Barrier',
    description: 'Barrier runnable blocks until all tasks in a taskgroup reach it.',
  },
)

export type Barrier = Static<typeof BarrierSchema>

export const ContainerSchema = Type.Object(
  {
    blockExternalNetwork: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, external network access to and from container will be blocked, containers that are with block_external_network as true can still communicate with each other, network cannot be specified in the `container.options` field.',
      }),
    ),
    commands: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Overrides the `CMD` specified in the container. If there is an ENTRYPOINT (either in the container image or with the entrypoint field below) then commands are appended as arguments to the ENTRYPOINT.',
      }),
    ),
    entrypoint: Type.Optional(
      Type.String({ description: 'Overrides the `ENTRYPOINT` specified in the container.' }),
    ),
    imageUri: Type.Optional(
      Type.String({ description: 'The URI to pull the container image from.' }),
    ),
    options: Type.Optional(
      Type.String({
        description:
          'Arbitrary additional options to include in the "docker run" command when running this container, e.g. "--network host".',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Optional password for logging in to a docker registry. If password matches `projects/*/secrets/*/versions/*` then Batch will read the password from the Secret Manager;',
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'Optional username for logging in to a docker registry. If username matches `projects/*/secrets/*/versions/*` then Batch will read the username from the Secret Manager.',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Volumes to mount (bind mount) from the host machine files or directories into the container, formatted to match docker run's --volume option, e.g. /foo:/bar, or /foo:/bar:ro",
      }),
    ),
  },
  { ref: 'Container', description: 'Container runnable.' },
)

export type Container = Static<typeof ContainerSchema>

export const ScriptSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'Script file path on the host VM. To specify an interpreter, please add a `#!`(also known as [shebang line](https://en.wikipedia.org/wiki/Shebang_(Unix))) as the first line of the file.(For example, to execute the script using bash, `#!/bin/bash` should be the first line of the file. To execute the script using`Python3`, `#!/usr/bin/env python3` should be the first line of the file.) Otherwise, the file will by default be excuted by `/bin/sh`.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Shell script text. To specify an interpreter, please add a `#!\\n` at the beginning of the text.(For example, to execute the script using bash, `#!/bin/bash\\n` should be added. To execute the script using`Python3`, `#!/usr/bin/env python3\\n` should be added.) Otherwise, the script will by default be excuted by `/bin/sh`.',
      }),
    ),
  },
  { ref: 'Script', description: 'Script runnable.' },
)

export type Script = Static<typeof ScriptSchema>

export const RunnableSchema = Type.Object(
  {
    alwaysRun: Type.Optional(
      Type.Boolean({
        description:
          "By default, after a Runnable fails, no further Runnable are executed. This flag indicates that this Runnable must be run even if the Task has already failed. This is useful for Runnables that copy output files off of the VM or for debugging. The always_run flag does not override the Task's overall max_run_duration. If the max_run_duration has expired then no further Runnables will execute, not even always_run Runnables.",
      }),
    ),
    background: Type.Optional(
      Type.Boolean({
        description:
          'This flag allows a Runnable to continue running in the background while the Task executes subsequent Runnables. This is useful to provide services to other Runnables (or to provide debugging support tools like SSH servers).',
      }),
    ),
    barrier: Type.Optional(BarrierSchema),
    container: Type.Optional(ContainerSchema),
    environment: Type.Optional(EnvironmentSchema),
    ignoreExitStatus: Type.Optional(
      Type.Boolean({
        description:
          'Normally, a non-zero exit status causes the Task to fail. This flag allows execution of other Runnables to continue instead.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels for this Runnable.' }),
    ),
    script: Type.Optional(ScriptSchema),
    timeout: Type.Optional(Type.String({ description: 'Timeout for this Runnable.' })),
  },
  {
    ref: 'Runnable',
    description:
      'Runnable describes instructions for executing a specific script or container as part of a Task.',
  },
)

export type Runnable = Static<typeof RunnableSchema>

export const GCSSchema = Type.Object(
  {
    remotePath: Type.Optional(
      Type.String({
        description:
          'Remote path, either a bucket name or a subdirectory of a bucket, e.g.: bucket_name, bucket_name/subdirectory/',
      }),
    ),
  },
  { ref: 'GCS', description: 'Represents a Google Cloud Storage volume.' },
)

export type GCS = Static<typeof GCSSchema>

export const NFSSchema = Type.Object(
  {
    remotePath: Type.Optional(
      Type.String({ description: 'Remote source path exported from the NFS, e.g., "/share".' }),
    ),
    server: Type.Optional(Type.String({ description: 'The IP address of the NFS.' })),
  },
  { ref: 'NFS', description: 'Represents an NFS volume.' },
)

export type NFS = Static<typeof NFSSchema>

export const VolumeSchema = Type.Object(
  {
    deviceName: Type.Optional(
      Type.String({
        description:
          'Device name of an attached disk volume, which should align with a device_name specified by job.allocation_policy.instances[0].policy.disks[i].device_name or defined by the given instance template in job.allocation_policy.instances[0].instance_template.',
      }),
    ),
    gcs: Type.Optional(GCSSchema),
    mountOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For Google Cloud Storage (GCS), mount options are the options supported by the gcsfuse tool (https://github.com/GoogleCloudPlatform/gcsfuse). For existing persistent disks, mount options provided by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html) except writing are supported. This is due to restrictions of multi-writer mode (https://cloud.google.com/compute/docs/disks/sharing-disks-between-vms). For other attached disks and Network File System (NFS), mount options are these supported by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html).',
      }),
    ),
    mountPath: Type.Optional(
      Type.String({ description: 'The mount path for the volume, e.g. /mnt/disks/share.' }),
    ),
    nfs: Type.Optional(NFSSchema),
  },
  {
    ref: 'Volume',
    description: 'Volume describes a volume and parameters for it to be mounted to a VM.',
  },
)

export type Volume = Static<typeof VolumeSchema>

export const TaskSpecSchema = Type.Object(
  {
    computeResource: Type.Optional(ComputeResourceSchema),
    environment: Type.Optional(EnvironmentSchema),
    environments: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Deprecated: please use environment(non-plural) instead.',
      }),
    ),
    lifecyclePolicies: Type.Optional(
      Type.Array(LifecyclePolicySchema, {
        description:
          'Lifecycle management schema when any task in a task group is failed. Currently we only support one lifecycle policy. When the lifecycle policy condition is met, the action in the policy will execute. If task execution result does not meet with the defined lifecycle policy, we consider it as the default policy. Default policy means if the exit code is 0, exit task. If task ends with non-zero exit code, retry the task with max_retry_count.',
      }),
    ),
    maxRetryCount: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of retries on failures. The default, 0, which means never retry. The valid value range is [0, 10].',
      }),
    ),
    maxRunDuration: Type.Optional(
      Type.String({
        description:
          'Maximum duration the task should run. The task will be killed and marked as FAILED if over this limit.',
      }),
    ),
    runnables: Type.Optional(
      Type.Array(RunnableSchema, {
        description:
          'The sequence of scripts or containers to run for this Task. Each Task using this TaskSpec executes its list of runnables in order. The Task succeeds if all of its runnables either exit with a zero status or any that exit with a non-zero status have the ignore_exit_status flag. Background runnables are killed automatically (if they have not already exited) a short time after all foreground runnables have completed. Even though this is likely to result in a non-zero exit status for the background runnable, these automatic kills are not treated as Task failures.',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(VolumeSchema, {
        description: 'Volumes to mount before running Tasks using this TaskSpec.',
      }),
    ),
  },
  { ref: 'TaskSpec', description: 'Spec of a task' },
)

export type TaskSpec = Static<typeof TaskSpecSchema>

export const AgentTaskSchema = Type.Object(
  {
    intendedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('INTENDED_STATE_UNSPECIFIED'),
          Type.Literal('ASSIGNED'),
          Type.Literal('CANCELLED'),
          Type.Literal('DELETED'),
        ],
        { description: 'The intended state of the task.' },
      ),
    ),
    reachedBarrier: Type.Optional(
      Type.String({
        description: "The highest barrier reached by all tasks in the task's TaskGroup.",
      }),
    ),
    spec: Type.Optional(TaskSpecSchema),
    status: Type.Optional(TaskStatusSchema),
    task: Type.Optional(Type.String({ description: 'Task name.' })),
    taskSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('TASK_SOURCE_UNSPECIFIED'),
          Type.Literal('BATCH_INTERNAL'),
          Type.Literal('USER'),
        ],
        { description: 'TaskSource represents the source of the task.' },
      ),
    ),
  },
  {
    ref: 'AgentTask',
    description:
      'TODO(b/182501497) The message needs to be redefined when the Agent API server updates data in storage per the backend design.',
  },
)

export type AgentTask = Static<typeof AgentTaskSchema>

export const AgentTimingInfoSchema = Type.Object(
  {
    agentStartupTime: Type.Optional(Type.String({ description: 'Agent startup time' })),
    bootTime: Type.Optional(Type.String({ description: 'Boot timestamp of the VM OS' })),
    scriptStartupTime: Type.Optional(
      Type.String({ description: 'Startup time of the Batch VM script.' }),
    ),
  },
  { ref: 'AgentTimingInfo', description: 'VM timing information' },
)

export type AgentTimingInfo = Static<typeof AgentTimingInfoSchema>

export const DiskSchema = Type.Object(
  {
    diskInterface: Type.Optional(
      Type.String({
        description:
          'Local SSDs are available through both "SCSI" and "NVMe" interfaces. If not indicated, "NVMe" will be the default one for local ssds. We only support "SCSI" for persistent disks now.',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Name of a public or custom image used as the data source. For example, the following are all valid URLs: * Specify the image by its family name: projects/{project}/global/images/family/{image_family} * Specify the image version: projects/{project}/global/images/{image_version} You can also use Batch customized image in short names. The following image values are supported for a boot disk: * "batch-debian": use Batch Debian images. * "batch-centos": use Batch CentOS images. * "batch-cos": use Batch Container-Optimized images.',
      }),
    ),
    sizeGb: Type.Optional(
      Type.String({
        description:
          "Disk size in GB. For persistent disk, this field is ignored if `data_source` is `image` or `snapshot`. For local SSD, size_gb should be a multiple of 375GB, otherwise, the final size will be the next greater multiple of 375 GB. For boot disk, Batch will calculate the boot disk size based on source image and task requirements if you do not speicify the size. If both this field and the boot_disk_mib field in task spec's compute_resource are defined, Batch will only honor this field.",
      }),
    ),
    snapshot: Type.Optional(
      Type.String({
        description:
          'Name of a snapshot used as the data source. Snapshot is not supported as boot disk now.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Disk type as shown in `gcloud compute disk-types list`. For example, local SSD uses type "local-ssd". Persistent disks and boot disks use "pd-balanced", "pd-extreme", "pd-ssd" or "pd-standard".',
      }),
    ),
  },
  {
    ref: 'Disk',
    description:
      'A new persistent disk or a local ssd. A VM can only have one local SSD setting but multiple local SSD partitions. See https://cloud.google.com/compute/docs/disks#pdspecs and https://cloud.google.com/compute/docs/disks#localssds.',
  },
)

export type Disk = Static<typeof DiskSchema>

export const AttachedDiskSchema = Type.Object(
  {
    deviceName: Type.Optional(
      Type.String({
        description:
          'Device name that the guest operating system will see. It is used by Runnable.volumes field to mount disks. So please specify the device_name if you want Batch to help mount the disk, and it should match the device_name field in volumes.',
      }),
    ),
    existingDisk: Type.Optional(Type.String({ description: 'Name of an existing PD.' })),
    newDisk: Type.Optional(DiskSchema),
  },
  {
    ref: 'AttachedDisk',
    description:
      'A new or an existing persistent disk (PD) or a local ssd attached to a VM instance.',
  },
)

export type AttachedDisk = Static<typeof AttachedDiskSchema>

export const InstancePolicySchema = Type.Object(
  {
    accelerators: Type.Optional(
      Type.Array(AcceleratorSchema, {
        description: 'The accelerators attached to each VM instance.',
      }),
    ),
    bootDisk: Type.Optional(DiskSchema),
    disks: Type.Optional(
      Type.Array(AttachedDiskSchema, {
        description:
          'Non-boot disks to be attached for each VM created by this InstancePolicy. New disks will be deleted when the VM is deleted.',
      }),
    ),
    machineType: Type.Optional(Type.String({ description: 'The Compute Engine machine type.' })),
    minCpuPlatform: Type.Optional(
      Type.String({
        description:
          'The minimum CPU platform. See https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform. Not yet implemented.',
      }),
    ),
    provisioningModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROVISIONING_MODEL_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('SPOT'),
          Type.Literal('PREEMPTIBLE'),
        ],
        { description: 'The provisioning model.' },
      ),
    ),
  },
  {
    ref: 'InstancePolicy',
    description:
      'InstancePolicy describes an instance type and resources attached to each VM created by this InstancePolicy.',
  },
)

export type InstancePolicy = Static<typeof InstancePolicySchema>

export const InstancePolicyOrTemplateSchema = Type.Object(
  {
    installGpuDrivers: Type.Optional(
      Type.Boolean({
        description:
          'Set this field true if users want Batch to help fetch drivers from a third party location and install them for GPUs specified in policy.accelerators or instance_template on their behalf. Default is false.',
      }),
    ),
    instanceTemplate: Type.Optional(
      Type.String({
        description:
          "Name of an instance template used to create VMs. Named the field as 'instance_template' instead of 'template' to avoid c++ keyword conflict.",
      }),
    ),
    policy: Type.Optional(InstancePolicySchema),
  },
  {
    ref: 'InstancePolicyOrTemplate',
    description: 'Either an InstancePolicy or an instance template.',
  },
)

export type InstancePolicyOrTemplate = Static<typeof InstancePolicyOrTemplateSchema>

export const LocationPolicySchema = Type.Object(
  {
    allowedLocations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of allowed location names represented by internal URLs. Each location can be a region or a zone. Only one region or multiple zones in one region is supported now. For example, ["regions/us-central1"] allow VMs in any zones in region us-central1. ["zones/us-central1-a", "zones/us-central1-c"] only allow VMs in zones us-central1-a and us-central1-c. All locations end up in different regions would cause errors. For example, ["regions/us-central1", "zones/us-central1-a", "zones/us-central1-b", "zones/us-west1-a"] contains 2 regions "us-central1" and "us-west1". An error is expected in this case.',
      }),
    ),
  },
  { ref: 'LocationPolicy' },
)

export type LocationPolicy = Static<typeof LocationPolicySchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    network: Type.Optional(
      Type.String({
        description:
          'The URL of an existing network resource. You can specify the network as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} * projects/{project}/global/networks/{network} * global/networks/{network}',
      }),
    ),
    noExternalIpAddress: Type.Optional(
      Type.Boolean({
        description:
          'Default is false (with an external IP address). Required if no external public IP address is attached to the VM. If no external public IP address, additional configuration is required to allow the VM to access Google Services. See https://cloud.google.com/vpc/docs/configure-private-google-access and https://cloud.google.com/nat/docs/gce-example#create-nat for more information.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'The URL of an existing subnetwork resource in the network. You can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetwork} * projects/{project}/regions/{region}/subnetworks/{subnetwork} * regions/{region}/subnetworks/{subnetwork}',
      }),
    ),
  },
  { ref: 'NetworkInterface', description: 'A network interface.' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkPolicySchema = Type.Object(
  {
    networkInterfaces: Type.Optional(
      Type.Array(NetworkInterfaceSchema, { description: 'Network configurations.' }),
    ),
  },
  {
    ref: 'NetworkPolicy',
    description: 'NetworkPolicy describes VM instance network configurations.',
  },
)

export type NetworkPolicy = Static<typeof NetworkPolicySchema>

export const PlacementPolicySchema = Type.Object(
  {
    collocation: Type.Optional(
      Type.String({
        description:
          'UNSPECIFIED vs. COLLOCATED (default UNSPECIFIED). Use COLLOCATED when you want VMs to be located close to each other for low network latency between the VMs. No placement policy will be generated when collocation is UNSPECIFIED.',
      }),
    ),
    maxDistance: Type.Optional(
      Type.String({
        description:
          'When specified, causes the job to fail if more than max_distance logical switches are required between VMs. Batch uses the most compact possible placement of VMs even when max_distance is not specified. An explicit max_distance makes that level of compactness a strict requirement. Not yet implemented',
      }),
    ),
  },
  {
    ref: 'PlacementPolicy',
    description:
      'PlacementPolicy describes a group placement policy for the VMs controlled by this AllocationPolicy.',
  },
)

export type PlacementPolicy = Static<typeof PlacementPolicySchema>

export const ServiceAccountSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used. If instance template is being used, the service account has to be specified in the instance template and it has to match the email field here.',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
      }),
    ),
  },
  {
    ref: 'ServiceAccount',
    description: 'Carries information about a Google Cloud service account.',
  },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const AllocationPolicySchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(InstancePolicyOrTemplateSchema, {
        description:
          'Describe instances that can be created by this AllocationPolicy. Only instances[0] is supported now.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels applied to all VM instances and other resources created by AllocationPolicy. Labels could be user provided or system generated. You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
      }),
    ),
    location: Type.Optional(LocationPolicySchema),
    network: Type.Optional(NetworkPolicySchema),
    placement: Type.Optional(PlacementPolicySchema),
    serviceAccount: Type.Optional(ServiceAccountSchema),
  },
  {
    ref: 'AllocationPolicy',
    description:
      "A Job's resource allocation policy describes when, where, and how compute resources should be allocated for the Job.",
  },
)

export type AllocationPolicy = Static<typeof AllocationPolicySchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const InstanceStatusSchema = Type.Object(
  {
    bootDisk: Type.Optional(DiskSchema),
    machineType: Type.Optional(Type.String({ description: 'The Compute Engine machine type.' })),
    provisioningModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROVISIONING_MODEL_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('SPOT'),
          Type.Literal('PREEMPTIBLE'),
        ],
        { description: 'The VM instance provisioning model.' },
      ),
    ),
    taskPack: Type.Optional(
      Type.String({
        description: 'The max number of tasks can be assigned to this instance type.',
      }),
    ),
  },
  { ref: 'InstanceStatus', description: 'VM instance status.' },
)

export type InstanceStatus = Static<typeof InstanceStatusSchema>

export const LogsPolicySchema = Type.Object(
  {
    destination: Type.Optional(
      Type.Union(
        [
          Type.Literal('DESTINATION_UNSPECIFIED'),
          Type.Literal('CLOUD_LOGGING'),
          Type.Literal('PATH'),
        ],
        { description: 'Where logs should be saved.' },
      ),
    ),
    logsPath: Type.Optional(
      Type.String({
        description:
          'The path to which logs are saved when the destination = PATH. This can be a local file path on the VM, or under the mount point of a Persistent Disk or Filestore, or a Cloud Storage path.',
      }),
    ),
  },
  {
    ref: 'LogsPolicy',
    description:
      "LogsPolicy describes how outputs from a Job's Tasks (stdout/stderr) will be preserved.",
  },
)

export type LogsPolicy = Static<typeof LogsPolicySchema>

export const MessageSchema = Type.Object(
  {
    newJobState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('QUEUED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETION_IN_PROGRESS'),
        ],
        { description: 'The new job state.' },
      ),
    ),
    newTaskState: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('ASSIGNED'),
          Type.Literal('RUNNING'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('UNEXECUTED'),
        ],
        { description: 'The new task state.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('JOB_STATE_CHANGED'),
          Type.Literal('TASK_STATE_CHANGED'),
        ],
        { description: 'The message type.' },
      ),
    ),
  },
  {
    ref: 'Message',
    description:
      'Message details. Describe the attribute that a message should have. Without specified message attributes, no message will be sent by default.',
  },
)

export type Message = Static<typeof MessageSchema>

export const JobNotificationSchema = Type.Object(
  {
    message: Type.Optional(MessageSchema),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          'The Pub/Sub topic where notifications like the job state changes will be published. This topic exist in the same project as the job and billings will be charged to this project. If not specified, no Pub/Sub messages will be sent. Topic format: `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { ref: 'JobNotification', description: 'Notification configurations.' },
)

export type JobNotification = Static<typeof JobNotificationSchema>

export const TaskGroupStatusSchema = Type.Object(
  {
    counts: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Count of task in each state in the TaskGroup. The map key is task state name.',
      }),
    ),
    instances: Type.Optional(
      Type.Array(InstanceStatusSchema, {
        description: 'Status of instances allocated for the TaskGroup.',
      }),
    ),
  },
  { ref: 'TaskGroupStatus', description: 'Aggregated task status for a TaskGroup.' },
)

export type TaskGroupStatus = Static<typeof TaskGroupStatusSchema>

export const JobStatusSchema = Type.Object(
  {
    runDuration: Type.Optional(
      Type.String({ description: 'The duration of time that the Job spent in status RUNNING.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('QUEUED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('RUNNING'),
          Type.Literal('SUCCEEDED'),
          Type.Literal('FAILED'),
          Type.Literal('DELETION_IN_PROGRESS'),
        ],
        { description: 'Job state' },
      ),
    ),
    statusEvents: Type.Optional(
      Type.Array(StatusEventSchema, { description: 'Job status events' }),
    ),
    taskGroups: Type.Optional(
      Type.Record(Type.String(), TaskGroupStatusSchema, {
        description:
          'Aggregated task status for each TaskGroup in the Job. The map key is TaskGroup ID.',
      }),
    ),
  },
  { ref: 'JobStatus', description: 'Job status.' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const TaskGroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. TaskGroup name. The system generates this field based on parent Job name. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01".',
        readOnly: true,
      }),
    ),
    parallelism: Type.Optional(
      Type.String({
        description:
          'Max number of tasks that can run in parallel. Default to min(task_count, 1000). Field parallelism must be 1 if the scheduling_policy is IN_ORDER.',
      }),
    ),
    permissiveSsh: Type.Optional(
      Type.Boolean({
        description:
          'When true, Batch will configure SSH to allow passwordless login between VMs running the Batch tasks in the same TaskGroup.',
      }),
    ),
    requireHostsFile: Type.Optional(
      Type.Boolean({
        description:
          'When true, Batch will populate a file with a list of all VMs assigned to the TaskGroup and set the BATCH_HOSTS_FILE environment variable to the path of that file. Defaults to false.',
      }),
    ),
    taskCount: Type.Optional(
      Type.String({ description: 'Number of Tasks in the TaskGroup. Default is 1.' }),
    ),
    taskCountPerNode: Type.Optional(
      Type.String({
        description:
          'Max number of tasks that can be run on a VM at the same time. If not specified, the system will decide a value based on available compute resources on a VM and task requirements.',
      }),
    ),
    taskEnvironments: Type.Optional(
      Type.Array(EnvironmentSchema, {
        description:
          "An array of environment variable mappings, which are passed to Tasks with matching indices. If task_environments is used then task_count should not be specified in the request (and will be ignored). Task count will be the length of task_environments. Tasks get a BATCH_TASK_INDEX and BATCH_TASK_COUNT environment variable, in addition to any environment variables set in task_environments, specifying the number of Tasks in the Task's parent TaskGroup, and the specific Task's index in the TaskGroup (0 through BATCH_TASK_COUNT - 1). task_environments supports up to 200 entries.",
      }),
    ),
    taskSpec: Type.Optional(TaskSpecSchema),
  },
  {
    ref: 'TaskGroup',
    description:
      'A TaskGroup contains one or multiple Tasks that share the same Runnable but with different runtime parameters.',
  },
)

export type TaskGroup = Static<typeof TaskGroupSchema>

export const JobSchema = Type.Object(
  {
    allocationPolicy: Type.Optional(AllocationPolicySchema),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. When the Job was created.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels for the Job. Labels could be user provided or system generated. For example, "labels": { "department": "finance", "environment": "test" } You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
      }),
    ),
    logsPolicy: Type.Optional(LogsPolicySchema),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".',
        readOnly: true,
      }),
    ),
    notifications: Type.Optional(
      Type.Array(JobNotificationSchema, { description: 'Notification configurations.' }),
    ),
    priority: Type.Optional(
      Type.String({
        description:
          'Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.',
      }),
    ),
    status: Type.Optional(JobStatusSchema),
    taskGroups: Type.Optional(
      Type.Array(TaskGroupSchema, {
        description: 'Required. TaskGroups in the Job. Only one TaskGroup is supported now.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'Output only. A system generated unique ID (in UUID4 format) for the Job.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The last time the Job was updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Job', description: 'The Cloud Batch Job description.' },
)

export type Job = Static<typeof JobSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(Type.Array(JobSchema, { description: 'Jobs.' })),
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListJobsResponse', description: 'ListJob Response.' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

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

export const TaskSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Task name. The name is generated from the parent TaskGroup name and \'id\' field. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01/tasks/task01".',
      }),
    ),
    status: Type.Optional(TaskStatusSchema),
  },
  { ref: 'Task', description: 'A Cloud Batch task.' },
)

export type Task = Static<typeof TaskSchema>

export const ListTasksResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(Type.String({ description: 'Next page token.' })),
    tasks: Type.Optional(Type.Array(TaskSchema, { description: 'Tasks.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListTasksResponse', description: 'ListTasks Response.' },
)

export type ListTasksResponse = Static<typeof ListTasksResponseSchema>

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

export const ReportAgentStateRequestSchema = Type.Object(
  {
    agentInfo: Type.Optional(AgentInfoSchema),
    agentTimingInfo: Type.Optional(AgentTimingInfoSchema),
    metadata: Type.Optional(AgentMetadataSchema),
  },
  {
    ref: 'ReportAgentStateRequest',
    description:
      "Request to report agent's state. The Request itself implies the agent is healthy.",
  },
)

export type ReportAgentStateRequest = Static<typeof ReportAgentStateRequestSchema>

export const ReportAgentStateResponseSchema = Type.Object(
  {
    defaultReportInterval: Type.Optional(
      Type.String({ description: 'Default report interval override' }),
    ),
    minReportInterval: Type.Optional(
      Type.String({ description: 'Minimum report interval override' }),
    ),
    tasks: Type.Optional(
      Type.Array(AgentTaskSchema, { description: 'Tasks assigned to the agent' }),
    ),
  },
  { ref: 'ReportAgentStateResponse', description: 'Response to ReportAgentStateRequest.' },
)

export type ReportAgentStateResponse = Static<typeof ReportAgentStateResponseSchema>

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
