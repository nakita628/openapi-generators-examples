import { t } from 'elysia'

export const GoogleCloudRunV2BinaryAuthorizationSchema = t.Object(
  {
    breakglassJustification: t.Optional(
      t.String({
        description:
          'If present, indicates to use Breakglass using this justification. If use_default is False, then it must be empty. For more information on breakglass, see https://cloud.google.com/binary-authorization/docs/using-breakglass',
      }),
    ),
    useDefault: t.Optional(
      t.Boolean({
        description:
          "If True, indicates to use the default project's binary authorization policy. If False, binary authorization will be disabled.",
      }),
    ),
  },
  { description: 'Settings for Binary Authorization feature.' },
)

export const GoogleCloudRunV2CancelExecutionRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description:
          'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
      }),
    ),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'Indicates that the request should be validated without actually cancelling any resources.',
      }),
    ),
  },
  { description: 'Request message for deleting an Execution.' },
)

export const GoogleCloudRunV2CloudSqlInstanceSchema = t.Object(
  {
    instances: t.Optional(
      t.Array(t.String(), {
        description:
          'The Cloud SQL instance connection names, as can be found in https://console.cloud.google.com/sql/instances. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run. Format: {project}:{location}:{instance}',
      }),
    ),
  },
  {
    description:
      'Represents a set of Cloud SQL instances. Each one will be available under /cloudsql/[instance]. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
  },
)

export const GoogleCloudRunV2ConditionSchema = t.Object(
  {
    executionReason: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_REASON_UNDEFINED',
          'JOB_STATUS_SERVICE_POLLING_ERROR',
          'NON_ZERO_EXIT_CODE',
          'CANCELLED',
          'CANCELLING',
          'DELETED',
        ],
        { description: 'A reason for the execution condition.', default: undefined },
      ),
    ),
    lastTransitionTime: t.Optional(
      t.String({ description: 'Last time the condition transitioned from one status to another.' }),
    ),
    message: t.Optional(
      t.String({
        description: 'Human readable message indicating details about the current status.',
      }),
    ),
    reason: t.Optional(
      t.UnionEnum(
        [
          'COMMON_REASON_UNDEFINED',
          'UNKNOWN',
          'REVISION_FAILED',
          'PROGRESS_DEADLINE_EXCEEDED',
          'CONTAINER_MISSING',
          'CONTAINER_PERMISSION_DENIED',
          'CONTAINER_IMAGE_UNAUTHORIZED',
          'CONTAINER_IMAGE_AUTHORIZATION_CHECK_FAILED',
          'ENCRYPTION_KEY_PERMISSION_DENIED',
          'ENCRYPTION_KEY_CHECK_FAILED',
          'SECRETS_ACCESS_CHECK_FAILED',
          'WAITING_FOR_OPERATION',
          'IMMEDIATE_RETRY',
          'POSTPONED_RETRY',
          'INTERNAL',
        ],
        { description: 'A common (service-level) reason for this condition.', default: undefined },
      ),
    ),
    revisionReason: t.Optional(
      t.UnionEnum(
        [
          'REVISION_REASON_UNDEFINED',
          'PENDING',
          'RESERVE',
          'RETIRED',
          'RETIRING',
          'RECREATING',
          'HEALTH_CHECK_CONTAINER_ERROR',
          'CUSTOMIZED_PATH_RESPONSE_PENDING',
          'MIN_INSTANCES_NOT_PROVISIONED',
          'ACTIVE_REVISION_LIMIT_REACHED',
          'NO_DEPLOYMENT',
          'HEALTH_CHECK_SKIPPED',
          'MIN_INSTANCES_WARMING',
        ],
        { description: 'A reason for the revision condition.', default: undefined },
      ),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'], {
        description: 'How to interpret failures of this condition, one of Error, Warning, Info',
        default: undefined,
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'CONDITION_PENDING',
          'CONDITION_RECONCILING',
          'CONDITION_FAILED',
          'CONDITION_SUCCEEDED',
        ],
        { description: 'State of the condition.', default: undefined },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          'type is used to communicate the status of the reconciliation process. See also: https://github.com/knative/serving/blob/main/docs/spec/errors.md#error-conditions-and-reporting Types common to all resources include: * "Ready": True when the Resource is ready.',
      }),
    ),
  },
  { description: 'Defines a status condition for a resource.' },
)

export const GoogleCloudRunV2SecretKeySelectorSchema = t.Object(
  {
    secret: t.Optional(
      t.String({
        description:
          'Required. The name of the secret in Cloud Secret Manager. Format: {secret_name} if the secret is in the same project. projects/{project}/secrets/{secret_name} if the secret is in a different project.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          "The Cloud Secret Manager secret version. Can be 'latest' for the latest version, an integer for a specific version, or a version alias.",
      }),
    ),
  },
  { description: 'SecretEnvVarSource represents a source for the value of an EnvVar.' },
)

