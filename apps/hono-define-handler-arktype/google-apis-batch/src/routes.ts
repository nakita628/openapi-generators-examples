import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceleratorSchema = type({
  'count?': type('string').describe('The number of accelerators of this type.'),
  'installGpuDrivers?': type('boolean').describe(
    'Deprecated: please use instances[0].install_gpu_drivers instead.',
  ),
  'type?': type('string').describe(
    'The accelerator type. For example, "nvidia-tesla-t4". See `gcloud compute accelerator-types list`.',
  ),
}).describe('Accelerator describes Compute Engine accelerators to be attached to the VM.')

export type Accelerator = typeof AcceleratorSchema.infer

export const ActionConditionSchema = type({
  'exitCodes?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Exit codes of a task execution. If there are more than 1 exit codes, when task executes with any of the exit code in the list, the condition is met and the action will be executed.',
    ),
}).describe('Conditions for actions to deal with task failures.')

export type ActionCondition = typeof ActionConditionSchema.infer

export const TaskExecutionSchema = type({
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'When task is completed as the status of FAILED or SUCCEEDED, exit code is for one task execution result, default is 0 as success.',
  ),
}).describe(
  'This Task Execution field includes detail information for task execution procedures, based on StatusEvent types.',
)

export type TaskExecution = typeof TaskExecutionSchema.infer

export const StatusEventSchema = type({
  'description?': type('string').describe('Description of the event.'),
  'eventTime?': type('string').describe('The time this event occurred.'),
  'taskExecution?': TaskExecutionSchema.describe('Task Execution'),
  'taskState?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'ASSIGNED' | 'RUNNING' | 'FAILED' | 'SUCCEEDED' | 'UNEXECUTED'",
  ).describe('Task State'),
  'type?': type('string').describe('Type of the event.'),
}).describe('Status event')

export type StatusEvent = typeof StatusEventSchema.infer

export const TaskStatusSchema = type({
  'state?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'ASSIGNED' | 'RUNNING' | 'FAILED' | 'SUCCEEDED' | 'UNEXECUTED'",
  ).describe('Task state'),
  'statusEvents?': type(StatusEventSchema)
    .array()
    .describe('Detailed info about why the state is reached.'),
}).describe('Status of a task')

export type TaskStatus = typeof TaskStatusSchema.infer

export const AgentTaskInfoSchema = type({
  'runnable?': type('string').describe(
    'The highest index of a runnable started by the agent for this task. The runnables are indexed from 1. Value 0 is undefined.',
  ),
  'taskId?': type('string').describe('ID of the Task'),
  'taskStatus?': TaskStatusSchema.describe(
    'The status of the Task. If we need agent specific fields we should fork the public TaskStatus into an agent specific one. Or add them below.',
  ),
}).describe('Task Info')

export type AgentTaskInfo = typeof AgentTaskInfoSchema.infer

export const AgentInfoSchema = type({
  'jobId?': type('string').describe('The assigned Job ID'),
  'reportTime?': type('string').describe('When the AgentInfo is generated.'),
  'state?': type(
    "'AGENT_STATE_UNSPECIFIED' | 'AGENT_STARTING' | 'AGENT_RUNNING' | 'AGENT_STOPPED'",
  ).describe('Agent state.'),
  'taskGroupId?': type('string').describe('The assigned task group ID.'),
  'tasks?': type(AgentTaskInfoSchema).array().describe('Task Info.'),
}).describe('VM Agent Info.')

export type AgentInfo = typeof AgentInfoSchema.infer

export const AgentMetadataSchema = type({
  'creationTime?': type('string').describe(
    'When the VM agent started. Use agent_startup_time instead.',
  ),
  'creator?': type('string').describe(
    'Full name of the entity that created this vm. For MIG, this path is: projects/{project}/regions/{region}/InstanceGroupManagers/{igm} The value is retrieved from the vm metadata key of "created-by".',
  ),
  'imageVersion?': type('string').describe(
    'image version for the VM that this agent is installed on.',
  ),
  'instance?': type('string').describe('GCP instance name (go/instance-name).'),
  'instanceId?': type('string').describe('GCP instance ID (go/instance-id).'),
  'instancePreemptionNoticeReceived?': type('boolean').describe(
    'If the GCP instance has received preemption notice.',
  ),
  'osRelease?': type({ '[string]': 'string' }).describe('parsed contents of /etc/os-release'),
  'version?': type('string').describe('agent binary version running on VM'),
  'zone?': type('string').describe('Agent zone.'),
}).describe('VM Agent Metadata.')

