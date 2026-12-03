import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudRunV2BinaryAuthorizationSchema = type({
  'breakglassJustification?': type('string').describe(
    'If present, indicates to use Breakglass using this justification. If use_default is False, then it must be empty. For more information on breakglass, see https://cloud.google.com/binary-authorization/docs/using-breakglass',
  ),
  'useDefault?': type('boolean').describe(
    "If True, indicates to use the default project's binary authorization policy. If False, binary authorization will be disabled.",
  ),
}).describe('Settings for Binary Authorization feature.')

export type GoogleCloudRunV2BinaryAuthorization =
  typeof GoogleCloudRunV2BinaryAuthorizationSchema.infer

export const GoogleCloudRunV2CancelExecutionRequestSchema = type({
  'etag?': type('string').describe(
    'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
  ),
  'validateOnly?': type('boolean').describe(
    'Indicates that the request should be validated without actually cancelling any resources.',
  ),
}).describe('Request message for deleting an Execution.')

export type GoogleCloudRunV2CancelExecutionRequest =
  typeof GoogleCloudRunV2CancelExecutionRequestSchema.infer

export const GoogleCloudRunV2CloudSqlInstanceSchema = type({
  'instances?': type('string[]').describe(
    'The Cloud SQL instance connection names, as can be found in https://console.cloud.google.com/sql/instances. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run. Format: {project}:{location}:{instance}',
  ),
}).describe(
  'Represents a set of Cloud SQL instances. Each one will be available under /cloudsql/[instance]. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
)

export type GoogleCloudRunV2CloudSqlInstance = typeof GoogleCloudRunV2CloudSqlInstanceSchema.infer

export const GoogleCloudRunV2ConditionSchema = type({
  'executionReason?': type(
    "'EXECUTION_REASON_UNDEFINED' | 'JOB_STATUS_SERVICE_POLLING_ERROR' | 'NON_ZERO_EXIT_CODE' | 'CANCELLED' | 'CANCELLING' | 'DELETED'",
  ).describe('A reason for the execution condition.'),
  'lastTransitionTime?': type('string').describe(
    'Last time the condition transitioned from one status to another.',
  ),
  'message?': type('string').describe(
    'Human readable message indicating details about the current status.',
  ),
  'reason?': type(
    "'COMMON_REASON_UNDEFINED' | 'UNKNOWN' | 'REVISION_FAILED' | 'PROGRESS_DEADLINE_EXCEEDED' | 'CONTAINER_MISSING' | 'CONTAINER_PERMISSION_DENIED' | 'CONTAINER_IMAGE_UNAUTHORIZED' | 'CONTAINER_IMAGE_AUTHORIZATION_CHECK_FAILED' | 'ENCRYPTION_KEY_PERMISSION_DENIED' | 'ENCRYPTION_KEY_CHECK_FAILED' | 'SECRETS_ACCESS_CHECK_FAILED' | 'WAITING_FOR_OPERATION' | 'IMMEDIATE_RETRY' | 'POSTPONED_RETRY' | 'INTERNAL'",
  ).describe('A common (service-level) reason for this condition.'),
  'revisionReason?': type(
    "'REVISION_REASON_UNDEFINED' | 'PENDING' | 'RESERVE' | 'RETIRED' | 'RETIRING' | 'RECREATING' | 'HEALTH_CHECK_CONTAINER_ERROR' | 'CUSTOMIZED_PATH_RESPONSE_PENDING' | 'MIN_INSTANCES_NOT_PROVISIONED' | 'ACTIVE_REVISION_LIMIT_REACHED' | 'NO_DEPLOYMENT' | 'HEALTH_CHECK_SKIPPED' | 'MIN_INSTANCES_WARMING'",
  ).describe('A reason for the revision condition.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'ERROR' | 'WARNING' | 'INFO'").describe(
    'How to interpret failures of this condition, one of Error, Warning, Info',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CONDITION_PENDING' | 'CONDITION_RECONCILING' | 'CONDITION_FAILED' | 'CONDITION_SUCCEEDED'",
  ).describe('State of the condition.'),
  'type?': type('string').describe(
    'type is used to communicate the status of the reconciliation process. See also: https://github.com/knative/serving/blob/main/docs/spec/errors.md#error-conditions-and-reporting Types common to all resources include: * "Ready": True when the Resource is ready.',
  ),
}).describe('Defines a status condition for a resource.')

export type GoogleCloudRunV2Condition = typeof GoogleCloudRunV2ConditionSchema.infer

export const GoogleCloudRunV2SecretKeySelectorSchema = type({
  'secret?': type('string').describe(
    'Required. The name of the secret in Cloud Secret Manager. Format: {secret_name} if the secret is in the same project. projects/{project}/secrets/{secret_name} if the secret is in a different project.',
  ),
  'version?': type('string').describe(
    "The Cloud Secret Manager secret version. Can be 'latest' for the latest version, an integer for a specific version, or a version alias.",
  ),
}).describe('SecretEnvVarSource represents a source for the value of an EnvVar.')

export type GoogleCloudRunV2SecretKeySelector = typeof GoogleCloudRunV2SecretKeySelectorSchema.infer

export const GoogleCloudRunV2EnvVarSourceSchema = type({
  'secretKeyRef?': GoogleCloudRunV2SecretKeySelectorSchema.describe(
    'Selects a secret and a specific version from Cloud Secret Manager.',
  ),
}).describe('EnvVarSource represents a source for the value of an EnvVar.')

export type GoogleCloudRunV2EnvVarSource = typeof GoogleCloudRunV2EnvVarSourceSchema.infer

export const GoogleCloudRunV2EnvVarSchema = type({
  'name?': type('string').describe(
    'Required. Name of the environment variable. Must not exceed 32768 characters.',
  ),
  'value?': type('string').describe(
    'Variable references $(VAR_NAME) are expanded using the previous defined environment variables in the container and any route environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. The $(VAR_NAME) syntax can be escaped with a double $$, ie: $$(VAR_NAME). Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "", and the maximum length is 32768 bytes.',
  ),
  'valueSource?': GoogleCloudRunV2EnvVarSourceSchema.describe(
    "Source for the environment variable's value.",
  ),
}).describe('EnvVar represents an environment variable present in a Container.')

export type GoogleCloudRunV2EnvVar = typeof GoogleCloudRunV2EnvVarSchema.infer

export const GoogleCloudRunV2GRPCActionSchema = type({
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port number of the gRPC service. Number must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
  ),
  'service?': type('string').describe(
    'Service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md ). If this is not specified, the default behavior is defined by gRPC.',
  ),
}).describe('GRPCAction describes an action involving a GRPC port.')