export const GoogleCloudRunV2EnvVarSourceSchema = t.Object(
  { secretKeyRef: t.Optional(GoogleCloudRunV2SecretKeySelectorSchema) },
  { description: 'EnvVarSource represents a source for the value of an EnvVar.' },
)

export const GoogleCloudRunV2EnvVarSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the environment variable. Must not exceed 32768 characters.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'Variable references $(VAR_NAME) are expanded using the previous defined environment variables in the container and any route environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. The $(VAR_NAME) syntax can be escaped with a double $$, ie: $$(VAR_NAME). Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "", and the maximum length is 32768 bytes.',
      }),
    ),
    valueSource: t.Optional(GoogleCloudRunV2EnvVarSourceSchema),
  },
  { description: 'EnvVar represents an environment variable present in a Container.' },
)

export const GoogleCloudRunV2GRPCActionSchema = t.Object(
  {
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Port number of the gRPC service. Number must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md ). If this is not specified, the default behavior is defined by gRPC.',
      }),
    ),
  },
  { description: 'GRPCAction describes an action involving a GRPC port.' },
)

export const GoogleCloudRunV2HTTPHeaderSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. The header field name' })),
    value: t.Optional(t.String({ description: 'The header field value' })),
  },
  { description: 'HTTPHeader describes a custom header to be used in HTTP probes' },
)

export const GoogleCloudRunV2HTTPGetActionSchema = t.Object(
  {
    httpHeaders: t.Optional(
      t.Array(GoogleCloudRunV2HTTPHeaderSchema, {
        description: 'Custom headers to set in the request. HTTP allows repeated headers.',
      }),
    ),
    path: t.Optional(
      t.String({ description: "Path to access on the HTTP server. Defaults to '/'." }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      }),
    ),
  },
  { description: 'HTTPGetAction describes an action based on HTTP Get requests.' },
)

export const GoogleCloudRunV2TCPSocketActionSchema = t.Object(
  {
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      }),
    ),
  },
  { description: 'TCPSocketAction describes an action based on opening a socket' },
)

export const GoogleCloudRunV2ProbeSchema = t.Object(
  {
    failureThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
      }),
    ),
    grpc: t.Optional(GoogleCloudRunV2GRPCActionSchema),
    httpGet: t.Optional(GoogleCloudRunV2HTTPGetActionSchema),
    initialDelaySeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of seconds after the container has started before the probe is initiated. Defaults to 0 seconds. Minimum value is 0. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240.',
      }),
    ),
    periodSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240. Must be greater or equal than timeout_seconds.',
      }),
    ),
    tcpSocket: t.Optional(GoogleCloudRunV2TCPSocketActionSchema),
    timeoutSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 3600. Must be smaller than period_seconds.',
      }),
    ),
  },
  {
    description:
      'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
  },
)

export const GoogleCloudRunV2ContainerPortSchema = t.Object(
  {
    containerPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Port number the container listens on. This must be a valid TCP port number, 0 < container_port < 65536.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'If specified, used to specify which protocol to use. Allowed values are "http1" and "h2c".',
      }),
    ),
  },
  { description: 'ContainerPort represents a network port in a single container.' },
)

export const GoogleCloudRunV2ResourceRequirementsSchema = t.Object(
  {
    cpuIdle: t.Optional(
      t.Boolean({
        description:
          'Determines whether CPU is only allocated during requests (true by default). However, if ResourceRequirements is set, the caller must explicitly set this field to true to preserve the default behavior.',
      }),
    ),
    limits: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Only `memory` and `cpu` keys in the map are supported. Notes: * The only supported values for CPU are '1', '2', '4', and '8'. Setting 4 CPU requires at least 2Gi of memory. For more information, go to https://cloud.google.com/run/docs/configuring/cpu. * For supported 'memory' values and syntax, go to https://cloud.google.com/run/docs/configuring/memory-limits",
      }),
    ),
    startupCpuBoost: t.Optional(
      t.Boolean({
        description:
          'Determines whether CPU should be boosted on startup of a new container instance above the requested CPU threshold, this can help reduce cold-start latency.',
      }),
    ),
  },
  { description: 'ResourceRequirements describes the compute resource requirements.' },
)