export type AgentMetadata = typeof AgentMetadataSchema.infer

export const ComputeResourceSchema = type({
  'bootDiskMib?': type('string').describe('Extra boot disk size in MiB for each task.'),
  'cpuMilli?': type('string').describe('The milliCPU count.'),
  'memoryMib?': type('string').describe('Memory in MiB.'),
}).describe('Compute resource requirements')

export type ComputeResource = typeof ComputeResourceSchema.infer

export const KMSEnvMapSchema = type({
  'cipherText?': type('string').describe(
    'The value of the cipherText response from the `encrypt` method.',
  ),
  'keyName?': type('string').describe(
    'The name of the KMS key that will be used to decrypt the cipher text.',
  ),
})

export type KMSEnvMap = typeof KMSEnvMapSchema.infer

export const EnvironmentSchema = type({
  'encryptedVariables?': KMSEnvMapSchema.describe(
    'An encrypted JSON dictionary where the key/value pairs correspond to environment variable names and their values.',
  ),
  'secretVariables?': type({ '[string]': 'string' }).describe(
    'A map of environment variable names to Secret Manager secret names. The VM will access the named secrets to set the value of each environment variable.',
  ),
  'variables?': type({ '[string]': 'string' }).describe(
    'A map of environment variable names to values.',
  ),
}).describe(
  'An Environment describes a collection of environment variables to set when executing Tasks.',
)

export type Environment = typeof EnvironmentSchema.infer

export const LifecyclePolicySchema = type({
  'action?': type("'ACTION_UNSPECIFIED' | 'RETRY_TASK' | 'FAIL_TASK'").describe(
    'Action to execute when ActionCondition is true. When RETRY_TASK is specified, we will retry failed tasks if we notice any exit code match and fail tasks if no match is found. Likewise, when FAIL_TASK is specified, we will fail tasks if we notice any exit code match and retry tasks if no match is found.',
  ),
  'actionCondition?': ActionConditionSchema.describe(
    'Conditions that decide why a task failure is dealt with a specific action.',
  ),
}).describe(
  'LifecyclePolicy describes how to deal with task failures based on different conditions.',
)

export type LifecyclePolicy = typeof LifecyclePolicySchema.infer

export const BarrierSchema = type({
  'name?': type('string').describe(
    'Barriers are identified by their index in runnable list. Names are not required, but if present should be an identifier.',
  ),
}).describe('Barrier runnable blocks until all tasks in a taskgroup reach it.')

export type Barrier = typeof BarrierSchema.infer

export const ContainerSchema = type({
  'blockExternalNetwork?': type('boolean').describe(
    'If set to true, external network access to and from container will be blocked, containers that are with block_external_network as true can still communicate with each other, network cannot be specified in the `container.options` field.',
  ),
  'commands?': type('string[]').describe(
    'Overrides the `CMD` specified in the container. If there is an ENTRYPOINT (either in the container image or with the entrypoint field below) then commands are appended as arguments to the ENTRYPOINT.',
  ),
  'entrypoint?': type('string').describe('Overrides the `ENTRYPOINT` specified in the container.'),
  'imageUri?': type('string').describe('The URI to pull the container image from.'),
  'options?': type('string').describe(
    'Arbitrary additional options to include in the "docker run" command when running this container, e.g. "--network host".',
  ),
  'password?': type('string').describe(
    'Optional password for logging in to a docker registry. If password matches `projects/*/secrets/*/versions/*` then Batch will read the password from the Secret Manager;',
  ),
  'username?': type('string').describe(
    'Optional username for logging in to a docker registry. If username matches `projects/*/secrets/*/versions/*` then Batch will read the username from the Secret Manager.',
  ),
  'volumes?': type('string[]').describe(
    "Volumes to mount (bind mount) from the host machine files or directories into the container, formatted to match docker run's --volume option, e.g. /foo:/bar, or /foo:/bar:ro",
  ),
}).describe('Container runnable.')

