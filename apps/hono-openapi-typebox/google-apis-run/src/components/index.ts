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

export const GoogleCloudRunV2BinaryAuthorizationSchema = Type.Object(
  {
    breakglassJustification: Type.Optional(
      Type.String({
        description:
          'If present, indicates to use Breakglass using this justification. If use_default is False, then it must be empty. For more information on breakglass, see https://cloud.google.com/binary-authorization/docs/using-breakglass',
      }),
    ),
    useDefault: Type.Optional(
      Type.Boolean({
        description:
          "If True, indicates to use the default project's binary authorization policy. If False, binary authorization will be disabled.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2BinaryAuthorization',
    description: 'Settings for Binary Authorization feature.',
  },
)

export type GoogleCloudRunV2BinaryAuthorization = Static<
  typeof GoogleCloudRunV2BinaryAuthorizationSchema
>

export const GoogleCloudRunV2CancelExecutionRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the request should be validated without actually cancelling any resources.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2CancelExecutionRequest',
    description: 'Request message for deleting an Execution.',
  },
)

export type GoogleCloudRunV2CancelExecutionRequest = Static<
  typeof GoogleCloudRunV2CancelExecutionRequestSchema
>

export const GoogleCloudRunV2CloudSqlInstanceSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The Cloud SQL instance connection names, as can be found in https://console.cloud.google.com/sql/instances. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run. Format: {project}:{location}:{instance}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2CloudSqlInstance',
    description:
      'Represents a set of Cloud SQL instances. Each one will be available under /cloudsql/[instance]. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
  },
)

export type GoogleCloudRunV2CloudSqlInstance = Static<typeof GoogleCloudRunV2CloudSqlInstanceSchema>

export const GoogleCloudRunV2ConditionSchema = Type.Object(
  {
    executionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_REASON_UNDEFINED'),
          Type.Literal('JOB_STATUS_SERVICE_POLLING_ERROR'),
          Type.Literal('NON_ZERO_EXIT_CODE'),
          Type.Literal('CANCELLED'),
          Type.Literal('CANCELLING'),
          Type.Literal('DELETED'),
        ],
        { description: 'A reason for the execution condition.' },
      ),
    ),
    lastTransitionTime: Type.Optional(
      Type.String({
        description: 'Last time the condition transitioned from one status to another.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Human readable message indicating details about the current status.',
      }),
    ),
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMON_REASON_UNDEFINED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('REVISION_FAILED'),
          Type.Literal('PROGRESS_DEADLINE_EXCEEDED'),
          Type.Literal('CONTAINER_MISSING'),
          Type.Literal('CONTAINER_PERMISSION_DENIED'),
          Type.Literal('CONTAINER_IMAGE_UNAUTHORIZED'),
          Type.Literal('CONTAINER_IMAGE_AUTHORIZATION_CHECK_FAILED'),
          Type.Literal('ENCRYPTION_KEY_PERMISSION_DENIED'),
          Type.Literal('ENCRYPTION_KEY_CHECK_FAILED'),
          Type.Literal('SECRETS_ACCESS_CHECK_FAILED'),
          Type.Literal('WAITING_FOR_OPERATION'),
          Type.Literal('IMMEDIATE_RETRY'),
          Type.Literal('POSTPONED_RETRY'),
          Type.Literal('INTERNAL'),
        ],
        { description: 'A common (service-level) reason for this condition.' },
      ),
    ),
    revisionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVISION_REASON_UNDEFINED'),
          Type.Literal('PENDING'),
          Type.Literal('RESERVE'),
          Type.Literal('RETIRED'),
          Type.Literal('RETIRING'),
          Type.Literal('RECREATING'),
          Type.Literal('HEALTH_CHECK_CONTAINER_ERROR'),
          Type.Literal('CUSTOMIZED_PATH_RESPONSE_PENDING'),
          Type.Literal('MIN_INSTANCES_NOT_PROVISIONED'),
          Type.Literal('ACTIVE_REVISION_LIMIT_REACHED'),
          Type.Literal('NO_DEPLOYMENT'),
          Type.Literal('HEALTH_CHECK_SKIPPED'),
          Type.Literal('MIN_INSTANCES_WARMING'),
        ],
        { description: 'A reason for the revision condition.' },
      ),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'How to interpret failures of this condition, one of Error, Warning, Info' },
      ),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CONDITION_PENDING'),
          Type.Literal('CONDITION_RECONCILING'),
          Type.Literal('CONDITION_FAILED'),
          Type.Literal('CONDITION_SUCCEEDED'),
        ],
        { description: 'State of the condition.' },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'type is used to communicate the status of the reconciliation process. See also: https://github.com/knative/serving/blob/main/docs/spec/errors.md#error-conditions-and-reporting Types common to all resources include: * "Ready": True when the Resource is ready.',
      }),
    ),
  },
  { ref: 'GoogleCloudRunV2Condition', description: 'Defines a status condition for a resource.' },
)

export type GoogleCloudRunV2Condition = Static<typeof GoogleCloudRunV2ConditionSchema>

export const GoogleCloudRunV2SecretKeySelectorSchema = Type.Object(
  {
    secret: Type.Optional(
      Type.String({
        description:
          'Required. The name of the secret in Cloud Secret Manager. Format: {secret_name} if the secret is in the same project. projects/{project}/secrets/{secret_name} if the secret is in a different project.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          "The Cloud Secret Manager secret version. Can be 'latest' for the latest version, an integer for a specific version, or a version alias.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2SecretKeySelector',
    description: 'SecretEnvVarSource represents a source for the value of an EnvVar.',
  },
)

export type GoogleCloudRunV2SecretKeySelector = Static<
  typeof GoogleCloudRunV2SecretKeySelectorSchema
>

export const GoogleCloudRunV2EnvVarSourceSchema = Type.Object(
  { secretKeyRef: Type.Optional(GoogleCloudRunV2SecretKeySelectorSchema) },
  {
    ref: 'GoogleCloudRunV2EnvVarSource',
    description: 'EnvVarSource represents a source for the value of an EnvVar.',
  },
)

export type GoogleCloudRunV2EnvVarSource = Static<typeof GoogleCloudRunV2EnvVarSourceSchema>

export const GoogleCloudRunV2EnvVarSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. Name of the environment variable. Must not exceed 32768 characters.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Variable references $(VAR_NAME) are expanded using the previous defined environment variables in the container and any route environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. The $(VAR_NAME) syntax can be escaped with a double $$, ie: $$(VAR_NAME). Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "", and the maximum length is 32768 bytes.',
      }),
    ),
    valueSource: Type.Optional(GoogleCloudRunV2EnvVarSourceSchema),
  },
  {
    ref: 'GoogleCloudRunV2EnvVar',
    description: 'EnvVar represents an environment variable present in a Container.',
  },
)