export type GoogleCloudRunV2GRPCAction = typeof GoogleCloudRunV2GRPCActionSchema.infer

export const GoogleCloudRunV2HTTPHeaderSchema = type({
  'name?': type('string').describe('Required. The header field name'),
  'value?': type('string').describe('The header field value'),
}).describe('HTTPHeader describes a custom header to be used in HTTP probes')

export type GoogleCloudRunV2HTTPHeader = typeof GoogleCloudRunV2HTTPHeaderSchema.infer

export const GoogleCloudRunV2HTTPGetActionSchema = type({
  'httpHeaders?': type(GoogleCloudRunV2HTTPHeaderSchema)
    .array()
    .describe('Custom headers to set in the request. HTTP allows repeated headers.'),
  'path?': type('string').describe("Path to access on the HTTP server. Defaults to '/'."),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
  ),
}).describe('HTTPGetAction describes an action based on HTTP Get requests.')

export type GoogleCloudRunV2HTTPGetAction = typeof GoogleCloudRunV2HTTPGetActionSchema.infer

export const GoogleCloudRunV2TCPSocketActionSchema = type({
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
  ),
}).describe('TCPSocketAction describes an action based on opening a socket')

export type GoogleCloudRunV2TCPSocketAction = typeof GoogleCloudRunV2TCPSocketActionSchema.infer

export const GoogleCloudRunV2ProbeSchema = type({
  'failureThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
  ),
  'grpc?': GoogleCloudRunV2GRPCActionSchema.describe(
    'GRPC specifies an action involving a gRPC port. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
  ),
  'httpGet?': GoogleCloudRunV2HTTPGetActionSchema.describe(
    'HTTPGet specifies the http request to perform. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
  ),
  'initialDelaySeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of seconds after the container has started before the probe is initiated. Defaults to 0 seconds. Minimum value is 0. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240.',
  ),
  'periodSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240. Must be greater or equal than timeout_seconds.',
  ),
  'tcpSocket?': GoogleCloudRunV2TCPSocketActionSchema.describe(
    'TCPSocket specifies an action involving a TCP port. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
  ),
  'timeoutSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 3600. Must be smaller than period_seconds.',
  ),
}).describe(
  'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
)

export type GoogleCloudRunV2Probe = typeof GoogleCloudRunV2ProbeSchema.infer

export const GoogleCloudRunV2ContainerPortSchema = type({
  'containerPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port number the container listens on. This must be a valid TCP port number, 0 < container_port < 65536.',
  ),
  'name?': type('string').describe(
    'If specified, used to specify which protocol to use. Allowed values are "http1" and "h2c".',
  ),
}).describe('ContainerPort represents a network port in a single container.')

export type GoogleCloudRunV2ContainerPort = typeof GoogleCloudRunV2ContainerPortSchema.infer

export const GoogleCloudRunV2ResourceRequirementsSchema = type({
  'cpuIdle?': type('boolean').describe(
    'Determines whether CPU is only allocated during requests (true by default). However, if ResourceRequirements is set, the caller must explicitly set this field to true to preserve the default behavior.',
  ),
  'limits?': type({ '[string]': 'string' }).describe(
    "Only `memory` and `cpu` keys in the map are supported. Notes: * The only supported values for CPU are '1', '2', '4', and '8'. Setting 4 CPU requires at least 2Gi of memory. For more information, go to https://cloud.google.com/run/docs/configuring/cpu. * For supported 'memory' values and syntax, go to https://cloud.google.com/run/docs/configuring/memory-limits",
  ),
  'startupCpuBoost?': type('boolean').describe(
    'Determines whether CPU should be boosted on startup of a new container instance above the requested CPU threshold, this can help reduce cold-start latency.',
  ),
}).describe('ResourceRequirements describes the compute resource requirements.')

export type GoogleCloudRunV2ResourceRequirements =
  typeof GoogleCloudRunV2ResourceRequirementsSchema.infer

export const GoogleCloudRunV2VolumeMountSchema = type({
  'mountPath?': type('string').describe(
    "Required. Path within the container at which the volume should be mounted. Must not contain ':'. For Cloud SQL volumes, it can be left empty, or must otherwise be `/cloudsql`. All instances defined in the Volume will be available as `/cloudsql/[instance]`. For more information on Cloud SQL volumes, visit https://cloud.google.com/sql/docs/mysql/connect-run",
  ),
  'name?': type('string').describe('Required. This must match the Name of a Volume.'),
}).describe('VolumeMount describes a mounting of a Volume within a container.')

export type GoogleCloudRunV2VolumeMount = typeof GoogleCloudRunV2VolumeMountSchema.infer

export const GoogleCloudRunV2ContainerSchema = type({
  'args?': type('string[]').describe(
    "Arguments to the entrypoint. The docker image's CMD is used if this is not provided.",
  ),
  'command?': type('string[]').describe(
    "Entrypoint array. Not executed within a shell. The docker image's ENTRYPOINT is used if this is not provided.",
  ),
  'dependsOn?': type('string[]').describe(
    'Names of the containers that must start before this container.',
  ),
  'env?': type(GoogleCloudRunV2EnvVarSchema)
    .array()
    .describe('List of environment variables to set in the container.'),
  'image?': type('string').describe(
    'Required. Name of the container image in Dockerhub, Google Artifact Registry, or Google Container Registry. If the host is not provided, Dockerhub is assumed.',
  ),
  'livenessProbe?': GoogleCloudRunV2ProbeSchema.describe(
    'Periodic probe of container liveness. Container will be restarted if the probe fails.',
  ),
  'name?': type('string').describe('Name of the container specified as a DNS_LABEL (RFC 1123).'),
  'ports?': type(GoogleCloudRunV2ContainerPortSchema)
    .array()
    .describe(
      'List of ports to expose from the container. Only a single port can be specified. The specified ports must be listening on all interfaces (0.0.0.0) within the container to be accessible. If omitted, a port number will be chosen and passed to the container through the PORT environment variable for the container to listen on.',
    ),
  'resources?': GoogleCloudRunV2ResourceRequirementsSchema.describe(
    'Compute Resource requirements by this container.',
  ),
  'startupProbe?': GoogleCloudRunV2ProbeSchema.describe(
    'Startup probe of application within the container. All other probes are disabled if a startup probe is provided, until it succeeds. Container will not be added to service endpoints if the probe fails.',
  ),
  'volumeMounts?': type(GoogleCloudRunV2VolumeMountSchema)
    .array()
    .describe("Volume to mount into the container's filesystem."),
  'workingDir?': type('string').describe(
    "Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image.",
  ),
}).describe(
  'A single application container. This specifies both the container to run, the command to run in the container and the arguments to supply to it. Note that additional arguments can be supplied by the system to the container at runtime.',
)