export const GoogleCloudRunV2VolumeMountSchema = t.Object(
  {
    mountPath: t.Optional(
      t.String({
        description:
          "Required. Path within the container at which the volume should be mounted. Must not contain ':'. For Cloud SQL volumes, it can be left empty, or must otherwise be `/cloudsql`. All instances defined in the Volume will be available as `/cloudsql/[instance]`. For more information on Cloud SQL volumes, visit https://cloud.google.com/sql/docs/mysql/connect-run",
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. This must match the Name of a Volume.' })),
  },
  { description: 'VolumeMount describes a mounting of a Volume within a container.' },
)

export const GoogleCloudRunV2ContainerSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description:
          "Arguments to the entrypoint. The docker image's CMD is used if this is not provided.",
      }),
    ),
    command: t.Optional(
      t.Array(t.String(), {
        description:
          "Entrypoint array. Not executed within a shell. The docker image's ENTRYPOINT is used if this is not provided.",
      }),
    ),
    dependsOn: t.Optional(
      t.Array(t.String(), {
        description: 'Names of the containers that must start before this container.',
      }),
    ),
    env: t.Optional(
      t.Array(GoogleCloudRunV2EnvVarSchema, {
        description: 'List of environment variables to set in the container.',
      }),
    ),
    image: t.Optional(
      t.String({
        description:
          'Required. Name of the container image in Dockerhub, Google Artifact Registry, or Google Container Registry. If the host is not provided, Dockerhub is assumed.',
      }),
    ),
    livenessProbe: t.Optional(GoogleCloudRunV2ProbeSchema),
    name: t.Optional(
      t.String({ description: 'Name of the container specified as a DNS_LABEL (RFC 1123).' }),
    ),
    ports: t.Optional(
      t.Array(GoogleCloudRunV2ContainerPortSchema, {
        description:
          'List of ports to expose from the container. Only a single port can be specified. The specified ports must be listening on all interfaces (0.0.0.0) within the container to be accessible. If omitted, a port number will be chosen and passed to the container through the PORT environment variable for the container to listen on.',
      }),
    ),
    resources: t.Optional(GoogleCloudRunV2ResourceRequirementsSchema),
    startupProbe: t.Optional(GoogleCloudRunV2ProbeSchema),
    volumeMounts: t.Optional(
      t.Array(GoogleCloudRunV2VolumeMountSchema, {
        description: "Volume to mount into the container's filesystem.",
      }),
    ),
    workingDir: t.Optional(
      t.String({
        description:
          "Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image.",
      }),
    ),
  },
  {
    description:
      'A single application container. This specifies both the container to run, the command to run in the container and the arguments to supply to it. Note that additional arguments can be supplied by the system to the container at runtime.',
  },
)

export const GoogleCloudRunV2ContainerOverrideSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Arguments to the entrypoint. Will replace existing args for override.',
      }),
    ),
    clearArgs: t.Optional(
      t.Boolean({
        description: 'Optional. True if the intention is to clear out existing args list.',
      }),
    ),
    env: t.Optional(
      t.Array(GoogleCloudRunV2EnvVarSchema, {
        description:
          'List of environment variables to set in the container. Will be merged with existing env for override.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'The name of the container specified as a DNS_LABEL.' }),
    ),
  },
  { description: 'Per-container override specification.' },
)

export const GoogleCloudRunV2EmptyDirVolumeSourceSchema = t.Object(
  {
    medium: t.Optional(
      t.UnionEnum(['MEDIUM_UNSPECIFIED', 'MEMORY'], {
        description:
          'The medium on which the data is stored. Acceptable values today is only MEMORY or none. When none, the default will currently be backed by memory but could change over time. +optional',
        default: undefined,
      }),
    ),
    sizeLimit: t.Optional(
      t.String({
        description:
          'Limit on the storage usable by this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers. The default is nil which means that the limit is undefined. More info: https://cloud.google.com/run/docs/configuring/in-memory-volumes#configure-volume. Info in Kubernetes: https://kubernetes.io/docs/concepts/storage/volumes/#emptydir',
      }),
    ),
  },
  {
    description:
      'In memory (tmpfs) ephemeral storage. It is ephemeral in the sense that when the sandbox is taken down, the data is destroyed with it (it does not persist across sandbox runs).',
  },
)

export const GoogleCloudRunV2GCSVolumeSourceSchema = t.Object(
  {
    bucket: t.Optional(t.String({ description: 'GCS Bucket name' })),
    readOnly: t.Optional(t.Boolean({ description: 'If true, mount the GCS bucket as read-only' })),
  },
  { description: 'Represents a GCS Bucket mounted as a volume.' },
)

export const GoogleCloudRunV2NFSVolumeSourceSchema = t.Object(
  {
    path: t.Optional(t.String({ description: 'Path that is exported by the NFS server.' })),
    readOnly: t.Optional(t.Boolean({ description: 'If true, mount the NFS volume as read only' })),
    server: t.Optional(t.String({ description: 'Hostname or IP address of the NFS server' })),
  },
  { description: 'Represents an NFS mount.' },
)

export const GoogleCloudRunV2VersionToPathSchema = t.Object(
  {
    mode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Integer octal mode bits to use on this file, must be a value between 01 and 0777 (octal). If 0 or not set, the Volume's default mode will be used. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.",
      }),
    ),
    path: t.Optional(
      t.String({ description: 'Required. The relative path of the secret in the container.' }),
    ),
    version: t.Optional(
      t.String({
        description:
          "The Cloud Secret Manager secret version. Can be 'latest' for the latest value, or an integer or a secret alias for a specific version.",
      }),
    ),
  },
  {
    description:
      "VersionToPath maps a specific version of a secret to a relative file to mount to, relative to VolumeMount's mount_path.",
  },
)

