import { t } from 'elysia'

export const AcceleratorSchema = t.Object(
  {
    count: t.Optional(t.String({ description: 'The number of accelerators of this type.' })),
    installGpuDrivers: t.Optional(
      t.Boolean({
        description: 'Deprecated: please use instances[0].install_gpu_drivers instead.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The accelerator type. For example, "nvidia-tesla-t4". See `gcloud compute accelerator-types list`.',
      }),
    ),
  },
  { description: 'Accelerator describes Compute Engine accelerators to be attached to the VM.' },
)

export const ActionConditionSchema = t.Object(
  {
    exitCodes: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'Exit codes of a task execution. If there are more than 1 exit codes, when task executes with any of the exit code in the list, the condition is met and the action will be executed.',
      }),
    ),
  },
  { description: 'Conditions for actions to deal with task failures.' },
)

export const TaskExecutionSchema = t.Object(
  {
    exitCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'When task is completed as the status of FAILED or SUCCEEDED, exit code is for one task execution result, default is 0 as success.',
      }),
    ),
  },
  {
    description:
      'This Task Execution field includes detail information for task execution procedures, based on StatusEvent types.',
  },
)

export const StatusEventSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the event.' })),
    eventTime: t.Optional(t.String({ description: 'The time this event occurred.' })),
    taskExecution: t.Optional(TaskExecutionSchema),
    taskState: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'ASSIGNED',
          'RUNNING',
          'FAILED',
          'SUCCEEDED',
          'UNEXECUTED',
        ],
        { description: 'Task State', default: undefined },
      ),
    ),
    type: t.Optional(t.String({ description: 'Type of the event.' })),
  },
  { description: 'Status event' },
)

export const TaskStatusSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'ASSIGNED',
          'RUNNING',
          'FAILED',
          'SUCCEEDED',
          'UNEXECUTED',
        ],
        { description: 'Task state', default: undefined },
      ),
    ),
    statusEvents: t.Optional(
      t.Array(StatusEventSchema, { description: 'Detailed info about why the state is reached.' }),
    ),
  },
  { description: 'Status of a task' },
)

export const AgentTaskInfoSchema = t.Object(
  {
    runnable: t.Optional(
      t.String({
        description:
          'The highest index of a runnable started by the agent for this task. The runnables are indexed from 1. Value 0 is undefined.',
      }),
    ),
    taskId: t.Optional(t.String({ description: 'ID of the Task' })),
    taskStatus: t.Optional(TaskStatusSchema),
  },
  { description: 'Task Info' },
)

export const AgentInfoSchema = t.Object(
  {
    jobId: t.Optional(t.String({ description: 'The assigned Job ID' })),
    reportTime: t.Optional(t.String({ description: 'When the AgentInfo is generated.' })),
    state: t.Optional(
      t.UnionEnum(['AGENT_STATE_UNSPECIFIED', 'AGENT_STARTING', 'AGENT_RUNNING', 'AGENT_STOPPED'], {
        description: 'Agent state.',
        default: undefined,
      }),
    ),
    taskGroupId: t.Optional(t.String({ description: 'The assigned task group ID.' })),
    tasks: t.Optional(t.Array(AgentTaskInfoSchema, { description: 'Task Info.' })),
  },
  { description: 'VM Agent Info.' },
)