export type GoogleCloudRunV2Container = typeof GoogleCloudRunV2ContainerSchema.infer

export const GoogleCloudRunV2ContainerOverrideSchema = type({
  'args?': type('string[]').describe(
    'Optional. Arguments to the entrypoint. Will replace existing args for override.',
  ),
  'clearArgs?': type('boolean').describe(
    'Optional. True if the intention is to clear out existing args list.',
  ),
  'env?': type(GoogleCloudRunV2EnvVarSchema)
    .array()
    .describe(
      'List of environment variables to set in the container. Will be merged with existing env for override.',
    ),
  'name?': type('string').describe('The name of the container specified as a DNS_LABEL.'),
}).describe('Per-container override specification.')

export type GoogleCloudRunV2ContainerOverride = typeof GoogleCloudRunV2ContainerOverrideSchema.infer

export const GoogleCloudRunV2EmptyDirVolumeSourceSchema = type({
  'medium?': type("'MEDIUM_UNSPECIFIED' | 'MEMORY'").describe(
    'The medium on which the data is stored. Acceptable values today is only MEMORY or none. When none, the default will currently be backed by memory but could change over time. +optional',
  ),
  'sizeLimit?': type('string').describe(
    'Limit on the storage usable by this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers. The default is nil which means that the limit is undefined. More info: https://cloud.google.com/run/docs/configuring/in-memory-volumes#configure-volume. Info in Kubernetes: https://kubernetes.io/docs/concepts/storage/volumes/#emptydir',
  ),
}).describe(
  'In memory (tmpfs) ephemeral storage. It is ephemeral in the sense that when the sandbox is taken down, the data is destroyed with it (it does not persist across sandbox runs).',
)

export type GoogleCloudRunV2EmptyDirVolumeSource =
  typeof GoogleCloudRunV2EmptyDirVolumeSourceSchema.infer

export const GoogleCloudRunV2GCSVolumeSourceSchema = type({
  'bucket?': type('string').describe('GCS Bucket name'),
  'readOnly?': type('boolean').describe('If true, mount the GCS bucket as read-only'),
}).describe('Represents a GCS Bucket mounted as a volume.')

export type GoogleCloudRunV2GCSVolumeSource = typeof GoogleCloudRunV2GCSVolumeSourceSchema.infer

export const GoogleCloudRunV2NFSVolumeSourceSchema = type({
  'path?': type('string').describe('Path that is exported by the NFS server.'),
  'readOnly?': type('boolean').describe('If true, mount the NFS volume as read only'),
  'server?': type('string').describe('Hostname or IP address of the NFS server'),
}).describe('Represents an NFS mount.')

export type GoogleCloudRunV2NFSVolumeSource = typeof GoogleCloudRunV2NFSVolumeSourceSchema.infer

export const GoogleCloudRunV2VersionToPathSchema = type({
  'mode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Integer octal mode bits to use on this file, must be a value between 01 and 0777 (octal). If 0 or not set, the Volume's default mode will be used. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.",
  ),
  'path?': type('string').describe('Required. The relative path of the secret in the container.'),
  'version?': type('string').describe(
    "The Cloud Secret Manager secret version. Can be 'latest' for the latest value, or an integer or a secret alias for a specific version.",
  ),
}).describe(
  "VersionToPath maps a specific version of a secret to a relative file to mount to, relative to VolumeMount's mount_path.",
)

export type GoogleCloudRunV2VersionToPath = typeof GoogleCloudRunV2VersionToPathSchema.infer

export const GoogleCloudRunV2SecretVolumeSourceSchema = type({
  'defaultMode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Integer representation of mode bits to use on created files by default. Must be a value between 0000 and 0777 (octal), defaulting to 0444. Directories within the path are not affected by this setting. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set. This might be in conflict with other options that affect the file mode, like fsGroup, and as a result, other mode bits could be set.',
  ),
  'items?': type(GoogleCloudRunV2VersionToPathSchema)
    .array()
    .describe(
      'If unspecified, the volume will expose a file whose name is the secret, relative to VolumeMount.mount_path. If specified, the key will be used as the version to fetch from Cloud Secret Manager and the path will be the name of the file exposed in the volume. When items are defined, they must specify a path and a version.',
    ),
  'secret?': type('string').describe(
    'Required. The name of the secret in Cloud Secret Manager. Format: {secret} if the secret is in the same project. projects/{project}/secrets/{secret} if the secret is in a different project.',
  ),
}).describe(
  "The secret's value will be presented as the content of a file whose name is defined in the item path. If no items are defined, the name of the file is the secret.",
)

export type GoogleCloudRunV2SecretVolumeSource =
  typeof GoogleCloudRunV2SecretVolumeSourceSchema.infer

export const GoogleCloudRunV2VolumeSchema = type({
  'cloudSqlInstance?': GoogleCloudRunV2CloudSqlInstanceSchema.describe(
    'For Cloud SQL volumes, contains the specific instances that should be mounted. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
  ),
  'emptyDir?': GoogleCloudRunV2EmptyDirVolumeSourceSchema.describe(
    'Ephemeral storage used as a shared volume.',
  ),
  'gcs?': GoogleCloudRunV2GCSVolumeSourceSchema.describe(
    'Persistent storage backed by a Google Cloud Storage bucket.',
  ),
  'name?': type('string').describe("Required. Volume's name."),
  'nfs?': GoogleCloudRunV2NFSVolumeSourceSchema.describe(
    'For NFS Voumes, contains the path to the nfs Volume',
  ),
  'secret?': GoogleCloudRunV2SecretVolumeSourceSchema.describe(
    'Secret represents a secret that should populate this volume.',
  ),
}).describe('Volume represents a named volume in a container.')

export type GoogleCloudRunV2Volume = typeof GoogleCloudRunV2VolumeSchema.infer

export const GoogleCloudRunV2NetworkInterfaceSchema = type({
  'network?': type('string').describe(
    'The VPC network that the Cloud Run resource will be able to send traffic to. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If network is not specified, it will be looked up from the subnetwork.',
  ),
  'subnetwork?': type('string').describe(
    'The VPC subnetwork that the Cloud Run resource will get IPs from. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If subnetwork is not specified, the subnetwork with the same name with the network will be used.',
  ),
  'tags?': type('string[]').describe('Network tags applied to this Cloud Run resource.'),
}).describe('Direct VPC egress settings.')