export type GoogleCloudRunV2EnvVar = Static<typeof GoogleCloudRunV2EnvVarSchema>

export const GoogleCloudRunV2GRPCActionSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Integer({
        description:
          'Port number of the gRPC service. Number must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md ). If this is not specified, the default behavior is defined by gRPC.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2GRPCAction',
    description: 'GRPCAction describes an action involving a GRPC port.',
  },
)

export type GoogleCloudRunV2GRPCAction = Static<typeof GoogleCloudRunV2GRPCActionSchema>

export const GoogleCloudRunV2HTTPHeaderSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. The header field name' })),
    value: Type.Optional(Type.String({ description: 'The header field value' })),
  },
  {
    ref: 'GoogleCloudRunV2HTTPHeader',
    description: 'HTTPHeader describes a custom header to be used in HTTP probes',
  },
)

export type GoogleCloudRunV2HTTPHeader = Static<typeof GoogleCloudRunV2HTTPHeaderSchema>

export const GoogleCloudRunV2HTTPGetActionSchema = Type.Object(
  {
    httpHeaders: Type.Optional(
      Type.Array(GoogleCloudRunV2HTTPHeaderSchema, {
        description: 'Custom headers to set in the request. HTTP allows repeated headers.',
      }),
    ),
    path: Type.Optional(
      Type.String({ description: "Path to access on the HTTP server. Defaults to '/'." }),
    ),
    port: Type.Optional(
      Type.Integer({
        description:
          'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2HTTPGetAction',
    description: 'HTTPGetAction describes an action based on HTTP Get requests.',
  },
)

export type GoogleCloudRunV2HTTPGetAction = Static<typeof GoogleCloudRunV2HTTPGetActionSchema>

export const GoogleCloudRunV2TCPSocketActionSchema = Type.Object(
  {
    port: Type.Optional(
      Type.Integer({
        description:
          'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2TCPSocketAction',
    description: 'TCPSocketAction describes an action based on opening a socket',
  },
)

export type GoogleCloudRunV2TCPSocketAction = Static<typeof GoogleCloudRunV2TCPSocketActionSchema>

export const GoogleCloudRunV2ProbeSchema = Type.Object(
  {
    failureThreshold: Type.Optional(
      Type.Integer({
        description:
          'Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
      }),
    ),
    grpc: Type.Optional(GoogleCloudRunV2GRPCActionSchema),
    httpGet: Type.Optional(GoogleCloudRunV2HTTPGetActionSchema),
    initialDelaySeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds after the container has started before the probe is initiated. Defaults to 0 seconds. Minimum value is 0. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240.',
      }),
    ),
    periodSeconds: Type.Optional(
      Type.Integer({
        description:
          'How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240. Must be greater or equal than timeout_seconds.',
      }),
    ),
    tcpSocket: Type.Optional(GoogleCloudRunV2TCPSocketActionSchema),
    timeoutSeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 3600. Must be smaller than period_seconds.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2Probe',
    description:
      'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
  },
)

export type GoogleCloudRunV2Probe = Static<typeof GoogleCloudRunV2ProbeSchema>

export const GoogleCloudRunV2ContainerPortSchema = Type.Object(
  {
    containerPort: Type.Optional(
      Type.Integer({
        description:
          'Port number the container listens on. This must be a valid TCP port number, 0 < container_port < 65536.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'If specified, used to specify which protocol to use. Allowed values are "http1" and "h2c".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ContainerPort',
    description: 'ContainerPort represents a network port in a single container.',
  },
)

export type GoogleCloudRunV2ContainerPort = Static<typeof GoogleCloudRunV2ContainerPortSchema>

export const GoogleCloudRunV2ResourceRequirementsSchema = Type.Object(
  {
    cpuIdle: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether CPU is only allocated during requests (true by default). However, if ResourceRequirements is set, the caller must explicitly set this field to true to preserve the default behavior.',
      }),
    ),
    limits: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Only `memory` and `cpu` keys in the map are supported. Notes: * The only supported values for CPU are '1', '2', '4', and '8'. Setting 4 CPU requires at least 2Gi of memory. For more information, go to https://cloud.google.com/run/docs/configuring/cpu. * For supported 'memory' values and syntax, go to https://cloud.google.com/run/docs/configuring/memory-limits",
      }),
    ),
    startupCpuBoost: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether CPU should be boosted on startup of a new container instance above the requested CPU threshold, this can help reduce cold-start latency.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ResourceRequirements',
    description: 'ResourceRequirements describes the compute resource requirements.',
  },
)

export type GoogleCloudRunV2ResourceRequirements = Static<
  typeof GoogleCloudRunV2ResourceRequirementsSchema
>