export const GoogleCloudRunV2SecretVolumeSourceSchema = t.Object(
  {
    defaultMode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Integer representation of mode bits to use on created files by default. Must be a value between 0000 and 0777 (octal), defaulting to 0444. Directories within the path are not affected by this setting. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set. This might be in conflict with other options that affect the file mode, like fsGroup, and as a result, other mode bits could be set.',
      }),
    ),
    items: t.Optional(
      t.Array(GoogleCloudRunV2VersionToPathSchema, {
        description:
          'If unspecified, the volume will expose a file whose name is the secret, relative to VolumeMount.mount_path. If specified, the key will be used as the version to fetch from Cloud Secret Manager and the path will be the name of the file exposed in the volume. When items are defined, they must specify a path and a version.',
      }),
    ),
    secret: t.Optional(
      t.String({
        description:
          'Required. The name of the secret in Cloud Secret Manager. Format: {secret} if the secret is in the same project. projects/{project}/secrets/{secret} if the secret is in a different project.',
      }),
    ),
  },
  {
    description:
      "The secret's value will be presented as the content of a file whose name is defined in the item path. If no items are defined, the name of the file is the secret.",
  },
)

export const GoogleCloudRunV2VolumeSchema = t.Object(
  {
    cloudSqlInstance: t.Optional(GoogleCloudRunV2CloudSqlInstanceSchema),
    emptyDir: t.Optional(GoogleCloudRunV2EmptyDirVolumeSourceSchema),
    gcs: t.Optional(GoogleCloudRunV2GCSVolumeSourceSchema),
    name: t.Optional(t.String({ description: "Required. Volume's name." })),
    nfs: t.Optional(GoogleCloudRunV2NFSVolumeSourceSchema),
    secret: t.Optional(GoogleCloudRunV2SecretVolumeSourceSchema),
  },
  { description: 'Volume represents a named volume in a container.' },
)

export const GoogleCloudRunV2NetworkInterfaceSchema = t.Object(
  {
    network: t.Optional(
      t.String({
        description:
          'The VPC network that the Cloud Run resource will be able to send traffic to. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If network is not specified, it will be looked up from the subnetwork.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'The VPC subnetwork that the Cloud Run resource will get IPs from. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If subnetwork is not specified, the subnetwork with the same name with the network will be used.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), { description: 'Network tags applied to this Cloud Run resource.' }),
    ),
  },
  { description: 'Direct VPC egress settings.' },
)

export const GoogleCloudRunV2VpcAccessSchema = t.Object(
  {
    connector: t.Optional(
      t.String({
        description:
          'VPC Access connector name. Format: projects/{project}/locations/{location}/connectors/{connector}, where {project} can be project id or number. For more information on sending traffic to a VPC network via a connector, visit https://cloud.google.com/run/docs/configuring/vpc-connectors.',
      }),
    ),
    egress: t.Optional(
      t.UnionEnum(['VPC_EGRESS_UNSPECIFIED', 'ALL_TRAFFIC', 'PRIVATE_RANGES_ONLY'], {
        description:
          'Traffic VPC egress settings. If not provided, it defaults to PRIVATE_RANGES_ONLY.',
        default: undefined,
      }),
    ),
    networkInterfaces: t.Optional(
      t.Array(GoogleCloudRunV2NetworkInterfaceSchema, {
        description:
          'Direct VPC egress settings. Currently only single network interface is supported.',
      }),
    ),
  },
  {
    description:
      'VPC Access settings. For more information on sending traffic to a VPC network, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  },
)

export const GoogleCloudRunV2TaskTemplateSchema = t.Object(
  {
    containers: t.Optional(
      t.Array(GoogleCloudRunV2ContainerSchema, {
        description: 'Holds the single container that defines the unit of execution for this task.',
      }),
    ),
    encryptionKey: t.Optional(
      t.String({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      }),
    ),
    executionEnvironment: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_ENVIRONMENT_UNSPECIFIED',
          'EXECUTION_ENVIRONMENT_GEN1',
          'EXECUTION_ENVIRONMENT_GEN2',
        ],
        {
          description: 'The execution environment being used to host this Task.',
          default: undefined,
        },
      ),
    ),
    maxRetries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of retries allowed per Task, before marking this Task failed. Defaults to 3.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout. Defaults to 600 seconds.',
      }),
    ),
    volumes: t.Optional(
      t.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: t.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    description: 'TaskTemplate describes the data a task should have when created from a template.',
  },
)