export const AgentMetadataSchema = t.Object(
  {
    creationTime: t.Optional(
      t.String({ description: 'When the VM agent started. Use agent_startup_time instead.' }),
    ),
    creator: t.Optional(
      t.String({
        description:
          'Full name of the entity that created this vm. For MIG, this path is: projects/{project}/regions/{region}/InstanceGroupManagers/{igm} The value is retrieved from the vm metadata key of "created-by".',
      }),
    ),
    imageVersion: t.Optional(
      t.String({ description: 'image version for the VM that this agent is installed on.' }),
    ),
    instance: t.Optional(t.String({ description: 'GCP instance name (go/instance-name).' })),
    instanceId: t.Optional(t.String({ description: 'GCP instance ID (go/instance-id).' })),
    instancePreemptionNoticeReceived: t.Optional(
      t.Boolean({ description: 'If the GCP instance has received preemption notice.' }),
    ),
    osRelease: t.Optional(
      t.Record(t.String(), t.String(), { description: 'parsed contents of /etc/os-release' }),
    ),
    version: t.Optional(t.String({ description: 'agent binary version running on VM' })),
    zone: t.Optional(t.String({ description: 'Agent zone.' })),
  },
  { description: 'VM Agent Metadata.' },
)

export const ComputeResourceSchema = t.Object(
  {
    bootDiskMib: t.Optional(
      t.String({ description: 'Extra boot disk size in MiB for each task.' }),
    ),
    cpuMilli: t.Optional(t.String({ description: 'The milliCPU count.' })),
    memoryMib: t.Optional(t.String({ description: 'Memory in MiB.' })),
  },
  { description: 'Compute resource requirements' },
)

export const KMSEnvMapSchema = t.Object({
  cipherText: t.Optional(
    t.String({ description: 'The value of the cipherText response from the `encrypt` method.' }),
  ),
  keyName: t.Optional(
    t.String({
      description: 'The name of the KMS key that will be used to decrypt the cipher text.',
    }),
  ),
})

export const EnvironmentSchema = t.Object(
  {
    encryptedVariables: t.Optional(KMSEnvMapSchema),
    secretVariables: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map of environment variable names to Secret Manager secret names. The VM will access the named secrets to set the value of each environment variable.',
      }),
    ),
    variables: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of environment variable names to values.',
      }),
    ),
  },
  {
    description:
      'An Environment describes a collection of environment variables to set when executing Tasks.',
  },
)

export const LifecyclePolicySchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['ACTION_UNSPECIFIED', 'RETRY_TASK', 'FAIL_TASK'], {
        description:
          'Action to execute when ActionCondition is true. When RETRY_TASK is specified, we will retry failed tasks if we notice any exit code match and fail tasks if no match is found. Likewise, when FAIL_TASK is specified, we will fail tasks if we notice any exit code match and retry tasks if no match is found.',
        default: undefined,
      }),
    ),
    actionCondition: t.Optional(ActionConditionSchema),
  },
  {
    description:
      'LifecyclePolicy describes how to deal with task failures based on different conditions.',
  },
)

export const BarrierSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Barriers are identified by their index in runnable list. Names are not required, but if present should be an identifier.',
      }),
    ),
  },
  { description: 'Barrier runnable blocks until all tasks in a taskgroup reach it.' },
)

export const ContainerSchema = t.Object(
  {
    blockExternalNetwork: t.Optional(
      t.Boolean({
        description:
          'If set to true, external network access to and from container will be blocked, containers that are with block_external_network as true can still communicate with each other, network cannot be specified in the `container.options` field.',
      }),
    ),
    commands: t.Optional(
      t.Array(t.String(), {
        description:
          'Overrides the `CMD` specified in the container. If there is an ENTRYPOINT (either in the container image or with the entrypoint field below) then commands are appended as arguments to the ENTRYPOINT.',
      }),
    ),
    entrypoint: t.Optional(
      t.String({ description: 'Overrides the `ENTRYPOINT` specified in the container.' }),
    ),
    imageUri: t.Optional(t.String({ description: 'The URI to pull the container image from.' })),
    options: t.Optional(
      t.String({
        description:
          'Arbitrary additional options to include in the "docker run" command when running this container, e.g. "--network host".',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Optional password for logging in to a docker registry. If password matches `projects/*/secrets/*/versions/*` then Batch will read the password from the Secret Manager;',
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'Optional username for logging in to a docker registry. If username matches `projects/*/secrets/*/versions/*` then Batch will read the username from the Secret Manager.',
      }),
    ),
    volumes: t.Optional(
      t.Array(t.String(), {
        description:
          "Volumes to mount (bind mount) from the host machine files or directories into the container, formatted to match docker run's --volume option, e.g. /foo:/bar, or /foo:/bar:ro",
      }),
    ),
  },
  { description: 'Container runnable.' },
)