export const GoogleCloudRunV2VolumeMountSchema = Type.Object(
  {
    mountPath: Type.Optional(
      Type.String({
        description:
          "Required. Path within the container at which the volume should be mounted. Must not contain ':'. For Cloud SQL volumes, it can be left empty, or must otherwise be `/cloudsql`. All instances defined in the Volume will be available as `/cloudsql/[instance]`. For more information on Cloud SQL volumes, visit https://cloud.google.com/sql/docs/mysql/connect-run",
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Required. This must match the Name of a Volume.' }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2VolumeMount',
    description: 'VolumeMount describes a mounting of a Volume within a container.',
  },
)

export type GoogleCloudRunV2VolumeMount = Static<typeof GoogleCloudRunV2VolumeMountSchema>

export const GoogleCloudRunV2ContainerSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Arguments to the entrypoint. The docker image's CMD is used if this is not provided.",
      }),
    ),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Entrypoint array. Not executed within a shell. The docker image's ENTRYPOINT is used if this is not provided.",
      }),
    ),
    dependsOn: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Names of the containers that must start before this container.',
      }),
    ),
    env: Type.Optional(
      Type.Array(GoogleCloudRunV2EnvVarSchema, {
        description: 'List of environment variables to set in the container.',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Required. Name of the container image in Dockerhub, Google Artifact Registry, or Google Container Registry. If the host is not provided, Dockerhub is assumed.',
      }),
    ),
    livenessProbe: Type.Optional(GoogleCloudRunV2ProbeSchema),
    name: Type.Optional(
      Type.String({ description: 'Name of the container specified as a DNS_LABEL (RFC 1123).' }),
    ),
    ports: Type.Optional(
      Type.Array(GoogleCloudRunV2ContainerPortSchema, {
        description:
          'List of ports to expose from the container. Only a single port can be specified. The specified ports must be listening on all interfaces (0.0.0.0) within the container to be accessible. If omitted, a port number will be chosen and passed to the container through the PORT environment variable for the container to listen on.',
      }),
    ),
    resources: Type.Optional(GoogleCloudRunV2ResourceRequirementsSchema),
    startupProbe: Type.Optional(GoogleCloudRunV2ProbeSchema),
    volumeMounts: Type.Optional(
      Type.Array(GoogleCloudRunV2VolumeMountSchema, {
        description: "Volume to mount into the container's filesystem.",
      }),
    ),
    workingDir: Type.Optional(
      Type.String({
        description:
          "Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2Container',
    description:
      'A single application container. This specifies both the container to run, the command to run in the container and the arguments to supply to it. Note that additional arguments can be supplied by the system to the container at runtime.',
  },
)

export type GoogleCloudRunV2Container = Static<typeof GoogleCloudRunV2ContainerSchema>

export const GoogleCloudRunV2ContainerOverrideSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Arguments to the entrypoint. Will replace existing args for override.',
      }),
    ),
    clearArgs: Type.Optional(
      Type.Boolean({
        description: 'Optional. True if the intention is to clear out existing args list.',
      }),
    ),
    env: Type.Optional(
      Type.Array(GoogleCloudRunV2EnvVarSchema, {
        description:
          'List of environment variables to set in the container. Will be merged with existing env for override.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the container specified as a DNS_LABEL.' }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ContainerOverride',
    description: 'Per-container override specification.',
  },
)

export type GoogleCloudRunV2ContainerOverride = Static<
  typeof GoogleCloudRunV2ContainerOverrideSchema
>

export const GoogleCloudRunV2EmptyDirVolumeSourceSchema = Type.Object(
  {
    medium: Type.Optional(
      Type.Union([Type.Literal('MEDIUM_UNSPECIFIED'), Type.Literal('MEMORY')], {
        description:
          'The medium on which the data is stored. Acceptable values today is only MEMORY or none. When none, the default will currently be backed by memory but could change over time. +optional',
      }),
    ),
    sizeLimit: Type.Optional(
      Type.String({
        description:
          'Limit on the storage usable by this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers. The default is nil which means that the limit is undefined. More info: https://cloud.google.com/run/docs/configuring/in-memory-volumes#configure-volume. Info in Kubernetes: https://kubernetes.io/docs/concepts/storage/volumes/#emptydir',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2EmptyDirVolumeSource',
    description:
      'In memory (tmpfs) ephemeral storage. It is ephemeral in the sense that when the sandbox is taken down, the data is destroyed with it (it does not persist across sandbox runs).',
  },
)

export type GoogleCloudRunV2EmptyDirVolumeSource = Static<
  typeof GoogleCloudRunV2EmptyDirVolumeSourceSchema
>

export const GoogleCloudRunV2GCSVolumeSourceSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ description: 'GCS Bucket name' })),
    readOnly: Type.Optional(
      Type.Boolean({ description: 'If true, mount the GCS bucket as read-only' }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2GCSVolumeSource',
    description: 'Represents a GCS Bucket mounted as a volume.',
  },
)

export type GoogleCloudRunV2GCSVolumeSource = Static<typeof GoogleCloudRunV2GCSVolumeSourceSchema>

export const GoogleCloudRunV2NFSVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(Type.String({ description: 'Path that is exported by the NFS server.' })),
    readOnly: Type.Optional(
      Type.Boolean({ description: 'If true, mount the NFS volume as read only' }),
    ),
    server: Type.Optional(Type.String({ description: 'Hostname or IP address of the NFS server' })),
  },
  { ref: 'GoogleCloudRunV2NFSVolumeSource', description: 'Represents an NFS mount.' },
)

export type GoogleCloudRunV2NFSVolumeSource = Static<typeof GoogleCloudRunV2NFSVolumeSourceSchema>

export const GoogleCloudRunV2VersionToPathSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Integer({
        description:
          "Integer octal mode bits to use on this file, must be a value between 01 and 0777 (octal). If 0 or not set, the Volume's default mode will be used. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.",
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Required. The relative path of the secret in the container.' }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          "The Cloud Secret Manager secret version. Can be 'latest' for the latest value, or an integer or a secret alias for a specific version.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2VersionToPath',
    description:
      "VersionToPath maps a specific version of a secret to a relative file to mount to, relative to VolumeMount's mount_path.",
  },
)

export type GoogleCloudRunV2VersionToPath = Static<typeof GoogleCloudRunV2VersionToPathSchema>