export const GoogleCloudRunV2ExecutionSchema = t.Object(
  {
    annotations: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      }),
    ),
    cancelledCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of tasks which reached phase Cancelled.',
        readOnly: true,
      }),
    ),
    completionTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the execution was completed. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Condition of this Execution, containing its readiness status, and detailed error information in case it did not reach the desired state.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the execution was acknowledged by the execution controller. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    failedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of tasks which reached phase Failed.',
        readOnly: true,
      }),
    ),
    generation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    job: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the parent Job.', readOnly: true }),
    ),
    labels: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
        readOnly: true,
      }),
    ),
    launchStage: t.Optional(
      t.UnionEnum(
        [
          'LAUNCH_STAGE_UNSPECIFIED',
          'UNIMPLEMENTED',
          'PRELAUNCH',
          'EARLY_ACCESS',
          'ALPHA',
          'BETA',
          'GA',
          'DEPRECATED',
        ],
        {
          description:
            'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
          default: undefined,
        },
      ),
    ),
    logUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. URI where logs for this execution can be found in Cloud Console.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The unique name of this Execution.', readOnly: true }),
    ),
    observedGeneration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The generation of this Execution. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    parallelism: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. Specifies the maximum desired number of tasks the execution should run at any given time. Must be <= task_count. The actual number of tasks running in steady state will be less than this number when ((.spec.task_count - .status.successful) < .spec.parallelism), i.e. when the work left to do is less than max parallelism.',
        readOnly: true,
      }),
    ),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      }),
    ),
    retriedCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of tasks which have retried at least once.',
        readOnly: true,
      }),
    ),
    runningCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of actively running tasks.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the execution started to run. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    succeededCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of tasks which reached phase Succeeded.',
        readOnly: true,
      }),
    ),
    taskCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution.',
        readOnly: true,
      }),
    ),
    template: t.ReadonlyOptional(GoogleCloudRunV2TaskTemplateSchema),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
  },
  {
    description:
      'Execution represents the configuration of a single execution. A execution an immutable resource that references a container image which is run to completion.',
  },
)

export const GoogleCloudRunV2ExecutionReferenceSchema = t.Object(
  {
    completionTime: t.Optional(t.String({ description: 'Creation timestamp of the execution.' })),
    createTime: t.Optional(t.String({ description: 'Creation timestamp of the execution.' })),
    name: t.Optional(t.String({ description: 'Name of the execution.' })),
  },
  {
    description:
      'Reference to an Execution. Use /Executions.GetExecution with the given name to get full execution including the latest status.',
  },
)

export const GoogleCloudRunV2ExecutionTemplateSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 ExecutionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 ExecutionTemplate.",
      }),
    ),
    parallelism: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the maximum desired number of tasks the execution should run at given time. Must be <= task_count. When the job is run, if this field is 0 or unset, the maximum possible value will be used for that execution. The actual number of tasks running in steady state will be less than this number when there are fewer tasks waiting to be completed remaining, i.e. when the work left to do is less than max parallelism.',
      }),
    ),
    taskCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution. Defaults to 1.',
      }),
    ),
    template: t.Optional(GoogleCloudRunV2TaskTemplateSchema),
  },
  {
    description:
      'ExecutionTemplate describes the data an execution should have when created from a template.',
  },
)

export const GoogleCloudRunV2JobSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    binaryAuthorization: t.Optional(GoogleCloudRunV2BinaryAuthorizationSchema),
    client: t.Optional(t.String({ description: 'Arbitrary identifier for the API client.' })),
    clientVersion: t.Optional(
      t.String({ description: 'Arbitrary version identifier for the API client.' }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    creator: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Email address of the authenticated creator.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The deletion time.', readOnly: true }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    executionCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of executions created for this job.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted.',
        readOnly: true,
      }),
    ),
    generation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
      }),
    ),
    lastModifier: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Email address of the last authenticated modifier.',
        readOnly: true,
      }),
    ),
    latestCreatedExecution: t.ReadonlyOptional(GoogleCloudRunV2ExecutionReferenceSchema),
    launchStage: t.Optional(
      t.UnionEnum(
        [
          'LAUNCH_STAGE_UNSPECIFIED',
          'UNIMPLEMENTED',
          'PRELAUNCH',
          'EARLY_ACCESS',
          'ALPHA',
          'BETA',
          'GA',
          'DEPRECATED',
        ],
        {
          description:
            'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
      }),
    ),
    observedGeneration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    template: t.Optional(GoogleCloudRunV2ExecutionTemplateSchema),
    terminalCondition: t.ReadonlyOptional(GoogleCloudRunV2ConditionSchema),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
  },
  {
    description:
      'Job represents the configuration of a single job, which references a container image that is run to completion.',
  },
)

export const GoogleCloudRunV2ListExecutionsResponseSchema = t.Object(
  {
    executions: t.Optional(
      t.Array(GoogleCloudRunV2ExecutionSchema, {
        description: 'The resulting list of Executions.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListExecutions request to continue.',
      }),
    ),
  },
  { description: 'Response message containing a list of Executions.' },
)