export const ScriptSchema = t.Object(
  {
    path: t.Optional(
      t.String({
        description:
          'Script file path on the host VM. To specify an interpreter, please add a `#!`(also known as [shebang line](https://en.wikipedia.org/wiki/Shebang_(Unix))) as the first line of the file.(For example, to execute the script using bash, `#!/bin/bash` should be the first line of the file. To execute the script using`Python3`, `#!/usr/bin/env python3` should be the first line of the file.) Otherwise, the file will by default be excuted by `/bin/sh`.',
      }),
    ),
    text: t.Optional(
      t.String({
        description:
          'Shell script text. To specify an interpreter, please add a `#!\\n` at the beginning of the text.(For example, to execute the script using bash, `#!/bin/bash\\n` should be added. To execute the script using`Python3`, `#!/usr/bin/env python3\\n` should be added.) Otherwise, the script will by default be excuted by `/bin/sh`.',
      }),
    ),
  },
  { description: 'Script runnable.' },
)

export const RunnableSchema = t.Object(
  {
    alwaysRun: t.Optional(
      t.Boolean({
        description:
          "By default, after a Runnable fails, no further Runnable are executed. This flag indicates that this Runnable must be run even if the Task has already failed. This is useful for Runnables that copy output files off of the VM or for debugging. The always_run flag does not override the Task's overall max_run_duration. If the max_run_duration has expired then no further Runnables will execute, not even always_run Runnables.",
      }),
    ),
    background: t.Optional(
      t.Boolean({
        description:
          'This flag allows a Runnable to continue running in the background while the Task executes subsequent Runnables. This is useful to provide services to other Runnables (or to provide debugging support tools like SSH servers).',
      }),
    ),
    barrier: t.Optional(BarrierSchema),
    container: t.Optional(ContainerSchema),
    environment: t.Optional(EnvironmentSchema),
    ignoreExitStatus: t.Optional(
      t.Boolean({
        description:
          'Normally, a non-zero exit status causes the Task to fail. This flag allows execution of other Runnables to continue instead.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels for this Runnable.' }),
    ),
    script: t.Optional(ScriptSchema),
    timeout: t.Optional(t.String({ description: 'Timeout for this Runnable.' })),
  },
  {
    description:
      'Runnable describes instructions for executing a specific script or container as part of a Task.',
  },
)

export const GCSSchema = t.Object(
  {
    remotePath: t.Optional(
      t.String({
        description:
          'Remote path, either a bucket name or a subdirectory of a bucket, e.g.: bucket_name, bucket_name/subdirectory/',
      }),
    ),
  },
  { description: 'Represents a Google Cloud Storage volume.' },
)

export const NFSSchema = t.Object(
  {
    remotePath: t.Optional(
      t.String({ description: 'Remote source path exported from the NFS, e.g., "/share".' }),
    ),
    server: t.Optional(t.String({ description: 'The IP address of the NFS.' })),
  },
  { description: 'Represents an NFS volume.' },
)