export type GoogleCloudRunV2NetworkInterface = typeof GoogleCloudRunV2NetworkInterfaceSchema.infer

export const GoogleCloudRunV2VpcAccessSchema = type({
  'connector?': type('string').describe(
    'VPC Access connector name. Format: projects/{project}/locations/{location}/connectors/{connector}, where {project} can be project id or number. For more information on sending traffic to a VPC network via a connector, visit https://cloud.google.com/run/docs/configuring/vpc-connectors.',
  ),
  'egress?': type("'VPC_EGRESS_UNSPECIFIED' | 'ALL_TRAFFIC' | 'PRIVATE_RANGES_ONLY'").describe(
    'Traffic VPC egress settings. If not provided, it defaults to PRIVATE_RANGES_ONLY.',
  ),
  'networkInterfaces?': type(GoogleCloudRunV2NetworkInterfaceSchema)
    .array()
    .describe('Direct VPC egress settings. Currently only single network interface is supported.'),
}).describe(
  'VPC Access settings. For more information on sending traffic to a VPC network, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
)

export type GoogleCloudRunV2VpcAccess = typeof GoogleCloudRunV2VpcAccessSchema.infer

export const GoogleCloudRunV2TaskTemplateSchema = type({
  'containers?': type(GoogleCloudRunV2ContainerSchema)
    .array()
    .describe('Holds the single container that defines the unit of execution for this task.'),
  'encryptionKey?': type('string').describe(
    'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
  ),
  'executionEnvironment?': type(
    "'EXECUTION_ENVIRONMENT_UNSPECIFIED' | 'EXECUTION_ENVIRONMENT_GEN1' | 'EXECUTION_ENVIRONMENT_GEN2'",
  ).describe('The execution environment being used to host this Task.'),
  'maxRetries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of retries allowed per Task, before marking this Task failed. Defaults to 3.',
  ),
  'serviceAccount?': type('string').describe(
    "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
  ),
  'timeout?': type('string').describe(
    'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout. Defaults to 600 seconds.',
  ),
  'volumes?': type(GoogleCloudRunV2VolumeSchema)
    .array()
    .describe('A list of Volumes to make available to containers.'),
  'vpcAccess?': GoogleCloudRunV2VpcAccessSchema.describe(
    'VPC Access configuration to use for this Task. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  ),
}).describe('TaskTemplate describes the data a task should have when created from a template.')

export type GoogleCloudRunV2TaskTemplate = typeof GoogleCloudRunV2TaskTemplateSchema.infer

export const GoogleCloudRunV2ExecutionSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
  ),
  'cancelledCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of tasks which reached phase Cancelled.',
  ),
  'completionTime?': type('string').describe(
    'Output only. Represents time when the execution was completed. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'conditions?': type(GoogleCloudRunV2ConditionSchema)
    .array()
    .describe(
      'Output only. The Condition of this Execution, containing its readiness status, and detailed error information in case it did not reach the desired state.',
    ),
  'createTime?': type('string').describe(
    'Output only. Represents time when the execution was acknowledged by the execution controller. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'deleteTime?': type('string').describe(
    'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
  ),
  'etag?': type('string').describe(
    'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
  ),
  'expireTime?': type('string').describe(
    'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
  ),
  'failedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of tasks which reached phase Failed.',
  ),
  'generation?': type('string').describe(
    'Output only. A number that monotonically increases every time the user modifies the desired state.',
  ),
  'job?': type('string').describe('Output only. The name of the parent Job.'),
  'labels?': type({ '[string]': 'string' }).describe(
    "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
  ),
  'launchStage?': type(
    "'LAUNCH_STAGE_UNSPECIFIED' | 'UNIMPLEMENTED' | 'PRELAUNCH' | 'EARLY_ACCESS' | 'ALPHA' | 'BETA' | 'GA' | 'DEPRECATED'",
  ).describe(
    'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
  ),
  'logUri?': type('string').describe(
    'Output only. URI where logs for this execution can be found in Cloud Console.',
  ),
  'name?': type('string').describe('Output only. The unique name of this Execution.'),
  'observedGeneration?': type('string').describe(
    'Output only. The generation of this Execution. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'parallelism?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Specifies the maximum desired number of tasks the execution should run at any given time. Must be <= task_count. The actual number of tasks running in steady state will be less than this number when ((.spec.task_count - .status.successful) < .spec.parallelism), i.e. when the work left to do is less than max parallelism.',
  ),
  'reconciling?': type('boolean').describe(
    "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
  ),
  'retriedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of tasks which have retried at least once.',
  ),
  'runningCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of actively running tasks.',
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'startTime?': type('string').describe(
    'Output only. Represents time when the execution started to run. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'succeededCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of tasks which reached phase Succeeded.',
  ),
  'taskCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution.',
  ),
  'template?': GoogleCloudRunV2TaskTemplateSchema.describe(
    'Output only. The template used to create tasks for this execution.',
  ),
  'uid?': type('string').describe(
    'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
  ),
  'updateTime?': type('string').describe('Output only. The last-modified time.'),
}).describe(
  'Execution represents the configuration of a single execution. A execution an immutable resource that references a container image which is run to completion.',
)

export type GoogleCloudRunV2Execution = typeof GoogleCloudRunV2ExecutionSchema.infer

export const GoogleCloudRunV2ExecutionReferenceSchema = type({
  'completionTime?': type('string').describe('Creation timestamp of the execution.'),
  'createTime?': type('string').describe('Creation timestamp of the execution.'),
  'name?': type('string').describe('Name of the execution.'),
}).describe(
  'Reference to an Execution. Use /Executions.GetExecution with the given name to get full execution including the latest status.',
)

export type GoogleCloudRunV2ExecutionReference =
  typeof GoogleCloudRunV2ExecutionReferenceSchema.infer

export const GoogleCloudRunV2ExecutionTemplateSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 ExecutionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 ExecutionTemplate.",
  ),
  'parallelism?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the maximum desired number of tasks the execution should run at given time. Must be <= task_count. When the job is run, if this field is 0 or unset, the maximum possible value will be used for that execution. The actual number of tasks running in steady state will be less than this number when there are fewer tasks waiting to be completed remaining, i.e. when the work left to do is less than max parallelism.',
  ),
  'taskCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution. Defaults to 1.',
  ),
  'template?': GoogleCloudRunV2TaskTemplateSchema.describe(
    'Required. Describes the task(s) that will be created when executing an execution.',
  ),
}).describe(
  'ExecutionTemplate describes the data an execution should have when created from a template.',
)