export const GoogleCloudRunV2ListJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(
      t.Array(GoogleCloudRunV2JobSchema, { description: 'The resulting list of Jobs.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListJobs request to continue.',
      }),
    ),
  },
  { description: 'Response message containing a list of Jobs.' },
)

export const GoogleCloudRunV2RevisionScalingSchema = t.Object(
  {
    maxInstanceCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of serving instances that this resource should have.',
      }),
    ),
    minInstanceCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum number of serving instances that this resource should have.',
      }),
    ),
  },
  { description: 'Settings for revision-level scaling settings.' },
)

export const GoogleCloudRunV2RevisionScalingStatusSchema = t.Object(
  {
    desiredMinInstanceCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current number of min instances provisioned for this revision.',
      }),
    ),
  },
  { description: 'Effective settings for the current revision' },
)

export const GoogleCloudRunV2RevisionSchema = t.Object(
  {
    annotations: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.',
        readOnly: true,
      }),
    ),
    containers: t.Optional(
      t.Array(GoogleCloudRunV2ContainerSchema, {
        description:
          'Holds the single container that defines the unit of execution for this Revision.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    encryptionKey: t.Optional(
      t.String({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      }),
    ),
    encryptionKeyRevocationAction: t.Optional(
      t.UnionEnum(['ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED', 'PREVENT_NEW', 'SHUTDOWN'], {
        description: 'The action to take if the encryption key is revoked.',
        default: undefined,
      }),
    ),
    encryptionKeyShutdownDuration: t.Optional(
      t.String({
        description:
          'If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.',
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    executionEnvironment: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_ENVIRONMENT_UNSPECIFIED',
          'EXECUTION_ENVIRONMENT_GEN1',
          'EXECUTION_ENVIRONMENT_GEN2',
        ],
        {
          description: 'The execution environment being used to host this Revision.',
          default: undefined,
        },
      ),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    generation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    labels: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.",
        readOnly: true,
      }),
    ),
    launchStage: t.Optional(
      t.UnionEnum(
        [
          'LAUNCH_STAGE_UNSPECIFIED',
          'UNIMPLEMENTED',
          'PRELAUNCH',
          'EARLY_ACCESS',
          'ALPHA',
          'BETA',
          'GA',
          'DEPRECATED',
        ],
        {
          description:
            'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
          default: undefined,
        },
      ),
    ),
    logUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Google Console URI to obtain logs for the Revision.',
        readOnly: true,
      }),
    ),
    maxInstanceRequestConcurrency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Sets the maximum number of requests that each serving instance can receive.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The unique name of this Revision.', readOnly: true }),
    ),
    observedGeneration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      }),
    ),
    satisfiesPzs: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    scaling: t.Optional(GoogleCloudRunV2RevisionScalingSchema),
    scalingStatus: t.ReadonlyOptional(GoogleCloudRunV2RevisionScalingStatusSchema),
    service: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the parent service.', readOnly: true }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.',
      }),
    ),
    sessionAffinity: t.Optional(t.Boolean({ description: 'Enable session affinity.' })),
    timeout: t.Optional(
      t.String({ description: 'Max allowed time for an instance to respond to a request.' }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
    volumes: t.Optional(
      t.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: t.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    description:
      'A Revision is an immutable snapshot of code and configuration. A Revision references a container image. Revisions are only created by updates to its parent Service.',
  },
)

export const GoogleCloudRunV2ListRevisionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListRevisions request to continue.',
      }),
    ),
    revisions: t.Optional(
      t.Array(GoogleCloudRunV2RevisionSchema, { description: 'The resulting list of Revisions.' }),
    ),
  },
  { description: 'Response message containing a list of Revisions.' },
)

export const GoogleCloudRunV2ServiceScalingSchema = t.Object(
  {
    minInstanceCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'total min instances for the service. This number of instances is divided among all revisions with specified traffic based on the percent of traffic they are receiving. (ALPHA)',
      }),
    ),
  },
  {
    description: 'Scaling settings applied at the service level rather than at the revision level.',
  },
)