export const GoogleCloudRunV2SecretVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'Integer representation of mode bits to use on created files by default. Must be a value between 0000 and 0777 (octal), defaulting to 0444. Directories within the path are not affected by this setting. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set. This might be in conflict with other options that affect the file mode, like fsGroup, and as a result, other mode bits could be set.',
      }),
    ),
    items: Type.Optional(
      Type.Array(GoogleCloudRunV2VersionToPathSchema, {
        description:
          'If unspecified, the volume will expose a file whose name is the secret, relative to VolumeMount.mount_path. If specified, the key will be used as the version to fetch from Cloud Secret Manager and the path will be the name of the file exposed in the volume. When items are defined, they must specify a path and a version.',
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description:
          'Required. The name of the secret in Cloud Secret Manager. Format: {secret} if the secret is in the same project. projects/{project}/secrets/{secret} if the secret is in a different project.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2SecretVolumeSource',
    description:
      "The secret's value will be presented as the content of a file whose name is defined in the item path. If no items are defined, the name of the file is the secret.",
  },
)

export type GoogleCloudRunV2SecretVolumeSource = Static<
  typeof GoogleCloudRunV2SecretVolumeSourceSchema
>

export const GoogleCloudRunV2VolumeSchema = Type.Object(
  {
    cloudSqlInstance: Type.Optional(GoogleCloudRunV2CloudSqlInstanceSchema),
    emptyDir: Type.Optional(GoogleCloudRunV2EmptyDirVolumeSourceSchema),
    gcs: Type.Optional(GoogleCloudRunV2GCSVolumeSourceSchema),
    name: Type.Optional(Type.String({ description: "Required. Volume's name." })),
    nfs: Type.Optional(GoogleCloudRunV2NFSVolumeSourceSchema),
    secret: Type.Optional(GoogleCloudRunV2SecretVolumeSourceSchema),
  },
  {
    ref: 'GoogleCloudRunV2Volume',
    description: 'Volume represents a named volume in a container.',
  },
)

export type GoogleCloudRunV2Volume = Static<typeof GoogleCloudRunV2VolumeSchema>

export const GoogleCloudRunV2NetworkInterfaceSchema = Type.Object(
  {
    network: Type.Optional(
      Type.String({
        description:
          'The VPC network that the Cloud Run resource will be able to send traffic to. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If network is not specified, it will be looked up from the subnetwork.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'The VPC subnetwork that the Cloud Run resource will get IPs from. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If subnetwork is not specified, the subnetwork with the same name with the network will be used.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Network tags applied to this Cloud Run resource.',
      }),
    ),
  },
  { ref: 'GoogleCloudRunV2NetworkInterface', description: 'Direct VPC egress settings.' },
)

export type GoogleCloudRunV2NetworkInterface = Static<typeof GoogleCloudRunV2NetworkInterfaceSchema>

export const GoogleCloudRunV2VpcAccessSchema = Type.Object(
  {
    connector: Type.Optional(
      Type.String({
        description:
          'VPC Access connector name. Format: projects/{project}/locations/{location}/connectors/{connector}, where {project} can be project id or number. For more information on sending traffic to a VPC network via a connector, visit https://cloud.google.com/run/docs/configuring/vpc-connectors.',
      }),
    ),
    egress: Type.Optional(
      Type.Union(
        [
          Type.Literal('VPC_EGRESS_UNSPECIFIED'),
          Type.Literal('ALL_TRAFFIC'),
          Type.Literal('PRIVATE_RANGES_ONLY'),
        ],
        {
          description:
            'Traffic VPC egress settings. If not provided, it defaults to PRIVATE_RANGES_ONLY.',
        },
      ),
    ),
    networkInterfaces: Type.Optional(
      Type.Array(GoogleCloudRunV2NetworkInterfaceSchema, {
        description:
          'Direct VPC egress settings. Currently only single network interface is supported.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2VpcAccess',
    description:
      'VPC Access settings. For more information on sending traffic to a VPC network, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  },
)

export type GoogleCloudRunV2VpcAccess = Static<typeof GoogleCloudRunV2VpcAccessSchema>

export const GoogleCloudRunV2TaskTemplateSchema = Type.Object(
  {
    containers: Type.Optional(
      Type.Array(GoogleCloudRunV2ContainerSchema, {
        description: 'Holds the single container that defines the unit of execution for this task.',
      }),
    ),
    encryptionKey: Type.Optional(
      Type.String({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      }),
    ),
    executionEnvironment: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN1'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN2'),
        ],
        { description: 'The execution environment being used to host this Task.' },
      ),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description:
          'Number of retries allowed per Task, before marking this Task failed. Defaults to 3.',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout. Defaults to 600 seconds.',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: Type.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    ref: 'GoogleCloudRunV2TaskTemplate',
    description: 'TaskTemplate describes the data a task should have when created from a template.',
  },
)

export type GoogleCloudRunV2TaskTemplate = Static<typeof GoogleCloudRunV2TaskTemplateSchema>

export const GoogleCloudRunV2ExecutionSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      }),
    ),
    cancelledCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of tasks which reached phase Cancelled.',
        readOnly: true,
      }),
    ),
    completionTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the execution was completed. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    conditions: Type.Optional(
      Type.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Condition of this Execution, containing its readiness status, and detailed error information in case it did not reach the desired state.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the execution was acknowledged by the execution controller. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    failedCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of tasks which reached phase Failed.',
        readOnly: true,
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    job: Type.Optional(
      Type.String({ description: 'Output only. The name of the parent Job.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
        readOnly: true,
      }),
    ),
    launchStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAUNCH_STAGE_UNSPECIFIED'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('PRELAUNCH'),
          Type.Literal('EARLY_ACCESS'),
          Type.Literal('ALPHA'),
          Type.Literal('BETA'),
          Type.Literal('GA'),
          Type.Literal('DEPRECATED'),
        ],
        {
          description:
            'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
        },
      ),
    ),
    logUri: Type.Optional(
      Type.String({
        description:
          'Output only. URI where logs for this execution can be found in Cloud Console.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The unique name of this Execution.',
        readOnly: true,
      }),
    ),
    observedGeneration: Type.Optional(
      Type.String({
        description:
          'Output only. The generation of this Execution. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    parallelism: Type.Optional(
      Type.Integer({
        description:
          'Output only. Specifies the maximum desired number of tasks the execution should run at any given time. Must be <= task_count. The actual number of tasks running in steady state will be less than this number when ((.spec.task_count - .status.successful) < .spec.parallelism), i.e. when the work left to do is less than max parallelism.',
        readOnly: true,
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      }),
    ),
    retriedCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of tasks which have retried at least once.',
        readOnly: true,
      }),
    ),
    runningCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of actively running tasks.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the execution started to run. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    succeededCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The number of tasks which reached phase Succeeded.',
        readOnly: true,
      }),
    ),
    taskCount: Type.Optional(
      Type.Integer({
        description:
          'Output only. Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution.',
        readOnly: true,
      }),
    ),
    template: Type.Optional(GoogleCloudRunV2TaskTemplateSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2Execution',
    description:
      'Execution represents the configuration of a single execution. A execution an immutable resource that references a container image which is run to completion.',
  },
)