export type GoogleCloudRunV2ExecutionTemplate = typeof GoogleCloudRunV2ExecutionTemplateSchema.infer

export const GoogleCloudRunV2JobSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
  ),
  'binaryAuthorization?': GoogleCloudRunV2BinaryAuthorizationSchema.describe(
    'Settings for the Binary Authorization feature.',
  ),
  'client?': type('string').describe('Arbitrary identifier for the API client.'),
  'clientVersion?': type('string').describe('Arbitrary version identifier for the API client.'),
  'conditions?': type(GoogleCloudRunV2ConditionSchema)
    .array()
    .describe(
      'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
    ),
  'createTime?': type('string').describe('Output only. The creation time.'),
  'creator?': type('string').describe('Output only. Email address of the authenticated creator.'),
  'deleteTime?': type('string').describe('Output only. The deletion time.'),
  'etag?': type('string').describe(
    'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
  ),
  'executionCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of executions created for this job.',
  ),
  'expireTime?': type('string').describe(
    'Output only. For a deleted resource, the time after which it will be permamently deleted.',
  ),
  'generation?': type('string').describe(
    'Output only. A number that monotonically increases every time the user modifies the desired state.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
  ),
  'lastModifier?': type('string').describe(
    'Output only. Email address of the last authenticated modifier.',
  ),
  'latestCreatedExecution?': GoogleCloudRunV2ExecutionReferenceSchema.describe(
    'Output only. Name of the last created execution.',
  ),
  'launchStage?': type(
    "'LAUNCH_STAGE_UNSPECIFIED' | 'UNIMPLEMENTED' | 'PRELAUNCH' | 'EARLY_ACCESS' | 'ALPHA' | 'BETA' | 'GA' | 'DEPRECATED'",
  ).describe(
    'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
  ),
  'name?': type('string').describe(
    'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
  ),
  'observedGeneration?': type('string').describe(
    'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'reconciling?': type('boolean').describe(
    'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'template?': GoogleCloudRunV2ExecutionTemplateSchema.describe(
    'Required. The template used to create executions for this Job.',
  ),
  'terminalCondition?': GoogleCloudRunV2ConditionSchema.describe(
    'Output only. The Condition of this Job, containing its readiness status, and detailed error information in case it did not reach the desired state.',
  ),
  'uid?': type('string').describe(
    'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
  ),
  'updateTime?': type('string').describe('Output only. The last-modified time.'),
}).describe(
  'Job represents the configuration of a single job, which references a container image that is run to completion.',
)

export type GoogleCloudRunV2Job = typeof GoogleCloudRunV2JobSchema.infer

export const GoogleCloudRunV2ListExecutionsResponseSchema = type({
  'executions?': type(GoogleCloudRunV2ExecutionSchema)
    .array()
    .describe('The resulting list of Executions.'),
  'nextPageToken?': type('string').describe(
    'A token indicating there are more items than page_size. Use it in the next ListExecutions request to continue.',
  ),
}).describe('Response message containing a list of Executions.')

export type GoogleCloudRunV2ListExecutionsResponse =
  typeof GoogleCloudRunV2ListExecutionsResponseSchema.infer

export const GoogleCloudRunV2ListJobsResponseSchema = type({
  'jobs?': type(GoogleCloudRunV2JobSchema).array().describe('The resulting list of Jobs.'),
  'nextPageToken?': type('string').describe(
    'A token indicating there are more items than page_size. Use it in the next ListJobs request to continue.',
  ),
}).describe('Response message containing a list of Jobs.')

export type GoogleCloudRunV2ListJobsResponse = typeof GoogleCloudRunV2ListJobsResponseSchema.infer

export const GoogleCloudRunV2RevisionScalingSchema = type({
  'maxInstanceCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum number of serving instances that this resource should have.'),
  'minInstanceCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Minimum number of serving instances that this resource should have.'),
}).describe('Settings for revision-level scaling settings.')

export type GoogleCloudRunV2RevisionScaling = typeof GoogleCloudRunV2RevisionScalingSchema.infer

export const GoogleCloudRunV2RevisionScalingStatusSchema = type({
  'desiredMinInstanceCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The current number of min instances provisioned for this revision.'),
}).describe('Effective settings for the current revision')

export type GoogleCloudRunV2RevisionScalingStatus =
  typeof GoogleCloudRunV2RevisionScalingStatusSchema.infer

export const GoogleCloudRunV2RevisionSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
  ),
  'conditions?': type(GoogleCloudRunV2ConditionSchema)
    .array()
    .describe(
      'Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.',
    ),
  'containers?': type(GoogleCloudRunV2ContainerSchema)
    .array()
    .describe('Holds the single container that defines the unit of execution for this Revision.'),
  'createTime?': type('string').describe('Output only. The creation time.'),
  'deleteTime?': type('string').describe(
    'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
  ),
  'encryptionKey?': type('string').describe(
    'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
  ),
  'encryptionKeyRevocationAction?': type(
    "'ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED' | 'PREVENT_NEW' | 'SHUTDOWN'",
  ).describe('The action to take if the encryption key is revoked.'),
  'encryptionKeyShutdownDuration?': type('string').describe(
    'If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.',
  ),
  'etag?': type('string').describe(
    'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
  ),
  'executionEnvironment?': type(
    "'EXECUTION_ENVIRONMENT_UNSPECIFIED' | 'EXECUTION_ENVIRONMENT_GEN1' | 'EXECUTION_ENVIRONMENT_GEN2'",
  ).describe('The execution environment being used to host this Revision.'),
  'expireTime?': type('string').describe(
    'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
  ),
  'generation?': type('string').describe(
    'Output only. A number that monotonically increases every time the user modifies the desired state.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.",
  ),
  'launchStage?': type(
    "'LAUNCH_STAGE_UNSPECIFIED' | 'UNIMPLEMENTED' | 'PRELAUNCH' | 'EARLY_ACCESS' | 'ALPHA' | 'BETA' | 'GA' | 'DEPRECATED'",
  ).describe(
    'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
  ),
  'logUri?': type('string').describe(
    'Output only. The Google Console URI to obtain logs for the Revision.',
  ),
  'maxInstanceRequestConcurrency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Sets the maximum number of requests that each serving instance can receive.'),
  'name?': type('string').describe('Output only. The unique name of this Revision.'),
  'observedGeneration?': type('string').describe(
    'Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'reconciling?': type('boolean').describe(
    "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.",
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'scaling?': GoogleCloudRunV2RevisionScalingSchema.describe('Scaling settings for this revision.'),
  'scalingStatus?': GoogleCloudRunV2RevisionScalingStatusSchema.describe(
    'Output only. The current effective scaling settings for the revision.',
  ),
  'service?': type('string').describe('Output only. The name of the parent service.'),
  'serviceAccount?': type('string').describe(
    'Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.',
  ),
  'sessionAffinity?': type('boolean').describe('Enable session affinity.'),
  'timeout?': type('string').describe('Max allowed time for an instance to respond to a request.'),
  'uid?': type('string').describe(
    'Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
  ),
  'updateTime?': type('string').describe('Output only. The last-modified time.'),
  'volumes?': type(GoogleCloudRunV2VolumeSchema)
    .array()
    .describe('A list of Volumes to make available to containers.'),
  'vpcAccess?': GoogleCloudRunV2VpcAccessSchema.describe(
    'VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  ),
}).describe(
  'A Revision is an immutable snapshot of code and configuration. A Revision references a container image. Revisions are only created by updates to its parent Service.',
)