export const GoogleCloudRunV2RevisionTemplateSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 RevisionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    containers: t.Optional(
      t.Array(GoogleCloudRunV2ContainerSchema, {
        description:
          'Holds the single container that defines the unit of execution for this Revision.',
      }),
    ),
    encryptionKey: t.Optional(
      t.String({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      }),
    ),
    executionEnvironment: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_ENVIRONMENT_UNSPECIFIED',
          'EXECUTION_ENVIRONMENT_GEN1',
          'EXECUTION_ENVIRONMENT_GEN2',
        ],
        { description: 'The sandbox environment to host this Revision.', default: undefined },
      ),
    ),
    healthCheckDisabled: t.Optional(
      t.Boolean({
        description: 'Optional. Disables health checking containers during deployment.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 RevisionTemplate.",
      }),
    ),
    maxInstanceRequestConcurrency: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Sets the maximum number of requests that each serving instance can receive.',
      }),
    ),
    revision: t.Optional(
      t.String({
        description:
          'The unique name for the revision. If this field is omitted, it will be automatically generated based on the Service name.',
      }),
    ),
    scaling: t.Optional(GoogleCloudRunV2RevisionScalingSchema),
    serviceAccount: t.Optional(
      t.String({
        description:
          "Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has. If not provided, the revision will use the project's default service account.",
      }),
    ),
    sessionAffinity: t.Optional(t.Boolean({ description: 'Optional. Enable session affinity.' })),
    timeout: t.Optional(
      t.String({ description: 'Max allowed time for an instance to respond to a request.' }),
    ),
    volumes: t.Optional(
      t.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: t.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    description:
      'RevisionTemplate describes the data a revision should have when created from a template.',
  },
)

export const GoogleCloudRunV2TrafficTargetSchema = t.Object(
  {
    percent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies percent of the traffic to this Revision. This defaults to zero if unspecified.',
      }),
    ),
    revision: t.Optional(
      t.String({
        description:
          'Revision to which to send this portion of traffic, if traffic allocation is by revision.',
      }),
    ),
    tag: t.Optional(
      t.String({
        description:
          'Indicates a string to be part of the URI to exclusively reference this target.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED',
          'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST',
          'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION',
        ],
        { description: 'The allocation type for this traffic target.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Holds a single traffic routing entry for the Service. Allocations can be done to a specific Revision name, or pointing to the latest Ready Revision.',
  },
)

export const GoogleCloudRunV2TrafficTargetStatusSchema = t.Object(
  {
    percent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies percent of the traffic to this Revision.',
      }),
    ),
    revision: t.Optional(t.String({ description: 'Revision to which this traffic is sent.' })),
    tag: t.Optional(
      t.String({
        description: 'Indicates the string used in the URI to exclusively reference this target.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED',
          'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST',
          'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION',
        ],
        { description: 'The allocation type for this traffic target.', default: undefined },
      ),
    ),
    uri: t.Optional(t.String({ description: 'Displays the target URI.' })),
  },
  { description: 'Represents the observed state of a single `TrafficTarget` entry.' },
)

export const GoogleCloudRunV2ServiceSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    binaryAuthorization: t.Optional(GoogleCloudRunV2BinaryAuthorizationSchema),
    client: t.Optional(t.String({ description: 'Arbitrary identifier for the API client.' })),
    clientVersion: t.Optional(
      t.String({ description: 'Arbitrary version identifier for the API client.' }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    creator: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Email address of the authenticated creator.',
        readOnly: true,
      }),
    ),
    customAudiences: t.Optional(
      t.Array(t.String(), {
        description:
          'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
      }),
    ),
    defaultUriDisabled: t.Optional(
      t.Boolean({
        description: 'Optional. Disables public resolution of the default URI of this service.',
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The deletion time.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({
        description:
          'User-provided description of the Service. This field currently has a 512-character limit.',
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted.',
        readOnly: true,
      }),
    ),
    generation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
        readOnly: true,
      }),
    ),
    ingress: t.Optional(
      t.UnionEnum(
        [
          'INGRESS_TRAFFIC_UNSPECIFIED',
          'INGRESS_TRAFFIC_ALL',
          'INGRESS_TRAFFIC_INTERNAL_ONLY',
          'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
        ],
        {
          description:
            'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
          default: undefined,
        },
      ),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
      }),
    ),
    lastModifier: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Email address of the last authenticated modifier.',
        readOnly: true,
      }),
    ),
    latestCreatedRevision: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    latestReadyRevision: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    launchStage: t.Optional(
      t.UnionEnum(
        [
          'LAUNCH_STAGE_UNSPECIFIED',
          'UNIMPLEMENTED',
          'PRELAUNCH',
          'EARLY_ACCESS',
          'ALPHA',
          'BETA',
          'GA',
          'DEPRECATED',
        ],
        {
          description:
            'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
      }),
    ),
    observedGeneration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
        readOnly: true,
      }),
    ),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    scaling: t.Optional(GoogleCloudRunV2ServiceScalingSchema),
    template: t.Optional(GoogleCloudRunV2RevisionTemplateSchema),
    terminalCondition: t.ReadonlyOptional(GoogleCloudRunV2ConditionSchema),
    traffic: t.Optional(
      t.Array(GoogleCloudRunV2TrafficTargetSchema, {
        description:
          'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
      }),
    ),
    trafficStatuses: t.ReadonlyOptional(
      t.Array(GoogleCloudRunV2TrafficTargetStatusSchema, {
        description:
          'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
    uri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The main URI in which this Service is serving traffic.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Service acts as a top-level container that manages a set of configurations and revision templates which implement a network service. Service exists to provide a singular abstraction which can be access controlled, reasoned about, and which encapsulates software lifecycle decisions such as rollout policy and team resource ownership.',
  },
)

export const GoogleCloudRunV2ListServicesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListServices request to continue.',
      }),
    ),
    services: t.Optional(
      t.Array(GoogleCloudRunV2ServiceSchema, { description: 'The resulting list of Services.' }),
    ),
  },
  { description: 'Response message containing a list of Services.' },
)