export type Container = typeof ContainerSchema.infer

export const ScriptSchema = type({
  'path?': type('string').describe(
    'Script file path on the host VM. To specify an interpreter, please add a `#!`(also known as [shebang line](https://en.wikipedia.org/wiki/Shebang_(Unix))) as the first line of the file.(For example, to execute the script using bash, `#!/bin/bash` should be the first line of the file. To execute the script using`Python3`, `#!/usr/bin/env python3` should be the first line of the file.) Otherwise, the file will by default be excuted by `/bin/sh`.',
  ),
  'text?': type('string').describe(
    'Shell script text. To specify an interpreter, please add a `#!\\n` at the beginning of the text.(For example, to execute the script using bash, `#!/bin/bash\\n` should be added. To execute the script using`Python3`, `#!/usr/bin/env python3\\n` should be added.) Otherwise, the script will by default be excuted by `/bin/sh`.',
  ),
}).describe('Script runnable.')

export type Script = typeof ScriptSchema.infer

export const RunnableSchema = type({
  'alwaysRun?': type('boolean').describe(
    "By default, after a Runnable fails, no further Runnable are executed. This flag indicates that this Runnable must be run even if the Task has already failed. This is useful for Runnables that copy output files off of the VM or for debugging. The always_run flag does not override the Task's overall max_run_duration. If the max_run_duration has expired then no further Runnables will execute, not even always_run Runnables.",
  ),
  'background?': type('boolean').describe(
    'This flag allows a Runnable to continue running in the background while the Task executes subsequent Runnables. This is useful to provide services to other Runnables (or to provide debugging support tools like SSH servers).',
  ),
  'barrier?': BarrierSchema.describe('Barrier runnable.'),
  'container?': ContainerSchema.describe('Container runnable.'),
  'environment?': EnvironmentSchema.describe(
    'Environment variables for this Runnable (overrides variables set for the whole Task or TaskGroup).',
  ),
  'ignoreExitStatus?': type('boolean').describe(
    'Normally, a non-zero exit status causes the Task to fail. This flag allows execution of other Runnables to continue instead.',
  ),
  'labels?': type({ '[string]': 'string' }).describe('Labels for this Runnable.'),
  'script?': ScriptSchema.describe('Script runnable.'),
  'timeout?': type('string').describe('Timeout for this Runnable.'),
}).describe(
  'Runnable describes instructions for executing a specific script or container as part of a Task.',
)

export type Runnable = typeof RunnableSchema.infer

export const GCSSchema = type({
  'remotePath?': type('string').describe(
    'Remote path, either a bucket name or a subdirectory of a bucket, e.g.: bucket_name, bucket_name/subdirectory/',
  ),
}).describe('Represents a Google Cloud Storage volume.')

export type GCS = typeof GCSSchema.infer

export const NFSSchema = type({
  'remotePath?': type('string').describe(
    'Remote source path exported from the NFS, e.g., "/share".',
  ),
  'server?': type('string').describe('The IP address of the NFS.'),
}).describe('Represents an NFS volume.')

export type NFS = typeof NFSSchema.infer

export const VolumeSchema = type({
  'deviceName?': type('string').describe(
    'Device name of an attached disk volume, which should align with a device_name specified by job.allocation_policy.instances[0].policy.disks[i].device_name or defined by the given instance template in job.allocation_policy.instances[0].instance_template.',
  ),
  'gcs?': GCSSchema.describe('A Google Cloud Storage (GCS) volume.'),
  'mountOptions?': type('string[]').describe(
    'For Google Cloud Storage (GCS), mount options are the options supported by the gcsfuse tool (https://github.com/GoogleCloudPlatform/gcsfuse). For existing persistent disks, mount options provided by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html) except writing are supported. This is due to restrictions of multi-writer mode (https://cloud.google.com/compute/docs/disks/sharing-disks-between-vms). For other attached disks and Network File System (NFS), mount options are these supported by the mount command (https://man7.org/linux/man-pages/man8/mount.8.html).',
  ),
  'mountPath?': type('string').describe('The mount path for the volume, e.g. /mnt/disks/share.'),
  'nfs?': NFSSchema.describe(
    'A Network File System (NFS) volume. For example, a Filestore file share.',
  ),
}).describe('Volume describes a volume and parameters for it to be mounted to a VM.')