export type GoogleCloudRunV2Revision = typeof GoogleCloudRunV2RevisionSchema.infer

export const GoogleCloudRunV2ListRevisionsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token indicating there are more items than page_size. Use it in the next ListRevisions request to continue.',
  ),
  'revisions?': type(GoogleCloudRunV2RevisionSchema)
    .array()
    .describe('The resulting list of Revisions.'),
}).describe('Response message containing a list of Revisions.')

export type GoogleCloudRunV2ListRevisionsResponse =
  typeof GoogleCloudRunV2ListRevisionsResponseSchema.infer

export const GoogleCloudRunV2ServiceScalingSchema = type({
  'minInstanceCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'total min instances for the service. This number of instances is divided among all revisions with specified traffic based on the percent of traffic they are receiving. (ALPHA)',
  ),
}).describe('Scaling settings applied at the service level rather than at the revision level.')

export type GoogleCloudRunV2ServiceScaling = typeof GoogleCloudRunV2ServiceScalingSchema.infer

export const GoogleCloudRunV2RevisionTemplateSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 RevisionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
  ),
  'containers?': type(GoogleCloudRunV2ContainerSchema)
    .array()
    .describe('Holds the single container that defines the unit of execution for this Revision.'),
  'encryptionKey?': type('string').describe(
    'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
  ),
  'executionEnvironment?': type(
    "'EXECUTION_ENVIRONMENT_UNSPECIFIED' | 'EXECUTION_ENVIRONMENT_GEN1' | 'EXECUTION_ENVIRONMENT_GEN2'",
  ).describe('The sandbox environment to host this Revision.'),
  'healthCheckDisabled?': type('boolean').describe(
    'Optional. Disables health checking containers during deployment.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 RevisionTemplate.",
  ),
  'maxInstanceRequestConcurrency?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Sets the maximum number of requests that each serving instance can receive.'),
  'revision?': type('string').describe(
    'The unique name for the revision. If this field is omitted, it will be automatically generated based on the Service name.',
  ),
  'scaling?': GoogleCloudRunV2RevisionScalingSchema.describe('Scaling settings for this Revision.'),
  'serviceAccount?': type('string').describe(
    "Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has. If not provided, the revision will use the project's default service account.",
  ),
  'sessionAffinity?': type('boolean').describe('Optional. Enable session affinity.'),
  'timeout?': type('string').describe('Max allowed time for an instance to respond to a request.'),
  'volumes?': type(GoogleCloudRunV2VolumeSchema)
    .array()
    .describe('A list of Volumes to make available to containers.'),
  'vpcAccess?': GoogleCloudRunV2VpcAccessSchema.describe(
    'VPC Access configuration to use for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  ),
}).describe(
  'RevisionTemplate describes the data a revision should have when created from a template.',
)

export type GoogleCloudRunV2RevisionTemplate = typeof GoogleCloudRunV2RevisionTemplateSchema.infer

export const GoogleCloudRunV2TrafficTargetSchema = type({
  'percent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies percent of the traffic to this Revision. This defaults to zero if unspecified.',
  ),
  'revision?': type('string').describe(
    'Revision to which to send this portion of traffic, if traffic allocation is by revision.',
  ),
  'tag?': type('string').describe(
    'Indicates a string to be part of the URI to exclusively reference this target.',
  ),
  'type?': type(
    "'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED' | 'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST' | 'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION'",
  ).describe('The allocation type for this traffic target.'),
}).describe(
  'Holds a single traffic routing entry for the Service. Allocations can be done to a specific Revision name, or pointing to the latest Ready Revision.',
)

export type GoogleCloudRunV2TrafficTarget = typeof GoogleCloudRunV2TrafficTargetSchema.infer

export const GoogleCloudRunV2TrafficTargetStatusSchema = type({
  'percent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies percent of the traffic to this Revision.',
  ),
  'revision?': type('string').describe('Revision to which this traffic is sent.'),
  'tag?': type('string').describe(
    'Indicates the string used in the URI to exclusively reference this target.',
  ),
  'type?': type(
    "'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED' | 'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST' | 'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION'",
  ).describe('The allocation type for this traffic target.'),
  'uri?': type('string').describe('Displays the target URI.'),
}).describe('Represents the observed state of a single `TrafficTarget` entry.')

export type GoogleCloudRunV2TrafficTargetStatus =
  typeof GoogleCloudRunV2TrafficTargetStatusSchema.infer