export type GoogleCloudRunV2Execution = Static<typeof GoogleCloudRunV2ExecutionSchema>

export const GoogleCloudRunV2ExecutionReferenceSchema = Type.Object(
  {
    completionTime: Type.Optional(
      Type.String({ description: 'Creation timestamp of the execution.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Creation timestamp of the execution.' })),
    name: Type.Optional(Type.String({ description: 'Name of the execution.' })),
  },
  {
    ref: 'GoogleCloudRunV2ExecutionReference',
    description:
      'Reference to an Execution. Use /Executions.GetExecution with the given name to get full execution including the latest status.',
  },
)

export type GoogleCloudRunV2ExecutionReference = Static<
  typeof GoogleCloudRunV2ExecutionReferenceSchema
>

export const GoogleCloudRunV2ExecutionTemplateSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 ExecutionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 ExecutionTemplate.",
      }),
    ),
    parallelism: Type.Optional(
      Type.Integer({
        description:
          'Specifies the maximum desired number of tasks the execution should run at given time. Must be <= task_count. When the job is run, if this field is 0 or unset, the maximum possible value will be used for that execution. The actual number of tasks running in steady state will be less than this number when there are fewer tasks waiting to be completed remaining, i.e. when the work left to do is less than max parallelism.',
      }),
    ),
    taskCount: Type.Optional(
      Type.Integer({
        description:
          'Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution. Defaults to 1.',
      }),
    ),
    template: Type.Optional(GoogleCloudRunV2TaskTemplateSchema),
  },
  {
    ref: 'GoogleCloudRunV2ExecutionTemplate',
    description:
      'ExecutionTemplate describes the data an execution should have when created from a template.',
  },
)

export type GoogleCloudRunV2ExecutionTemplate = Static<
  typeof GoogleCloudRunV2ExecutionTemplateSchema
>

export const GoogleCloudRunV2JobSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    binaryAuthorization: Type.Optional(GoogleCloudRunV2BinaryAuthorizationSchema),
    client: Type.Optional(Type.String({ description: 'Arbitrary identifier for the API client.' })),
    clientVersion: Type.Optional(
      Type.String({ description: 'Arbitrary version identifier for the API client.' }),
    ),
    conditions: Type.Optional(
      Type.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    creator: Type.Optional(
      Type.String({
        description: 'Output only. Email address of the authenticated creator.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({ description: 'Output only. The deletion time.', readOnly: true }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    executionCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of executions created for this job.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted.',
        readOnly: true,
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
      }),
    ),
    lastModifier: Type.Optional(
      Type.String({
        description: 'Output only. Email address of the last authenticated modifier.',
        readOnly: true,
      }),
    ),
    latestCreatedExecution: Type.Optional(GoogleCloudRunV2ExecutionReferenceSchema),
    launchStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAUNCH_STAGE_UNSPECIFIED'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('PRELAUNCH'),
          Type.Literal('EARLY_ACCESS'),
          Type.Literal('ALPHA'),
          Type.Literal('BETA'),
          Type.Literal('GA'),
          Type.Literal('DEPRECATED'),
        ],
        {
          description:
            'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.String({
        description:
          'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    template: Type.Optional(GoogleCloudRunV2ExecutionTemplateSchema),
    terminalCondition: Type.Optional(GoogleCloudRunV2ConditionSchema),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2Job',
    description:
      'Job represents the configuration of a single job, which references a container image that is run to completion.',
  },
)

export type GoogleCloudRunV2Job = Static<typeof GoogleCloudRunV2JobSchema>