export type Volume = typeof VolumeSchema.infer

export const TaskSpecSchema = type({
  'computeResource?': ComputeResourceSchema.describe('ComputeResource requirements.'),
  'environment?': EnvironmentSchema.describe(
    'Environment variables to set before running the Task.',
  ),
  'environments?': type({ '[string]': 'string' }).describe(
    'Deprecated: please use environment(non-plural) instead.',
  ),
  'lifecyclePolicies?': type(LifecyclePolicySchema)
    .array()
    .describe(
      'Lifecycle management schema when any task in a task group is failed. Currently we only support one lifecycle policy. When the lifecycle policy condition is met, the action in the policy will execute. If task execution result does not meet with the defined lifecycle policy, we consider it as the default policy. Default policy means if the exit code is 0, exit task. If task ends with non-zero exit code, retry the task with max_retry_count.',
    ),
  'maxRetryCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of retries on failures. The default, 0, which means never retry. The valid value range is [0, 10].',
  ),
  'maxRunDuration?': type('string').describe(
    'Maximum duration the task should run. The task will be killed and marked as FAILED if over this limit.',
  ),
  'runnables?': type(RunnableSchema)
    .array()
    .describe(
      'The sequence of scripts or containers to run for this Task. Each Task using this TaskSpec executes its list of runnables in order. The Task succeeds if all of its runnables either exit with a zero status or any that exit with a non-zero status have the ignore_exit_status flag. Background runnables are killed automatically (if they have not already exited) a short time after all foreground runnables have completed. Even though this is likely to result in a non-zero exit status for the background runnable, these automatic kills are not treated as Task failures.',
    ),
  'volumes?': type(VolumeSchema)
    .array()
    .describe('Volumes to mount before running Tasks using this TaskSpec.'),
}).describe('Spec of a task')

export type TaskSpec = typeof TaskSpecSchema.infer

export const AgentTaskSchema = type({
  'intendedState?': type(
    "'INTENDED_STATE_UNSPECIFIED' | 'ASSIGNED' | 'CANCELLED' | 'DELETED'",
  ).describe('The intended state of the task.'),
  'reachedBarrier?': type('string').describe(
    "The highest barrier reached by all tasks in the task's TaskGroup.",
  ),
  'spec?': TaskSpecSchema.describe('Task Spec.'),
  'status?': TaskStatusSchema.describe('Task status.'),
  'task?': type('string').describe('Task name.'),
  'taskSource?': type("'TASK_SOURCE_UNSPECIFIED' | 'BATCH_INTERNAL' | 'USER'").describe(
    'TaskSource represents the source of the task.',
  ),
}).describe(
  'TODO(b/182501497) The message needs to be redefined when the Agent API server updates data in storage per the backend design.',
)

export type AgentTask = typeof AgentTaskSchema.infer

export const AgentTimingInfoSchema = type({
  'agentStartupTime?': type('string').describe('Agent startup time'),
  'bootTime?': type('string').describe('Boot timestamp of the VM OS'),
  'scriptStartupTime?': type('string').describe('Startup time of the Batch VM script.'),
}).describe('VM timing information')

export type AgentTimingInfo = typeof AgentTimingInfoSchema.infer

export const DiskSchema = type({
  'diskInterface?': type('string').describe(
    'Local SSDs are available through both "SCSI" and "NVMe" interfaces. If not indicated, "NVMe" will be the default one for local ssds. We only support "SCSI" for persistent disks now.',
  ),
  'image?': type('string').describe(
    'Name of a public or custom image used as the data source. For example, the following are all valid URLs: * Specify the image by its family name: projects/{project}/global/images/family/{image_family} * Specify the image version: projects/{project}/global/images/{image_version} You can also use Batch customized image in short names. The following image values are supported for a boot disk: * "batch-debian": use Batch Debian images. * "batch-centos": use Batch CentOS images. * "batch-cos": use Batch Container-Optimized images.',
  ),
  'sizeGb?': type('string').describe(
    "Disk size in GB. For persistent disk, this field is ignored if `data_source` is `image` or `snapshot`. For local SSD, size_gb should be a multiple of 375GB, otherwise, the final size will be the next greater multiple of 375 GB. For boot disk, Batch will calculate the boot disk size based on source image and task requirements if you do not speicify the size. If both this field and the boot_disk_mib field in task spec's compute_resource are defined, Batch will only honor this field.",
  ),
  'snapshot?': type('string').describe(
    'Name of a snapshot used as the data source. Snapshot is not supported as boot disk now.',
  ),
  'type?': type('string').describe(
    'Disk type as shown in `gcloud compute disk-types list`. For example, local SSD uses type "local-ssd". Persistent disks and boot disks use "pd-balanced", "pd-extreme", "pd-ssd" or "pd-standard".',
  ),
}).describe(
  'A new persistent disk or a local ssd. A VM can only have one local SSD setting but multiple local SSD partitions. See https://cloud.google.com/compute/docs/disks#pdspecs and https://cloud.google.com/compute/docs/disks#localssds.',
)