export const VolumeSchema = t.Object(
  {
    deviceName: t.Optional(
      t.String({
        description:
          'Device name of an attached disk volume, which should align with a device_name specified by job.allocation_policy.instances[0].policy.disks[i].device_name or defined by the given instance template in job.allocation_policy.instances[0].instance_template.',
      }),
    ),
    gcs: t.Optional(GCSSchema),
    mountOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'For Google Cloud Storage (GCS), mount options are the options supported by the gcsfuse tool (https://github.com/GoogleCloudPlatform/gcsfuse). For existing persistent disks, mount options provided by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html) except writing are supported. This is due to restrictions of multi-writer mode (https://cloud.google.com/compute/docs/disks/sharing-disks-between-vms). For other attached disks and Network File System (NFS), mount options are these supported by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html).',
      }),
    ),
    mountPath: t.Optional(
      t.String({ description: 'The mount path for the volume, e.g. /mnt/disks/share.' }),
    ),
    nfs: t.Optional(NFSSchema),
  },
  { description: 'Volume describes a volume and parameters for it to be mounted to a VM.' },
)

export const TaskSpecSchema = t.Object(
  {
    computeResource: t.Optional(ComputeResourceSchema),
    environment: t.Optional(EnvironmentSchema),
    environments: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Deprecated: please use environment(non-plural) instead.',
      }),
    ),
    lifecyclePolicies: t.Optional(
      t.Array(LifecyclePolicySchema, {
        description:
          'Lifecycle management schema when any task in a task group is failed. Currently we only support one lifecycle policy. When the lifecycle policy condition is met, the action in the policy will execute. If task execution result does not meet with the defined lifecycle policy, we consider it as the default policy. Default policy means if the exit code is 0, exit task. If task ends with non-zero exit code, retry the task with max_retry_count.',
      }),
    ),
    maxRetryCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of retries on failures. The default, 0, which means never retry. The valid value range is [0, 10].',
      }),
    ),
    maxRunDuration: t.Optional(
      t.String({
        description:
          'Maximum duration the task should run. The task will be killed and marked as FAILED if over this limit.',
      }),
    ),
    runnables: t.Optional(
      t.Array(RunnableSchema, {
        description:
          'The sequence of scripts or containers to run for this Task. Each Task using this TaskSpec executes its list of runnables in order. The Task succeeds if all of its runnables either exit with a zero status or any that exit with a non-zero status have the ignore_exit_status flag. Background runnables are killed automatically (if they have not already exited) a short time after all foreground runnables have completed. Even though this is likely to result in a non-zero exit status for the background runnable, these automatic kills are not treated as Task failures.',
      }),
    ),
    volumes: t.Optional(
      t.Array(VolumeSchema, {
        description: 'Volumes to mount before running Tasks using this TaskSpec.',
      }),
    ),
  },
  { description: 'Spec of a task' },
)