export const GoogleCloudRunV2ListExecutionsResponseSchema = Type.Object(
  {
    executions: Type.Optional(
      Type.Array(GoogleCloudRunV2ExecutionSchema, {
        description: 'The resulting list of Executions.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListExecutions request to continue.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ListExecutionsResponse',
    description: 'Response message containing a list of Executions.',
  },
)

export type GoogleCloudRunV2ListExecutionsResponse = Static<
  typeof GoogleCloudRunV2ListExecutionsResponseSchema
>

export const GoogleCloudRunV2ListJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Array(GoogleCloudRunV2JobSchema, { description: 'The resulting list of Jobs.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListJobs request to continue.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ListJobsResponse',
    description: 'Response message containing a list of Jobs.',
  },
)

export type GoogleCloudRunV2ListJobsResponse = Static<typeof GoogleCloudRunV2ListJobsResponseSchema>

export const GoogleCloudRunV2RevisionScalingSchema = Type.Object(
  {
    maxInstanceCount: Type.Optional(
      Type.Integer({
        description: 'Maximum number of serving instances that this resource should have.',
      }),
    ),
    minInstanceCount: Type.Optional(
      Type.Integer({
        description: 'Minimum number of serving instances that this resource should have.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2RevisionScaling',
    description: 'Settings for revision-level scaling settings.',
  },
)

export type GoogleCloudRunV2RevisionScaling = Static<typeof GoogleCloudRunV2RevisionScalingSchema>

export const GoogleCloudRunV2RevisionScalingStatusSchema = Type.Object(
  {
    desiredMinInstanceCount: Type.Optional(
      Type.Integer({
        description: 'The current number of min instances provisioned for this revision.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2RevisionScalingStatus',
    description: 'Effective settings for the current revision',
  },
)

export type GoogleCloudRunV2RevisionScalingStatus = Static<
  typeof GoogleCloudRunV2RevisionScalingStatusSchema
>

export const GoogleCloudRunV2RevisionSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      }),
    ),
    conditions: Type.Optional(
      Type.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.',
        readOnly: true,
      }),
    ),
    containers: Type.Optional(
      Type.Array(GoogleCloudRunV2ContainerSchema, {
        description:
          'Holds the single container that defines the unit of execution for this Revision.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    encryptionKey: Type.Optional(
      Type.String({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      }),
    ),
    encryptionKeyRevocationAction: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED'),
          Type.Literal('PREVENT_NEW'),
          Type.Literal('SHUTDOWN'),
        ],
        { description: 'The action to take if the encryption key is revoked.' },
      ),
    ),
    encryptionKeyShutdownDuration: Type.Optional(
      Type.String({
        description:
          'If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    executionEnvironment: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN1'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN2'),
        ],
        { description: 'The execution environment being used to host this Revision.' },
      ),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.",
        readOnly: true,
      }),
    ),
    launchStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAUNCH_STAGE_UNSPECIFIED'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('PRELAUNCH'),
          Type.Literal('EARLY_ACCESS'),
          Type.Literal('ALPHA'),
          Type.Literal('BETA'),
          Type.Literal('GA'),
          Type.Literal('DEPRECATED'),
        ],
        {
          description:
            'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
        },
      ),
    ),
    logUri: Type.Optional(
      Type.String({
        description: 'Output only. The Google Console URI to obtain logs for the Revision.',
        readOnly: true,
      }),
    ),
    maxInstanceRequestConcurrency: Type.Optional(
      Type.Integer({
        description: 'Sets the maximum number of requests that each serving instance can receive.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The unique name of this Revision.',
        readOnly: true,
      }),
    ),
    observedGeneration: Type.Optional(
      Type.String({
        description:
          'Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    scaling: Type.Optional(GoogleCloudRunV2RevisionScalingSchema),
    scalingStatus: Type.Optional(GoogleCloudRunV2RevisionScalingStatusSchema),
    service: Type.Optional(
      Type.String({ description: 'Output only. The name of the parent service.', readOnly: true }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.',
      }),
    ),
    sessionAffinity: Type.Optional(Type.Boolean({ description: 'Enable session affinity.' })),
    timeout: Type.Optional(
      Type.String({ description: 'Max allowed time for an instance to respond to a request.' }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
    volumes: Type.Optional(
      Type.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: Type.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    ref: 'GoogleCloudRunV2Revision',
    description:
      'A Revision is an immutable snapshot of code and configuration. A Revision references a container image. Revisions are only created by updates to its parent Service.',
  },
)

export type GoogleCloudRunV2Revision = Static<typeof GoogleCloudRunV2RevisionSchema>

export const GoogleCloudRunV2ListRevisionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListRevisions request to continue.',
      }),
    ),
    revisions: Type.Optional(
      Type.Array(GoogleCloudRunV2RevisionSchema, {
        description: 'The resulting list of Revisions.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ListRevisionsResponse',
    description: 'Response message containing a list of Revisions.',
  },
)

export type GoogleCloudRunV2ListRevisionsResponse = Static<
  typeof GoogleCloudRunV2ListRevisionsResponseSchema
>

export const GoogleCloudRunV2ServiceScalingSchema = Type.Object(
  {
    minInstanceCount: Type.Optional(
      Type.Integer({
        description:
          'total min instances for the service. This number of instances is divided among all revisions with specified traffic based on the percent of traffic they are receiving. (ALPHA)',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ServiceScaling',
    description: 'Scaling settings applied at the service level rather than at the revision level.',
  },
)

export type GoogleCloudRunV2ServiceScaling = Static<typeof GoogleCloudRunV2ServiceScalingSchema>

export const GoogleCloudRunV2RevisionTemplateSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 RevisionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    containers: Type.Optional(
      Type.Array(GoogleCloudRunV2ContainerSchema, {
        description:
          'Holds the single container that defines the unit of execution for this Revision.',
      }),
    ),
    encryptionKey: Type.Optional(
      Type.String({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      }),
    ),
    executionEnvironment: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN1'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN2'),
        ],
        { description: 'The sandbox environment to host this Revision.' },
      ),
    ),
    healthCheckDisabled: Type.Optional(
      Type.Boolean({
        description: 'Optional. Disables health checking containers during deployment.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 RevisionTemplate.",
      }),
    ),
    maxInstanceRequestConcurrency: Type.Optional(
      Type.Integer({
        description: 'Sets the maximum number of requests that each serving instance can receive.',
      }),
    ),
    revision: Type.Optional(
      Type.String({
        description:
          'The unique name for the revision. If this field is omitted, it will be automatically generated based on the Service name.',
      }),
    ),
    scaling: Type.Optional(GoogleCloudRunV2RevisionScalingSchema),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          "Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has. If not provided, the revision will use the project's default service account.",
      }),
    ),
    sessionAffinity: Type.Optional(
      Type.Boolean({ description: 'Optional. Enable session affinity.' }),
    ),
    timeout: Type.Optional(
      Type.String({ description: 'Max allowed time for an instance to respond to a request.' }),
    ),
    volumes: Type.Optional(
      Type.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: Type.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    ref: 'GoogleCloudRunV2RevisionTemplate',
    description:
      'RevisionTemplate describes the data a revision should have when created from a template.',
  },
)

export type GoogleCloudRunV2RevisionTemplate = Static<typeof GoogleCloudRunV2RevisionTemplateSchema>