export type Disk = typeof DiskSchema.infer

export const AttachedDiskSchema = type({
  'deviceName?': type('string').describe(
    'Device name that the guest operating system will see. It is used by Runnable.volumes field to mount disks. So please specify the device_name if you want Batch to help mount the disk, and it should match the device_name field in volumes.',
  ),
  'existingDisk?': type('string').describe('Name of an existing PD.'),
  'newDisk?': DiskSchema,
}).describe('A new or an existing persistent disk (PD) or a local ssd attached to a VM instance.')

export type AttachedDisk = typeof AttachedDiskSchema.infer

export const InstancePolicySchema = type({
  'accelerators?': type(AcceleratorSchema)
    .array()
    .describe('The accelerators attached to each VM instance.'),
  'bootDisk?': DiskSchema.describe(
    'Boot disk to be created and attached to each VM by this InstancePolicy. Boot disk will be deleted when the VM is deleted. Batch API now only supports booting from image.',
  ),
  'disks?': type(AttachedDiskSchema)
    .array()
    .describe(
      'Non-boot disks to be attached for each VM created by this InstancePolicy. New disks will be deleted when the VM is deleted.',
    ),
  'machineType?': type('string').describe('The Compute Engine machine type.'),
  'minCpuPlatform?': type('string').describe(
    'The minimum CPU platform. See https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform. Not yet implemented.',
  ),
  'provisioningModel?': type(
    "'PROVISIONING_MODEL_UNSPECIFIED' | 'STANDARD' | 'SPOT' | 'PREEMPTIBLE'",
  ).describe('The provisioning model.'),
}).describe(
  'InstancePolicy describes an instance type and resources attached to each VM created by this InstancePolicy.',
)

export type InstancePolicy = typeof InstancePolicySchema.infer

export const InstancePolicyOrTemplateSchema = type({
  'installGpuDrivers?': type('boolean').describe(
    'Set this field true if users want Batch to help fetch drivers from a third party location and install them for GPUs specified in policy.accelerators or instance_template on their behalf. Default is false.',
  ),
  'instanceTemplate?': type('string').describe(
    "Name of an instance template used to create VMs. Named the field as 'instance_template' instead of 'template' to avoid c++ keyword conflict.",
  ),
  'policy?': InstancePolicySchema.describe('InstancePolicy.'),
}).describe('Either an InstancePolicy or an instance template.')

export type InstancePolicyOrTemplate = typeof InstancePolicyOrTemplateSchema.infer

export const LocationPolicySchema = type({
  'allowedLocations?': type('string[]').describe(
    'A list of allowed location names represented by internal URLs. Each location can be a region or a zone. Only one region or multiple zones in one region is supported now. For example, ["regions/us-central1"] allow VMs in any zones in region us-central1. ["zones/us-central1-a", "zones/us-central1-c"] only allow VMs in zones us-central1-a and us-central1-c. All locations end up in different regions would cause errors. For example, ["regions/us-central1", "zones/us-central1-a", "zones/us-central1-b", "zones/us-west1-a"] contains 2 regions "us-central1" and "us-west1". An error is expected in this case.',
  ),
})

export type LocationPolicy = typeof LocationPolicySchema.infer