export const AgentTaskSchema = t.Object(
  {
    intendedState: t.Optional(
      t.UnionEnum(['INTENDED_STATE_UNSPECIFIED', 'ASSIGNED', 'CANCELLED', 'DELETED'], {
        description: 'The intended state of the task.',
        default: undefined,
      }),
    ),
    reachedBarrier: t.Optional(
      t.String({
        description: "The highest barrier reached by all tasks in the task's TaskGroup.",
      }),
    ),
    spec: t.Optional(TaskSpecSchema),
    status: t.Optional(TaskStatusSchema),
    task: t.Optional(t.String({ description: 'Task name.' })),
    taskSource: t.Optional(
      t.UnionEnum(['TASK_SOURCE_UNSPECIFIED', 'BATCH_INTERNAL', 'USER'], {
        description: 'TaskSource represents the source of the task.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'TODO(b/182501497) The message needs to be redefined when the Agent API server updates data in storage per the backend design.',
  },
)

export const AgentTimingInfoSchema = t.Object(
  {
    agentStartupTime: t.Optional(t.String({ description: 'Agent startup time' })),
    bootTime: t.Optional(t.String({ description: 'Boot timestamp of the VM OS' })),
    scriptStartupTime: t.Optional(
      t.String({ description: 'Startup time of the Batch VM script.' }),
    ),
  },
  { description: 'VM timing information' },
)

export const DiskSchema = t.Object(
  {
    diskInterface: t.Optional(
      t.String({
        description:
          'Local SSDs are available through both "SCSI" and "NVMe" interfaces. If not indicated, "NVMe" will be the default one for local ssds. We only support "SCSI" for persistent disks now.',
      }),
    ),
    image: t.Optional(
      t.String({
        description:
          'Name of a public or custom image used as the data source. For example, the following are all valid URLs: * Specify the image by its family name: projects/{project}/global/images/family/{image_family} * Specify the image version: projects/{project}/global/images/{image_version} You can also use Batch customized image in short names. The following image values are supported for a boot disk: * "batch-debian": use Batch Debian images. * "batch-centos": use Batch CentOS images. * "batch-cos": use Batch Container-Optimized images.',
      }),
    ),
    sizeGb: t.Optional(
      t.String({
        description:
          "Disk size in GB. For persistent disk, this field is ignored if `data_source` is `image` or `snapshot`. For local SSD, size_gb should be a multiple of 375GB, otherwise, the final size will be the next greater multiple of 375 GB. For boot disk, Batch will calculate the boot disk size based on source image and task requirements if you do not speicify the size. If both this field and the boot_disk_mib field in task spec's compute_resource are defined, Batch will only honor this field.",
      }),
    ),
    snapshot: t.Optional(
      t.String({
        description:
          'Name of a snapshot used as the data source. Snapshot is not supported as boot disk now.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Disk type as shown in `gcloud compute disk-types list`. For example, local SSD uses type "local-ssd". Persistent disks and boot disks use "pd-balanced", "pd-extreme", "pd-ssd" or "pd-standard".',
      }),
    ),
  },
  {
    description:
      'A new persistent disk or a local ssd. A VM can only have one local SSD setting but multiple local SSD partitions. See https://cloud.google.com/compute/docs/disks#pdspecs and https://cloud.google.com/compute/docs/disks#localssds.',
  },
)

export const AttachedDiskSchema = t.Object(
  {
    deviceName: t.Optional(
      t.String({
        description:
          'Device name that the guest operating system will see. It is used by Runnable.volumes field to mount disks. So please specify the device_name if you want Batch to help mount the disk, and it should match the device_name field in volumes.',
      }),
    ),
    existingDisk: t.Optional(t.String({ description: 'Name of an existing PD.' })),
    newDisk: t.Optional(DiskSchema),
  },
  {
    description:
      'A new or an existing persistent disk (PD) or a local ssd attached to a VM instance.',
  },
)

export const InstancePolicySchema = t.Object(
  {
    accelerators: t.Optional(
      t.Array(AcceleratorSchema, { description: 'The accelerators attached to each VM instance.' }),
    ),
    bootDisk: t.Optional(DiskSchema),
    disks: t.Optional(
      t.Array(AttachedDiskSchema, {
        description:
          'Non-boot disks to be attached for each VM created by this InstancePolicy. New disks will be deleted when the VM is deleted.',
      }),
    ),
    machineType: t.Optional(t.String({ description: 'The Compute Engine machine type.' })),
    minCpuPlatform: t.Optional(
      t.String({
        description:
          'The minimum CPU platform. See https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform. Not yet implemented.',
      }),
    ),
    provisioningModel: t.Optional(
      t.UnionEnum(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE'], {
        description: 'The provisioning model.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'InstancePolicy describes an instance type and resources attached to each VM created by this InstancePolicy.',
  },
)

export const InstancePolicyOrTemplateSchema = t.Object(
  {
    installGpuDrivers: t.Optional(
      t.Boolean({
        description:
          'Set this field true if users want Batch to help fetch drivers from a third party location and install them for GPUs specified in policy.accelerators or instance_template on their behalf. Default is false.',
      }),
    ),
    instanceTemplate: t.Optional(
      t.String({
        description:
          "Name of an instance template used to create VMs. Named the field as 'instance_template' instead of 'template' to avoid c++ keyword conflict.",
      }),
    ),
    policy: t.Optional(InstancePolicySchema),
  },
  { description: 'Either an InstancePolicy or an instance template.' },
)

export const LocationPolicySchema = t.Object({
  allowedLocations: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of allowed location names represented by internal URLs. Each location can be a region or a zone. Only one region or multiple zones in one region is supported now. For example, ["regions/us-central1"] allow VMs in any zones in region us-central1. ["zones/us-central1-a", "zones/us-central1-c"] only allow VMs in zones us-central1-a and us-central1-c. All locations end up in different regions would cause errors. For example, ["regions/us-central1", "zones/us-central1-a", "zones/us-central1-b", "zones/us-west1-a"] contains 2 regions "us-central1" and "us-west1". An error is expected in this case.',
    }),
  ),
})

export const NetworkInterfaceSchema = t.Object(
  {
    network: t.Optional(
      t.String({
        description:
          'The URL of an existing network resource. You can specify the network as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} * projects/{project}/global/networks/{network} * global/networks/{network}',
      }),
    ),
    noExternalIpAddress: t.Optional(
      t.Boolean({
        description:
          'Default is false (with an external IP address). Required if no external public IP address is attached to the VM. If no external public IP address, additional configuration is required to allow the VM to access Google Services. See https://cloud.google.com/vpc/docs/configure-private-google-access and https://cloud.google.com/nat/docs/gce-example#create-nat for more information.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'The URL of an existing subnetwork resource in the network. You can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetwork} * projects/{project}/regions/{region}/subnetworks/{subnetwork} * regions/{region}/subnetworks/{subnetwork}',
      }),
    ),
  },
  { description: 'A network interface.' },
)

export const NetworkPolicySchema = t.Object(
  {
    networkInterfaces: t.Optional(
      t.Array(NetworkInterfaceSchema, { description: 'Network configurations.' }),
    ),
  },
  { description: 'NetworkPolicy describes VM instance network configurations.' },
)

export const PlacementPolicySchema = t.Object(
  {
    collocation: t.Optional(
      t.String({
        description:
          'UNSPECIFIED vs. COLLOCATED (default UNSPECIFIED). Use COLLOCATED when you want VMs to be located close to each other for low network latency between the VMs. No placement policy will be generated when collocation is UNSPECIFIED.',
      }),
    ),
    maxDistance: t.Optional(
      t.String({
        description:
          'When specified, causes the job to fail if more than max_distance logical switches are required between VMs. Batch uses the most compact possible placement of VMs even when max_distance is not specified. An explicit max_distance makes that level of compactness a strict requirement. Not yet implemented',
      }),
    ),
  },
  {
    description:
      'PlacementPolicy describes a group placement policy for the VMs controlled by this AllocationPolicy.',
  },
)

export const ServiceAccountSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used. If instance template is being used, the service account has to be specified in the instance template and it has to match the email field here.',
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
      }),
    ),
  },
  { description: 'Carries information about a Google Cloud service account.' },
)