export const GoogleRpcStatusSchema = t.Object(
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

export const GoogleCloudRunV2TaskAttemptResultSchema = t.Object(
  {
    exitCode: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The exit code of this attempt. This may be unset if the container was unable to exit cleanly with a code due to some other failure. See status field for possible failure details.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(GoogleRpcStatusSchema),
  },
  { description: 'Result of a task attempt.' },
)

export const GoogleCloudRunV2TaskSchema = t.Object(
  {
    annotations: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      }),
    ),
    completionTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the Task was completed. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    conditions: t.ReadonlyOptional(
      t.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Condition of this Task, containing its readiness status, and detailed error information in case it did not reach the desired state.',
        readOnly: true,
      }),
    ),
    containers: t.Optional(
      t.Array(GoogleCloudRunV2ContainerSchema, {
        description: 'Holds the single container that defines the unit of execution for this task.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the task was created by the system. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    encryptionKey: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
        readOnly: true,
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    execution: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the parent Execution.', readOnly: true }),
    ),
    executionEnvironment: t.Optional(
      t.UnionEnum(
        [
          'EXECUTION_ENVIRONMENT_UNSPECIFIED',
          'EXECUTION_ENVIRONMENT_GEN1',
          'EXECUTION_ENVIRONMENT_GEN2',
        ],
        {
          description: 'The execution environment being used to host this Task.',
          default: undefined,
        },
      ),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    generation: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    index: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Index of the Task, unique per execution, and beginning at 0.',
        readOnly: true,
      }),
    ),
    job: t.ReadonlyOptional(
      t.String({ description: 'Output only. The name of the parent Job.', readOnly: true }),
    ),
    labels: t.ReadonlyOptional(
      t.Record(t.String(), t.String(), {
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
        readOnly: true,
      }),
    ),
    lastAttemptResult: t.ReadonlyOptional(GoogleCloudRunV2TaskAttemptResultSchema),
    logUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. URI where logs for this execution can be found in Cloud Console.',
        readOnly: true,
      }),
    ),
    maxRetries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of retries allowed per Task, before marking this Task failed.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The unique name of this Task.', readOnly: true }),
    ),
    observedGeneration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The generation of this Task. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    reconciling: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      }),
    ),
    retried: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Output only. The number of times this Task was retried. Tasks are retried when they fail up to the maxRetries limit.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    scheduledTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the task was scheduled to run by the system. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Represents time when the task started to run. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout.',
      }),
    ),
    uid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Server assigned unique identifier for the Task. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
    volumes: t.Optional(
      t.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: t.ReadonlyOptional(GoogleCloudRunV2VpcAccessSchema),
  },
  { description: 'Task represents a single run of a container to completion.' },
)

export const GoogleCloudRunV2ListTasksResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListTasks request to continue.',
      }),
    ),
    tasks: t.Optional(
      t.Array(GoogleCloudRunV2TaskSchema, { description: 'The resulting list of Tasks.' }),
    ),
  },
  { description: 'Response message containing a list of Tasks.' },
)

export const GoogleCloudRunV2OverridesSchema = t.Object(
  {
    containerOverrides: t.Optional(
      t.Array(GoogleCloudRunV2ContainerOverrideSchema, {
        description: 'Per container override specification.',
      }),
    ),
    taskCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The desired number of tasks the execution should run. Will replace existing task_count value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Duration in seconds the task may be active before the system will actively try to mark it failed and kill associated containers. Will replace existing timeout_seconds value.',
      }),
    ),
  },
  { description: 'RunJob Overrides that contains Execution fields to be overridden.' },
)

export const GoogleCloudRunV2RunJobRequestSchema = t.Object(
  {
    etag: t.Optional(
      t.String({
        description:
          'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      }),
    ),
    overrides: t.Optional(GoogleCloudRunV2OverridesSchema),
    validateOnly: t.Optional(
      t.Boolean({
        description:
          'Indicates that the request should be validated without actually deleting any resources.',
      }),
    ),
  },
  { description: 'Request message to create a new Execution of a Job.' },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const GoogleTypeExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(GoogleTypeExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleLongrunningWaitOperationRequestSchema = t.Object(
  {
    timeout: t.Optional(
      t.String({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      }),
    ),
  },
  { description: 'The request message for Operations.WaitOperation.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