export const GoogleCloudRunV2ServiceSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
  ),
  'binaryAuthorization?': GoogleCloudRunV2BinaryAuthorizationSchema.describe(
    'Settings for the Binary Authorization feature.',
  ),
  'client?': type('string').describe('Arbitrary identifier for the API client.'),
  'clientVersion?': type('string').describe('Arbitrary version identifier for the API client.'),
  'conditions?': type(GoogleCloudRunV2ConditionSchema)
    .array()
    .describe(
      'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
    ),
  'createTime?': type('string').describe('Output only. The creation time.'),
  'creator?': type('string').describe('Output only. Email address of the authenticated creator.'),
  'customAudiences?': type('string[]').describe(
    'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
  ),
  'defaultUriDisabled?': type('boolean').describe(
    'Optional. Disables public resolution of the default URI of this service.',
  ),
  'deleteTime?': type('string').describe('Output only. The deletion time.'),
  'description?': type('string').describe(
    'User-provided description of the Service. This field currently has a 512-character limit.',
  ),
  'etag?': type('string').describe(
    'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
  ),
  'expireTime?': type('string').describe(
    'Output only. For a deleted resource, the time after which it will be permamently deleted.',
  ),
  'generation?': type('string').describe(
    'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
  ),
  'ingress?': type(
    "'INGRESS_TRAFFIC_UNSPECIFIED' | 'INGRESS_TRAFFIC_ALL' | 'INGRESS_TRAFFIC_INTERNAL_ONLY' | 'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER'",
  ).describe(
    'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
  ),
  'lastModifier?': type('string').describe(
    'Output only. Email address of the last authenticated modifier.',
  ),
  'latestCreatedRevision?': type('string').describe(
    'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'latestReadyRevision?': type('string').describe(
    'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'launchStage?': type(
    "'LAUNCH_STAGE_UNSPECIFIED' | 'UNIMPLEMENTED' | 'PRELAUNCH' | 'EARLY_ACCESS' | 'ALPHA' | 'BETA' | 'GA' | 'DEPRECATED'",
  ).describe(
    'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
  ),
  'name?': type('string').describe(
    'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
  ),
  'observedGeneration?': type('string').describe(
    'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
  ),
  'reconciling?': type('boolean').describe(
    'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'scaling?': GoogleCloudRunV2ServiceScalingSchema.describe(
    'Optional. Specifies service-level scaling settings',
  ),
  'template?': GoogleCloudRunV2RevisionTemplateSchema.describe(
    'Required. The template used to create revisions for this Service.',
  ),
  'terminalCondition?': GoogleCloudRunV2ConditionSchema.describe(
    'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'traffic?': type(GoogleCloudRunV2TrafficTargetSchema)
    .array()
    .describe(
      'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
    ),
  'trafficStatuses?': type(GoogleCloudRunV2TrafficTargetStatusSchema)
    .array()
    .describe(
      'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
    ),
  'uid?': type('string').describe(
    'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
  ),
  'updateTime?': type('string').describe('Output only. The last-modified time.'),
  'uri?': type('string').describe(
    'Output only. The main URI in which this Service is serving traffic.',
  ),
}).describe(
  'Service acts as a top-level container that manages a set of configurations and revision templates which implement a network service. Service exists to provide a singular abstraction which can be access controlled, reasoned about, and which encapsulates software lifecycle decisions such as rollout policy and team resource ownership.',
)

export type GoogleCloudRunV2Service = typeof GoogleCloudRunV2ServiceSchema.infer

export const GoogleCloudRunV2ListServicesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token indicating there are more items than page_size. Use it in the next ListServices request to continue.',
  ),
  'services?': type(GoogleCloudRunV2ServiceSchema)
    .array()
    .describe('The resulting list of Services.'),
}).describe('Response message containing a list of Services.')

export type GoogleCloudRunV2ListServicesResponse =
  typeof GoogleCloudRunV2ListServicesResponseSchema.infer

export const GoogleRpcStatusSchema = type({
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

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleCloudRunV2TaskAttemptResultSchema = type({
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The exit code of this attempt. This may be unset if the container was unable to exit cleanly with a code due to some other failure. See status field for possible failure details.',
  ),
  'status?': GoogleRpcStatusSchema.describe(
    'Output only. The status of this attempt. If the status code is OK, then the attempt succeeded.',
  ),
}).describe('Result of a task attempt.')

export type GoogleCloudRunV2TaskAttemptResult = typeof GoogleCloudRunV2TaskAttemptResultSchema.infer

export const GoogleCloudRunV2TaskSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
  ),
  'completionTime?': type('string').describe(
    'Output only. Represents time when the Task was completed. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'conditions?': type(GoogleCloudRunV2ConditionSchema)
    .array()
    .describe(
      'Output only. The Condition of this Task, containing its readiness status, and detailed error information in case it did not reach the desired state.',
    ),
  'containers?': type(GoogleCloudRunV2ContainerSchema)
    .array()
    .describe('Holds the single container that defines the unit of execution for this task.'),
  'createTime?': type('string').describe(
    'Output only. Represents time when the task was created by the system. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'deleteTime?': type('string').describe(
    'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
  ),
  'encryptionKey?': type('string').describe(
    'Output only. A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
  ),
  'etag?': type('string').describe(
    'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
  ),
  'execution?': type('string').describe('Output only. The name of the parent Execution.'),
  'executionEnvironment?': type(
    "'EXECUTION_ENVIRONMENT_UNSPECIFIED' | 'EXECUTION_ENVIRONMENT_GEN1' | 'EXECUTION_ENVIRONMENT_GEN2'",
  ).describe('The execution environment being used to host this Task.'),
  'expireTime?': type('string').describe(
    'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
  ),
  'generation?': type('string').describe(
    'Output only. A number that monotonically increases every time the user modifies the desired state.',
  ),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Index of the Task, unique per execution, and beginning at 0.',
  ),
  'job?': type('string').describe('Output only. The name of the parent Job.'),
  'labels?': type({ '[string]': 'string' }).describe(
    "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
  ),
  'lastAttemptResult?': GoogleCloudRunV2TaskAttemptResultSchema.describe(
    'Output only. Result of the last attempt of this Task.',
  ),
  'logUri?': type('string').describe(
    'Output only. URI where logs for this execution can be found in Cloud Console.',
  ),
  'maxRetries?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of retries allowed per Task, before marking this Task failed.',
  ),
  'name?': type('string').describe('Output only. The unique name of this Task.'),
  'observedGeneration?': type('string').describe(
    'Output only. The generation of this Task. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.',
  ),
  'reconciling?': type('boolean').describe(
    "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
  ),
  'retried?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The number of times this Task was retried. Tasks are retried when they fail up to the maxRetries limit.',
  ),
  'satisfiesPzs?': type('boolean').describe('Output only. Reserved for future use.'),
  'scheduledTime?': type('string').describe(
    'Output only. Represents time when the task was scheduled to run by the system. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'serviceAccount?': type('string').describe(
    "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
  ),
  'startTime?': type('string').describe(
    'Output only. Represents time when the task started to run. It is not guaranteed to be set in happens-before order across separate operations.',
  ),
  'timeout?': type('string').describe(
    'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout.',
  ),
  'uid?': type('string').describe(
    'Output only. Server assigned unique identifier for the Task. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
  ),
  'updateTime?': type('string').describe('Output only. The last-modified time.'),
  'volumes?': type(GoogleCloudRunV2VolumeSchema)
    .array()
    .describe('A list of Volumes to make available to containers.'),
  'vpcAccess?': GoogleCloudRunV2VpcAccessSchema.describe(
    'Output only. VPC Access configuration to use for this Task. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  ),
}).describe('Task represents a single run of a container to completion.')