export const AllocationPolicySchema = t.Object(
  {
    instances: t.Optional(
      t.Array(InstancePolicyOrTemplateSchema, {
        description:
          'Describe instances that can be created by this AllocationPolicy. Only instances[0] is supported now.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels applied to all VM instances and other resources created by AllocationPolicy. Labels could be user provided or system generated. You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
      }),
    ),
    location: t.Optional(LocationPolicySchema),
    network: t.Optional(NetworkPolicySchema),
    placement: t.Optional(PlacementPolicySchema),
    serviceAccount: t.Optional(ServiceAccountSchema),
  },
  {
    description:
      "A Job's resource allocation policy describes when, where, and how compute resources should be allocated for the Job.",
  },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const InstanceStatusSchema = t.Object(
  {
    bootDisk: t.Optional(DiskSchema),
    machineType: t.Optional(t.String({ description: 'The Compute Engine machine type.' })),
    provisioningModel: t.Optional(
      t.UnionEnum(['PROVISIONING_MODEL_UNSPECIFIED', 'STANDARD', 'SPOT', 'PREEMPTIBLE'], {
        description: 'The VM instance provisioning model.',
        default: undefined,
      }),
    ),
    taskPack: t.Optional(
      t.String({ description: 'The max number of tasks can be assigned to this instance type.' }),
    ),
  },
  { description: 'VM instance status.' },
)

export const LogsPolicySchema = t.Object(
  {
    destination: t.Optional(
      t.UnionEnum(['DESTINATION_UNSPECIFIED', 'CLOUD_LOGGING', 'PATH'], {
        description: 'Where logs should be saved.',
        default: undefined,
      }),
    ),
    logsPath: t.Optional(
      t.String({
        description:
          'The path to which logs are saved when the destination = PATH. This can be a local file path on the VM, or under the mount point of a Persistent Disk or Filestore, or a Cloud Storage path.',
      }),
    ),
  },
  {
    description:
      "LogsPolicy describes how outputs from a Job's Tasks (stdout/stderr) will be preserved.",
  },
)

export const MessageSchema = t.Object(
  {
    newJobState: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'QUEUED',
          'SCHEDULED',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'DELETION_IN_PROGRESS',
        ],
        { description: 'The new job state.', default: undefined },
      ),
    ),
    newTaskState: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'PENDING',
          'ASSIGNED',
          'RUNNING',
          'FAILED',
          'SUCCEEDED',
          'UNEXECUTED',
        ],
        { description: 'The new task state.', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'JOB_STATE_CHANGED', 'TASK_STATE_CHANGED'], {
        description: 'The message type.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Message details. Describe the attribute that a message should have. Without specified message attributes, no message will be sent by default.',
  },
)