export const GoogleCloudRunV2TrafficTargetSchema = Type.Object(
  {
    percent: Type.Optional(
      Type.Integer({
        description:
          'Specifies percent of the traffic to this Revision. This defaults to zero if unspecified.',
      }),
    ),
    revision: Type.Optional(
      Type.String({
        description:
          'Revision to which to send this portion of traffic, if traffic allocation is by revision.',
      }),
    ),
    tag: Type.Optional(
      Type.String({
        description:
          'Indicates a string to be part of the URI to exclusively reference this target.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST'),
          Type.Literal('TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION'),
        ],
        { description: 'The allocation type for this traffic target.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudRunV2TrafficTarget',
    description:
      'Holds a single traffic routing entry for the Service. Allocations can be done to a specific Revision name, or pointing to the latest Ready Revision.',
  },
)

export type GoogleCloudRunV2TrafficTarget = Static<typeof GoogleCloudRunV2TrafficTargetSchema>

export const GoogleCloudRunV2TrafficTargetStatusSchema = Type.Object(
  {
    percent: Type.Optional(
      Type.Integer({ description: 'Specifies percent of the traffic to this Revision.' }),
    ),
    revision: Type.Optional(
      Type.String({ description: 'Revision to which this traffic is sent.' }),
    ),
    tag: Type.Optional(
      Type.String({
        description: 'Indicates the string used in the URI to exclusively reference this target.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED'),
          Type.Literal('TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST'),
          Type.Literal('TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION'),
        ],
        { description: 'The allocation type for this traffic target.' },
      ),
    ),
    uri: Type.Optional(Type.String({ description: 'Displays the target URI.' })),
  },
  {
    ref: 'GoogleCloudRunV2TrafficTargetStatus',
    description: 'Represents the observed state of a single `TrafficTarget` entry.',
  },
)

export type GoogleCloudRunV2TrafficTargetStatus = Static<
  typeof GoogleCloudRunV2TrafficTargetStatusSchema
>

export const GoogleCloudRunV2ServiceSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      }),
    ),
    binaryAuthorization: Type.Optional(GoogleCloudRunV2BinaryAuthorizationSchema),
    client: Type.Optional(Type.String({ description: 'Arbitrary identifier for the API client.' })),
    clientVersion: Type.Optional(
      Type.String({ description: 'Arbitrary version identifier for the API client.' }),
    ),
    conditions: Type.Optional(
      Type.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The creation time.', readOnly: true }),
    ),
    creator: Type.Optional(
      Type.String({
        description: 'Output only. Email address of the authenticated creator.',
        readOnly: true,
      }),
    ),
    customAudiences: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
      }),
    ),
    defaultUriDisabled: Type.Optional(
      Type.Boolean({
        description: 'Optional. Disables public resolution of the default URI of this service.',
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({ description: 'Output only. The deletion time.', readOnly: true }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'User-provided description of the Service. This field currently has a 512-character limit.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted.',
        readOnly: true,
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
        readOnly: true,
      }),
    ),
    ingress: Type.Optional(
      Type.Union(
        [
          Type.Literal('INGRESS_TRAFFIC_UNSPECIFIED'),
          Type.Literal('INGRESS_TRAFFIC_ALL'),
          Type.Literal('INGRESS_TRAFFIC_INTERNAL_ONLY'),
          Type.Literal('INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER'),
        ],
        {
          description:
            'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
        },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
      }),
    ),
    lastModifier: Type.Optional(
      Type.String({
        description: 'Output only. Email address of the last authenticated modifier.',
        readOnly: true,
      }),
    ),
    latestCreatedRevision: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    latestReadyRevision: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    launchStage: Type.Optional(
      Type.Union(
        [
          Type.Literal('LAUNCH_STAGE_UNSPECIFIED'),
          Type.Literal('UNIMPLEMENTED'),
          Type.Literal('PRELAUNCH'),
          Type.Literal('EARLY_ACCESS'),
          Type.Literal('ALPHA'),
          Type.Literal('BETA'),
          Type.Literal('GA'),
          Type.Literal('DEPRECATED'),
        ],
        {
          description:
            'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.String({
        description:
          'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
        readOnly: true,
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    scaling: Type.Optional(GoogleCloudRunV2ServiceScalingSchema),
    template: Type.Optional(GoogleCloudRunV2RevisionTemplateSchema),
    terminalCondition: Type.Optional(GoogleCloudRunV2ConditionSchema),
    traffic: Type.Optional(
      Type.Array(GoogleCloudRunV2TrafficTargetSchema, {
        description:
          'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
      }),
    ),
    trafficStatuses: Type.Optional(
      Type.Array(GoogleCloudRunV2TrafficTargetStatusSchema, {
        description:
          'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
    uri: Type.Optional(
      Type.String({
        description: 'Output only. The main URI in which this Service is serving traffic.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2Service',
    description:
      'Service acts as a top-level container that manages a set of configurations and revision templates which implement a network service. Service exists to provide a singular abstraction which can be access controlled, reasoned about, and which encapsulates software lifecycle decisions such as rollout policy and team resource ownership.',
  },
)

export type GoogleCloudRunV2Service = Static<typeof GoogleCloudRunV2ServiceSchema>

export const GoogleCloudRunV2ListServicesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListServices request to continue.',
      }),
    ),
    services: Type.Optional(
      Type.Array(GoogleCloudRunV2ServiceSchema, { description: 'The resulting list of Services.' }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ListServicesResponse',
    description: 'Response message containing a list of Services.',
  },
)

export type GoogleCloudRunV2ListServicesResponse = Static<
  typeof GoogleCloudRunV2ListServicesResponseSchema
>

export const GoogleRpcStatusSchema = Type.Object(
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
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleCloudRunV2TaskAttemptResultSchema = Type.Object(
  {
    exitCode: Type.Optional(
      Type.Integer({
        description:
          'Output only. The exit code of this attempt. This may be unset if the container was unable to exit cleanly with a code due to some other failure. See status field for possible failure details.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(GoogleRpcStatusSchema),
  },
  { ref: 'GoogleCloudRunV2TaskAttemptResult', description: 'Result of a task attempt.' },
)

export type GoogleCloudRunV2TaskAttemptResult = Static<
  typeof GoogleCloudRunV2TaskAttemptResultSchema
>

export const GoogleCloudRunV2TaskSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      }),
    ),
    completionTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the Task was completed. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    conditions: Type.Optional(
      Type.Array(GoogleCloudRunV2ConditionSchema, {
        description:
          'Output only. The Condition of this Task, containing its readiness status, and detailed error information in case it did not reach the desired state.',
        readOnly: true,
      }),
    ),
    containers: Type.Optional(
      Type.Array(GoogleCloudRunV2ContainerSchema, {
        description: 'Holds the single container that defines the unit of execution for this task.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the task was created by the system. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    encryptionKey: Type.Optional(
      Type.String({
        description:
          'Output only. A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
        readOnly: true,
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      }),
    ),
    execution: Type.Optional(
      Type.String({
        description: 'Output only. The name of the parent Execution.',
        readOnly: true,
      }),
    ),
    executionEnvironment: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_ENVIRONMENT_UNSPECIFIED'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN1'),
          Type.Literal('EXECUTION_ENVIRONMENT_GEN2'),
        ],
        { description: 'The execution environment being used to host this Task.' },
      ),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      }),
    ),
    index: Type.Optional(
      Type.Integer({
        description: 'Output only. Index of the Task, unique per execution, and beginning at 0.',
        readOnly: true,
      }),
    ),
    job: Type.Optional(
      Type.String({ description: 'Output only. The name of the parent Job.', readOnly: true }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
        readOnly: true,
      }),
    ),
    lastAttemptResult: Type.Optional(GoogleCloudRunV2TaskAttemptResultSchema),
    logUri: Type.Optional(
      Type.String({
        description:
          'Output only. URI where logs for this execution can be found in Cloud Console.',
        readOnly: true,
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description: 'Number of retries allowed per Task, before marking this Task failed.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The unique name of this Task.', readOnly: true }),
    ),
    observedGeneration: Type.Optional(
      Type.String({
        description:
          'Output only. The generation of this Task. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      }),
    ),
    retried: Type.Optional(
      Type.Integer({
        description:
          'Output only. The number of times this Task was retried. Tasks are retried when they fail up to the maxRetries limit.',
        readOnly: true,
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({ description: 'Output only. Reserved for future use.', readOnly: true }),
    ),
    scheduledTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the task was scheduled to run by the system. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. Represents time when the task started to run. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'Output only. Server assigned unique identifier for the Task. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The last-modified time.', readOnly: true }),
    ),
    volumes: Type.Optional(
      Type.Array(GoogleCloudRunV2VolumeSchema, {
        description: 'A list of Volumes to make available to containers.',
      }),
    ),
    vpcAccess: Type.Optional(GoogleCloudRunV2VpcAccessSchema),
  },
  {
    ref: 'GoogleCloudRunV2Task',
    description: 'Task represents a single run of a container to completion.',
  },
)