export const NetworkInterfaceSchema = type({
  'network?': type('string').describe(
    'The URL of an existing network resource. You can specify the network as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/global/networks/{network} * projects/{project}/global/networks/{network} * global/networks/{network}',
  ),
  'noExternalIpAddress?': type('boolean').describe(
    'Default is false (with an external IP address). Required if no external public IP address is attached to the VM. If no external public IP address, additional configuration is required to allow the VM to access Google Services. See https://cloud.google.com/vpc/docs/configure-private-google-access and https://cloud.google.com/nat/docs/gce-example#create-nat for more information.',
  ),
  'subnetwork?': type('string').describe(
    'The URL of an existing subnetwork resource in the network. You can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: * https://www.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetwork} * projects/{project}/regions/{region}/subnetworks/{subnetwork} * regions/{region}/subnetworks/{subnetwork}',
  ),
}).describe('A network interface.')

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkPolicySchema = type({
  'networkInterfaces?': type(NetworkInterfaceSchema).array().describe('Network configurations.'),
}).describe('NetworkPolicy describes VM instance network configurations.')

export type NetworkPolicy = typeof NetworkPolicySchema.infer

export const PlacementPolicySchema = type({
  'collocation?': type('string').describe(
    'UNSPECIFIED vs. COLLOCATED (default UNSPECIFIED). Use COLLOCATED when you want VMs to be located close to each other for low network latency between the VMs. No placement policy will be generated when collocation is UNSPECIFIED.',
  ),
  'maxDistance?': type('string').describe(
    'When specified, causes the job to fail if more than max_distance logical switches are required between VMs. Batch uses the most compact possible placement of VMs even when max_distance is not specified. An explicit max_distance makes that level of compactness a strict requirement. Not yet implemented',
  ),
}).describe(
  'PlacementPolicy describes a group placement policy for the VMs controlled by this AllocationPolicy.',
)

export type PlacementPolicy = typeof PlacementPolicySchema.infer

export const ServiceAccountSchema = type({
  'email?': type('string').describe(
    'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used. If instance template is being used, the service account has to be specified in the instance template and it has to match the email field here.',
  ),
  'scopes?': type('string[]').describe(
    'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
  ),
}).describe('Carries information about a Google Cloud service account.')

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const AllocationPolicySchema = type({
  'instances?': type(InstancePolicyOrTemplateSchema)
    .array()
    .describe(
      'Describe instances that can be created by this AllocationPolicy. Only instances[0] is supported now.',
    ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels applied to all VM instances and other resources created by AllocationPolicy. Labels could be user provided or system generated. You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
  ),
  'location?': LocationPolicySchema.describe(
    'Location where compute resources should be allocated for the Job.',
  ),
  'network?': NetworkPolicySchema.describe('The network policy.'),
  'placement?': PlacementPolicySchema.describe('The placement policy.'),
  'serviceAccount?': ServiceAccountSchema.describe('Service account that VMs will run as.'),
}).describe(
  "A Job's resource allocation policy describes when, where, and how compute resources should be allocated for the Job.",
)

export type AllocationPolicy = typeof AllocationPolicySchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const InstanceStatusSchema = type({
  'bootDisk?': DiskSchema.describe('The VM boot disk.'),
  'machineType?': type('string').describe('The Compute Engine machine type.'),
  'provisioningModel?': type(
    "'PROVISIONING_MODEL_UNSPECIFIED' | 'STANDARD' | 'SPOT' | 'PREEMPTIBLE'",
  ).describe('The VM instance provisioning model.'),
  'taskPack?': type('string').describe(
    'The max number of tasks can be assigned to this instance type.',
  ),
}).describe('VM instance status.')

export type InstanceStatus = typeof InstanceStatusSchema.infer

export const LogsPolicySchema = type({
  'destination?': type("'DESTINATION_UNSPECIFIED' | 'CLOUD_LOGGING' | 'PATH'").describe(
    'Where logs should be saved.',
  ),
  'logsPath?': type('string').describe(
    'The path to which logs are saved when the destination = PATH. This can be a local file path on the VM, or under the mount point of a Persistent Disk or Filestore, or a Cloud Storage path.',
  ),
}).describe(
  "LogsPolicy describes how outputs from a Job's Tasks (stdout/stderr) will be preserved.",
)

export type LogsPolicy = typeof LogsPolicySchema.infer