export const JobNotificationSchema = t.Object(
  {
    message: t.Optional(MessageSchema),
    pubsubTopic: t.Optional(
      t.String({
        description:
          'The Pub/Sub topic where notifications like the job state changes will be published. This topic exist in the same project as the job and billings will be charged to this project. If not specified, no Pub/Sub messages will be sent. Topic format: `projects/{project}/topics/{topic}`.',
      }),
    ),
  },
  { description: 'Notification configurations.' },
)

export const TaskGroupStatusSchema = t.Object(
  {
    counts: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Count of task in each state in the TaskGroup. The map key is task state name.',
      }),
    ),
    instances: t.Optional(
      t.Array(InstanceStatusSchema, {
        description: 'Status of instances allocated for the TaskGroup.',
      }),
    ),
  },
  { description: 'Aggregated task status for a TaskGroup.' },
)

export const JobStatusSchema = t.Object(
  {
    runDuration: t.Optional(
      t.String({ description: 'The duration of time that the Job spent in status RUNNING.' }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'QUEUED',
          'SCHEDULED',
          'RUNNING',
          'SUCCEEDED',
          'FAILED',
          'DELETION_IN_PROGRESS',
        ],
        { description: 'Job state', default: undefined },
      ),
    ),
    statusEvents: t.Optional(t.Array(StatusEventSchema, { description: 'Job status events' })),
    taskGroups: t.Optional(
      t.Record(t.String(), TaskGroupStatusSchema, {
        description:
          'Aggregated task status for each TaskGroup in the Job. The map key is TaskGroup ID.',
      }),
    ),
  },
  { description: 'Job status.' },
)