export type GoogleCloudRunV2Task = typeof GoogleCloudRunV2TaskSchema.infer

export const GoogleCloudRunV2ListTasksResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token indicating there are more items than page_size. Use it in the next ListTasks request to continue.',
  ),
  'tasks?': type(GoogleCloudRunV2TaskSchema).array().describe('The resulting list of Tasks.'),
}).describe('Response message containing a list of Tasks.')

export type GoogleCloudRunV2ListTasksResponse = typeof GoogleCloudRunV2ListTasksResponseSchema.infer

export const GoogleCloudRunV2OverridesSchema = type({
  'containerOverrides?': type(GoogleCloudRunV2ContainerOverrideSchema)
    .array()
    .describe('Per container override specification.'),
  'taskCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. The desired number of tasks the execution should run. Will replace existing task_count value.',
  ),
  'timeout?': type('string').describe(
    'Duration in seconds the task may be active before the system will actively try to mark it failed and kill associated containers. Will replace existing timeout_seconds value.',
  ),
}).describe('RunJob Overrides that contains Execution fields to be overridden.')

export type GoogleCloudRunV2Overrides = typeof GoogleCloudRunV2OverridesSchema.infer

export const GoogleCloudRunV2RunJobRequestSchema = type({
  'etag?': type('string').describe(
    'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
  ),
  'overrides?': GoogleCloudRunV2OverridesSchema.describe(
    'Overrides specification for a given execution of a job. If provided, overrides will be applied to update the execution or task spec.',
  ),
  'validateOnly?': type('boolean').describe(
    'Indicates that the request should be validated without actually deleting any resources.',
  ),
}).describe('Request message to create a new Execution of a Job.')

export type GoogleCloudRunV2RunJobRequest = typeof GoogleCloudRunV2RunJobRequestSchema.infer

export const GoogleIamV1AuditLogConfigSchema = type({
  'exemptedMembers?': type('string[]').describe(
    'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
  ),
  'logType?': type("'LOG_TYPE_UNSPECIFIED' | 'ADMIN_READ' | 'DATA_WRITE' | 'DATA_READ'").describe(
    'The log type that this config enables.',
  ),
}).describe(
  'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
)

export type GoogleIamV1AuditLogConfig = typeof GoogleIamV1AuditLogConfigSchema.infer

export const GoogleIamV1AuditConfigSchema = type({
  'auditLogConfigs?': type(GoogleIamV1AuditLogConfigSchema)
    .array()
    .describe('The configuration for logging of each type of permission.'),
  'service?': type('string').describe(
    'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
  ),
}).describe(
  'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
)

export type GoogleIamV1AuditConfig = typeof GoogleIamV1AuditConfigSchema.infer

export const GoogleTypeExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
)

export type GoogleTypeExpr = typeof GoogleTypeExprSchema.infer

export const GoogleIamV1BindingSchema = type({
  'condition?': GoogleTypeExprSchema.describe(
    'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
  'members?': type('string[]').describe(
    'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
  ),
  'role?': type('string').describe(
    'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
  ),
}).describe('Associates `members`, or principals, with a `role`.')

export type GoogleIamV1Binding = typeof GoogleIamV1BindingSchema.infer

export const GoogleIamV1PolicySchema = type({
  'auditConfigs?': type(GoogleIamV1AuditConfigSchema)
    .array()
    .describe('Specifies cloud audit logging configuration for this policy.'),
  'bindings?': type(GoogleIamV1BindingSchema)
    .array()
    .describe(
      'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    ),
  'etag?': type('string').describe(
    '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
  ),
  'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
  ),
}).describe(
  'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
)

export type GoogleIamV1Policy = typeof GoogleIamV1PolicySchema.infer

export const GoogleIamV1SetIamPolicyRequestSchema = type({
  'policy?': GoogleIamV1PolicySchema.describe(
    'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
  ),
  'updateMask?': type('string').describe(
    'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
  ),
}).describe('Request message for `SetIamPolicy` method.')

export type GoogleIamV1SetIamPolicyRequest = typeof GoogleIamV1SetIamPolicyRequestSchema.infer

export const GoogleIamV1TestIamPermissionsRequestSchema = type({
  'permissions?': type('string[]').describe(
    'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
  ),
}).describe('Request message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsRequest =
  typeof GoogleIamV1TestIamPermissionsRequestSchema.infer

export const GoogleIamV1TestIamPermissionsResponseSchema = type({
  'permissions?': type('string[]').describe(
    'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
  ),
}).describe('Response message for `TestIamPermissions` method.')

export type GoogleIamV1TestIamPermissionsResponse =
  typeof GoogleIamV1TestIamPermissionsResponseSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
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
    'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleLongrunningWaitOperationRequestSchema = type({
  'timeout?': type('string').describe(
    'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
  ),
}).describe('The request message for Operations.WaitOperation.')

export type GoogleLongrunningWaitOperationRequest =
  typeof GoogleLongrunningWaitOperationRequestSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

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

export const getV2NameHandler = defineHandler({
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
  response: { '~standard': GoogleCloudRunV2RevisionSchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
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
      'etag?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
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
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRunV2ServiceSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV2NameOperationsHandler = defineHandler({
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
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV2NameCancelHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRunV2CancelExecutionRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV2NameRunHandler = defineHandler({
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
  json: { '~standard': GoogleCloudRunV2RunJobRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV2NameWaitHandler = defineHandler({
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
  json: { '~standard': GoogleLongrunningWaitOperationRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV2ParentExecutionsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRunV2ListExecutionsResponseSchema['~standard'] },
})

export const getV2ParentJobsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRunV2ListJobsResponseSchema['~standard'] },
})

export const postV2ParentJobsHandler = defineHandler({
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRunV2JobSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV2ParentRevisionsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRunV2ListRevisionsResponseSchema['~standard'] },
})

export const getV2ParentServicesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRunV2ListServicesResponseSchema['~standard'] },
})

export const postV2ParentServicesHandler = defineHandler({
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
      'serviceId?': 'string',
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': GoogleCloudRunV2ServiceSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV2ParentTasksHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudRunV2ListTasksResponseSchema['~standard'] },
})

export const getV2ResourceGetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': GoogleIamV1SetIamPolicyRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1PolicySchema['~standard'] },
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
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
  json: { '~standard': GoogleIamV1TestIamPermissionsRequestSchema['~standard'] },
  response: { '~standard': GoogleIamV1TestIamPermissionsResponseSchema['~standard'] },
})