export const MessageSchema = type({
  'newJobState?': type(
    "'STATE_UNSPECIFIED' | 'QUEUED' | 'SCHEDULED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'DELETION_IN_PROGRESS'",
  ).describe('The new job state.'),
  'newTaskState?': type(
    "'STATE_UNSPECIFIED' | 'PENDING' | 'ASSIGNED' | 'RUNNING' | 'FAILED' | 'SUCCEEDED' | 'UNEXECUTED'",
  ).describe('The new task state.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'JOB_STATE_CHANGED' | 'TASK_STATE_CHANGED'").describe(
    'The message type.',
  ),
}).describe(
  'Message details. Describe the attribute that a message should have. Without specified message attributes, no message will be sent by default.',
)

export type Message = typeof MessageSchema.infer

export const JobNotificationSchema = type({
  'message?': MessageSchema.describe(
    'The attribute requirements of messages to be sent to this Pub/Sub topic. Without this field, no message will be sent.',
  ),
  'pubsubTopic?': type('string').describe(
    'The Pub/Sub topic where notifications like the job state changes will be published. This topic exist in the same project as the job and billings will be charged to this project. If not specified, no Pub/Sub messages will be sent. Topic format: `projects/{project}/topics/{topic}`.',
  ),
}).describe('Notification configurations.')

export type JobNotification = typeof JobNotificationSchema.infer

export const TaskGroupStatusSchema = type({
  'counts?': type({ '[string]': 'string' }).describe(
    'Count of task in each state in the TaskGroup. The map key is task state name.',
  ),
  'instances?': type(InstanceStatusSchema)
    .array()
    .describe('Status of instances allocated for the TaskGroup.'),
}).describe('Aggregated task status for a TaskGroup.')

export type TaskGroupStatus = typeof TaskGroupStatusSchema.infer

export const JobStatusSchema = type({
  'runDuration?': type('string').describe(
    'The duration of time that the Job spent in status RUNNING.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'QUEUED' | 'SCHEDULED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'DELETION_IN_PROGRESS'",
  ).describe('Job state'),
  'statusEvents?': type(StatusEventSchema).array().describe('Job status events'),
  'taskGroups?': type({ '[string]': TaskGroupStatusSchema }).describe(
    'Aggregated task status for each TaskGroup in the Job. The map key is TaskGroup ID.',
  ),
}).describe('Job status.')

export type JobStatus = typeof JobStatusSchema.infer

export const TaskGroupSchema = type({
  'name?': type('string').describe(
    'Output only. TaskGroup name. The system generates this field based on parent Job name. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01".',
  ),
  'parallelism?': type('string').describe(
    'Max number of tasks that can run in parallel. Default to min(task_count, 1000). Field parallelism must be 1 if the scheduling_policy is IN_ORDER.',
  ),
  'permissiveSsh?': type('boolean').describe(
    'When true, Batch will configure SSH to allow passwordless login between VMs running the Batch tasks in the same TaskGroup.',
  ),
  'requireHostsFile?': type('boolean').describe(
    'When true, Batch will populate a file with a list of all VMs assigned to the TaskGroup and set the BATCH_HOSTS_FILE environment variable to the path of that file. Defaults to false.',
  ),
  'taskCount?': type('string').describe('Number of Tasks in the TaskGroup. Default is 1.'),
  'taskCountPerNode?': type('string').describe(
    'Max number of tasks that can be run on a VM at the same time. If not specified, the system will decide a value based on available compute resources on a VM and task requirements.',
  ),
  'taskEnvironments?': type(EnvironmentSchema)
    .array()
    .describe(
      "An array of environment variable mappings, which are passed to Tasks with matching indices. If task_environments is used then task_count should not be specified in the request (and will be ignored). Task count will be the length of task_environments. Tasks get a BATCH_TASK_INDEX and BATCH_TASK_COUNT environment variable, in addition to any environment variables set in task_environments, specifying the number of Tasks in the Task's parent TaskGroup, and the specific Task's index in the TaskGroup (0 through BATCH_TASK_COUNT - 1). task_environments supports up to 200 entries.",
    ),
  'taskSpec?': TaskSpecSchema.describe('Required. Tasks in the group share the same task spec.'),
}).describe(
  'A TaskGroup contains one or multiple Tasks that share the same Runnable but with different runtime parameters.',
)