export const TaskGroupSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. TaskGroup name. The system generates this field based on parent Job name. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01".',
        readOnly: true,
      }),
    ),
    parallelism: t.Optional(
      t.String({
        description:
          'Max number of tasks that can run in parallel. Default to min(task_count, 1000). Field parallelism must be 1 if the scheduling_policy is IN_ORDER.',
      }),
    ),
    permissiveSsh: t.Optional(
      t.Boolean({
        description:
          'When true, Batch will configure SSH to allow passwordless login between VMs running the Batch tasks in the same TaskGroup.',
      }),
    ),
    requireHostsFile: t.Optional(
      t.Boolean({
        description:
          'When true, Batch will populate a file with a list of all VMs assigned to the TaskGroup and set the BATCH_HOSTS_FILE environment variable to the path of that file. Defaults to false.',
      }),
    ),
    taskCount: t.Optional(
      t.String({ description: 'Number of Tasks in the TaskGroup. Default is 1.' }),
    ),
    taskCountPerNode: t.Optional(
      t.String({
        description:
          'Max number of tasks that can be run on a VM at the same time. If not specified, the system will decide a value based on available compute resources on a VM and task requirements.',
      }),
    ),
    taskEnvironments: t.Optional(
      t.Array(EnvironmentSchema, {
        description:
          "An array of environment variable mappings, which are passed to Tasks with matching indices. If task_environments is used then task_count should not be specified in the request (and will be ignored). Task count will be the length of task_environments. Tasks get a BATCH_TASK_INDEX and BATCH_TASK_COUNT environment variable, in addition to any environment variables set in task_environments, specifying the number of Tasks in the Task's parent TaskGroup, and the specific Task's index in the TaskGroup (0 through BATCH_TASK_COUNT - 1). task_environments supports up to 200 entries.",
      }),
    ),
    taskSpec: t.Optional(TaskSpecSchema),
  },
  {
    description:
      'A TaskGroup contains one or multiple Tasks that share the same Runnable but with different runtime parameters.',
  },
)

export const JobSchema = t.Object(
  {
    allocationPolicy: t.Optional(AllocationPolicySchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. When the Job was created.', readOnly: true }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Labels for the Job. Labels could be user provided or system generated. For example, "labels": { "department": "finance", "environment": "test" } You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
      }),
    ),
    logsPolicy: t.Optional(LogsPolicySchema),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".',
        readOnly: true,
      }),
    ),
    notifications: t.Optional(
      t.Array(JobNotificationSchema, { description: 'Notification configurations.' }),
    ),
    priority: t.Optional(
      t.String({
        description:
          'Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.',
      }),
    ),
    status: t.ReadonlyOptional(JobStatusSchema),
    taskGroups: t.Optional(
      t.Array(TaskGroupSchema, {
        description: 'Required. TaskGroups in the Job. Only one TaskGroup is supported now.',
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A system generated unique ID (in UUID4 format) for the Job.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last time the Job was updated.', readOnly: true }),
    ),
  },
  { description: 'The Cloud Batch Job description.' },
)

export const ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(t.Array(JobSchema, { description: 'Jobs.' })),
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'ListJob Response.' },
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

export const TaskSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Task name. The name is generated from the parent TaskGroup name and \'id\' field. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01/tasks/task01".',
      }),
    ),
    status: t.Optional(TaskStatusSchema),
  },
  { description: 'A Cloud Batch task.' },
)

export const ListTasksResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'Next page token.' })),
    tasks: t.Optional(t.Array(TaskSchema, { description: 'Tasks.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'ListTasks Response.' },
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

export const ReportAgentStateRequestSchema = t.Object(
  {
    agentInfo: t.Optional(AgentInfoSchema),
    agentTimingInfo: t.Optional(AgentTimingInfoSchema),
    metadata: t.Optional(AgentMetadataSchema),
  },
  {
    description:
      "Request to report agent's state. The Request itself implies the agent is healthy.",
  },
)

export const ReportAgentStateResponseSchema = t.Object(
  {
    defaultReportInterval: t.Optional(
      t.String({ description: 'Default report interval override' }),
    ),
    minReportInterval: t.Optional(t.String({ description: 'Minimum report interval override' })),
    tasks: t.Optional(t.Array(AgentTaskSchema, { description: 'Tasks assigned to the agent' })),
  },
  { description: 'Response to ReportAgentStateRequest.' },
)