export type GoogleCloudRunV2Task = Static<typeof GoogleCloudRunV2TaskSchema>

export const GoogleCloudRunV2ListTasksResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListTasks request to continue.',
      }),
    ),
    tasks: Type.Optional(
      Type.Array(GoogleCloudRunV2TaskSchema, { description: 'The resulting list of Tasks.' }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2ListTasksResponse',
    description: 'Response message containing a list of Tasks.',
  },
)

export type GoogleCloudRunV2ListTasksResponse = Static<
  typeof GoogleCloudRunV2ListTasksResponseSchema
>

export const GoogleCloudRunV2OverridesSchema = Type.Object(
  {
    containerOverrides: Type.Optional(
      Type.Array(GoogleCloudRunV2ContainerOverrideSchema, {
        description: 'Per container override specification.',
      }),
    ),
    taskCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. The desired number of tasks the execution should run. Will replace existing task_count value.',
      }),
    ),
    timeout: Type.Optional(
      Type.String({
        description:
          'Duration in seconds the task may be active before the system will actively try to mark it failed and kill associated containers. Will replace existing timeout_seconds value.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2Overrides',
    description: 'RunJob Overrides that contains Execution fields to be overridden.',
  },
)

export type GoogleCloudRunV2Overrides = Static<typeof GoogleCloudRunV2OverridesSchema>

export const GoogleCloudRunV2RunJobRequestSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({
        description:
          'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      }),
    ),
    overrides: Type.Optional(GoogleCloudRunV2OverridesSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the request should be validated without actually deleting any resources.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudRunV2RunJobRequest',
    description: 'Request message to create a new Execution of a Job.',
  },
)

export type GoogleCloudRunV2RunJobRequest = Static<typeof GoogleCloudRunV2RunJobRequestSchema>

export const GoogleIamV1AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'GoogleIamV1AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type GoogleIamV1AuditLogConfig = Static<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type GoogleIamV1AuditConfig = Static<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeExpr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type GoogleTypeExpr = Static<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Type.Object(
  {
    condition: Type.Optional(GoogleTypeExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      }),
    ),
  },
  { ref: 'GoogleIamV1Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type GoogleIamV1Binding = Static<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type GoogleIamV1Policy = Static<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Type.Object(
  {
    policy: Type.Optional(GoogleIamV1PolicySchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1SetIamPolicyRequest',
    description: 'Request message for `SetIamPolicy` method.',
  },
)

export type GoogleIamV1SetIamPolicyRequest = Static<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsRequest = Static<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleIamV1TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type GoogleIamV1TestIamPermissionsResponse = Static<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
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
            'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = Type.Object(
  {
    timeout: Type.Optional(
      Type.String({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningWaitOperationRequest',
    description: 'The request message for Operations.WaitOperation.',
  },
)

export type GoogleLongrunningWaitOperationRequest = Static<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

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