export type TaskGroup = typeof TaskGroupSchema.infer

export const JobSchema = type({
  'allocationPolicy?': AllocationPolicySchema.describe(
    'Compute resource allocation for all TaskGroups in the Job.',
  ),
  'createTime?': type('string').describe('Output only. When the Job was created.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels for the Job. Labels could be user provided or system generated. For example, "labels": { "department": "finance", "environment": "test" } You can assign up to 64 labels. [Google Compute Engine label restrictions](https://cloud.google.com/compute/docs/labeling-resources#restrictions) apply. Label names that start with "goog-" or "google-" are reserved.',
  ),
  'logsPolicy?': LogsPolicySchema.describe('Log preservation policy for the Job.'),
  'name?': type('string').describe(
    'Output only. Job name. For example: "projects/123456/locations/us-central1/jobs/job01".',
  ),
  'notifications?': type(JobNotificationSchema).array().describe('Notification configurations.'),
  'priority?': type('string').describe(
    'Priority of the Job. The valid value range is [0, 100). Default value is 0. Higher value indicates higher priority. A job with higher priority value is more likely to run earlier if all other requirements are satisfied.',
  ),
  'status?': JobStatusSchema.describe('Output only. Job status. It is read only for users.'),
  'taskGroups?': type(TaskGroupSchema)
    .array()
    .describe('Required. TaskGroups in the Job. Only one TaskGroup is supported now.'),
  'uid?': type('string').describe(
    'Output only. A system generated unique ID (in UUID4 format) for the Job.',
  ),
  'updateTime?': type('string').describe('Output only. The last time the Job was updated.'),
}).describe('The Cloud Batch Job description.')

export type Job = typeof JobSchema.infer

export const ListJobsResponseSchema = type({
  'jobs?': type(JobSchema).array().describe('Jobs.'),
  'nextPageToken?': type('string').describe('Next page token.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListJob Response.')

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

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

export const TaskSchema = type({
  'name?': type('string').describe(
    'Task name. The name is generated from the parent TaskGroup name and \'id\' field. For example: "projects/123456/locations/us-west1/jobs/job01/taskGroups/group01/tasks/task01".',
  ),
  'status?': TaskStatusSchema.describe('Task Status.'),
}).describe('A Cloud Batch task.')

export type Task = typeof TaskSchema.infer

export const ListTasksResponseSchema = type({
  'nextPageToken?': type('string').describe('Next page token.'),
  'tasks?': type(TaskSchema).array().describe('Tasks.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
}).describe('ListTasks Response.')

export type ListTasksResponse = typeof ListTasksResponseSchema.infer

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

export const ReportAgentStateRequestSchema = type({
  'agentInfo?': AgentInfoSchema.describe('Agent info.'),
  'agentTimingInfo?': AgentTimingInfoSchema.describe('Agent timing info.'),
  'metadata?': AgentMetadataSchema.describe('Agent metadata.'),
}).describe("Request to report agent's state. The Request itself implies the agent is healthy.")

export type ReportAgentStateRequest = typeof ReportAgentStateRequestSchema.infer

export const ReportAgentStateResponseSchema = type({
  'defaultReportInterval?': type('string').describe('Default report interval override'),
  'minReportInterval?': type('string').describe('Minimum report interval override'),
  'tasks?': type(AgentTaskSchema).array().describe('Tasks assigned to the agent'),
}).describe('Response to ReportAgentStateRequest.')

export type ReportAgentStateResponse = typeof ReportAgentStateResponseSchema.infer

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

export const getV1NameHandler = defineHandler({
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
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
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
      'reason?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ParentJobsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListJobsResponseSchema['~standard'] },
})

export const postV1ParentJobsHandler = defineHandler({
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
      'jobId?': 'string',
      'requestId?': 'string',
    })['~standard'],
  },
  json: { '~standard': JobSchema['~standard'] },
  response: { '~standard': JobSchema['~standard'] },
})

export const postV1ParentStateReportHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': ReportAgentStateRequestSchema['~standard'] },
  response: { '~standard': ReportAgentStateResponseSchema['~standard'] },
})

export const getV1ParentTasksHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTasksResponseSchema['~standard'] },
})
