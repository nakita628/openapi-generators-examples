import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudRunV2BinaryAuthorizationSchema = Schema.Struct({
  breakglassJustification: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, indicates to use Breakglass using this justification. If use_default is False, then it must be empty. For more information on breakglass, see https://cloud.google.com/binary-authorization/docs/using-breakglass',
    }),
  ),
  useDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If True, indicates to use the default project's binary authorization policy. If False, binary authorization will be disabled.",
    }),
  ),
}).annotate({ description: 'Settings for Binary Authorization feature.' })

export type GoogleCloudRunV2BinaryAuthorization = Schema.Schema.Type<
  typeof GoogleCloudRunV2BinaryAuthorizationSchema
>

export const GoogleCloudRunV2CancelExecutionRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the request should be validated without actually cancelling any resources.',
    }),
  ),
}).annotate({ description: 'Request message for deleting an Execution.' })

export type GoogleCloudRunV2CancelExecutionRequest = Schema.Schema.Type<
  typeof GoogleCloudRunV2CancelExecutionRequestSchema
>

export const GoogleCloudRunV2CloudSqlInstanceSchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Cloud SQL instance connection names, as can be found in https://console.cloud.google.com/sql/instances. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run. Format: {project}:{location}:{instance}',
    }),
  ),
}).annotate({
  description:
    'Represents a set of Cloud SQL instances. Each one will be available under /cloudsql/[instance]. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
})

export type GoogleCloudRunV2CloudSqlInstance = Schema.Schema.Type<
  typeof GoogleCloudRunV2CloudSqlInstanceSchema
>

export const GoogleCloudRunV2ConditionSchema = Schema.Struct({
  executionReason: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_REASON_UNDEFINED',
      'JOB_STATUS_SERVICE_POLLING_ERROR',
      'NON_ZERO_EXIT_CODE',
      'CANCELLED',
      'CANCELLING',
      'DELETED',
    ]).annotate({ description: 'A reason for the execution condition.' }),
  ),
  lastTransitionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last time the condition transitioned from one status to another.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable message indicating details about the current status.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'A common (service-level) reason for this condition.' }),
  ),
  revisionReason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'A reason for the revision condition.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']).annotate({
      description: 'How to interpret failures of this condition, one of Error, Warning, Info',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CONDITION_PENDING',
      'CONDITION_RECONCILING',
      'CONDITION_FAILED',
      'CONDITION_SUCCEEDED',
    ]).annotate({ description: 'State of the condition.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'type is used to communicate the status of the reconciliation process. See also: https://github.com/knative/serving/blob/main/docs/spec/errors.md#error-conditions-and-reporting Types common to all resources include: * "Ready": True when the Resource is ready.',
    }),
  ),
}).annotate({ description: 'Defines a status condition for a resource.' })

export type GoogleCloudRunV2Condition = Schema.Schema.Type<typeof GoogleCloudRunV2ConditionSchema>

export const GoogleCloudRunV2SecretKeySelectorSchema = Schema.Struct({
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the secret in Cloud Secret Manager. Format: {secret_name} if the secret is in the same project. projects/{project}/secrets/{secret_name} if the secret is in a different project.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Cloud Secret Manager secret version. Can be 'latest' for the latest version, an integer for a specific version, or a version alias.",
    }),
  ),
}).annotate({ description: 'SecretEnvVarSource represents a source for the value of an EnvVar.' })

export type GoogleCloudRunV2SecretKeySelector = Schema.Schema.Type<
  typeof GoogleCloudRunV2SecretKeySelectorSchema
>

export const GoogleCloudRunV2EnvVarSourceSchema = Schema.Struct({
  secretKeyRef: Schema.optionalKey(
    GoogleCloudRunV2SecretKeySelectorSchema.annotate({
      description: 'Selects a secret and a specific version from Cloud Secret Manager.',
    }),
  ),
}).annotate({ description: 'EnvVarSource represents a source for the value of an EnvVar.' })

export type GoogleCloudRunV2EnvVarSource = Schema.Schema.Type<
  typeof GoogleCloudRunV2EnvVarSourceSchema
>

export const GoogleCloudRunV2EnvVarSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Name of the environment variable. Must not exceed 32768 characters.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Variable references $(VAR_NAME) are expanded using the previous defined environment variables in the container and any route environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. The $(VAR_NAME) syntax can be escaped with a double $$, ie: $$(VAR_NAME). Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "", and the maximum length is 32768 bytes.',
    }),
  ),
  valueSource: Schema.optionalKey(
    GoogleCloudRunV2EnvVarSourceSchema.annotate({
      description: "Source for the environment variable's value.",
    }),
  ),
}).annotate({ description: 'EnvVar represents an environment variable present in a Container.' })

export type GoogleCloudRunV2EnvVar = Schema.Schema.Type<typeof GoogleCloudRunV2EnvVarSchema>

export const GoogleCloudRunV2GRPCActionSchema = Schema.Struct({
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Port number of the gRPC service. Number must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md ). If this is not specified, the default behavior is defined by gRPC.',
    }),
  ),
}).annotate({ description: 'GRPCAction describes an action involving a GRPC port.' })

export type GoogleCloudRunV2GRPCAction = Schema.Schema.Type<typeof GoogleCloudRunV2GRPCActionSchema>

export const GoogleCloudRunV2HTTPHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The header field name' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The header field value' })),
}).annotate({ description: 'HTTPHeader describes a custom header to be used in HTTP probes' })

export type GoogleCloudRunV2HTTPHeader = Schema.Schema.Type<typeof GoogleCloudRunV2HTTPHeaderSchema>

export const GoogleCloudRunV2HTTPGetActionSchema = Schema.Struct({
  httpHeaders: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2HTTPHeaderSchema).annotate({
      description: 'Custom headers to set in the request. HTTP allows repeated headers.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: "Path to access on the HTTP server. Defaults to '/'." }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
    }),
  ),
}).annotate({ description: 'HTTPGetAction describes an action based on HTTP Get requests.' })

export type GoogleCloudRunV2HTTPGetAction = Schema.Schema.Type<
  typeof GoogleCloudRunV2HTTPGetActionSchema
>

export const GoogleCloudRunV2TCPSocketActionSchema = Schema.Struct({
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
    }),
  ),
}).annotate({ description: 'TCPSocketAction describes an action based on opening a socket' })

export type GoogleCloudRunV2TCPSocketAction = Schema.Schema.Type<
  typeof GoogleCloudRunV2TCPSocketActionSchema
>

export const GoogleCloudRunV2ProbeSchema = Schema.Struct({
  failureThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
    }),
  ),
  grpc: Schema.optionalKey(
    GoogleCloudRunV2GRPCActionSchema.annotate({
      description:
        'GRPC specifies an action involving a gRPC port. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
    }),
  ),
  httpGet: Schema.optionalKey(
    GoogleCloudRunV2HTTPGetActionSchema.annotate({
      description:
        'HTTPGet specifies the http request to perform. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
    }),
  ),
  initialDelaySeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of seconds after the container has started before the probe is initiated. Defaults to 0 seconds. Minimum value is 0. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240.',
    }),
  ),
  periodSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240. Must be greater or equal than timeout_seconds.',
    }),
  ),
  tcpSocket: Schema.optionalKey(
    GoogleCloudRunV2TCPSocketActionSchema.annotate({
      description:
        'TCPSocket specifies an action involving a TCP port. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
    }),
  ),
  timeoutSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 3600. Must be smaller than period_seconds.',
    }),
  ),
}).annotate({
  description:
    'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
})

export type GoogleCloudRunV2Probe = Schema.Schema.Type<typeof GoogleCloudRunV2ProbeSchema>

export const GoogleCloudRunV2ContainerPortSchema = Schema.Struct({
  containerPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Port number the container listens on. This must be a valid TCP port number, 0 < container_port < 65536.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If specified, used to specify which protocol to use. Allowed values are "http1" and "h2c".',
    }),
  ),
}).annotate({ description: 'ContainerPort represents a network port in a single container.' })

export type GoogleCloudRunV2ContainerPort = Schema.Schema.Type<
  typeof GoogleCloudRunV2ContainerPortSchema
>

export const GoogleCloudRunV2ResourceRequirementsSchema = Schema.Struct({
  cpuIdle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether CPU is only allocated during requests (true by default). However, if ResourceRequirements is set, the caller must explicitly set this field to true to preserve the default behavior.',
    }),
  ),
  limits: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Only `memory` and `cpu` keys in the map are supported. Notes: * The only supported values for CPU are '1', '2', '4', and '8'. Setting 4 CPU requires at least 2Gi of memory. For more information, go to https://cloud.google.com/run/docs/configuring/cpu. * For supported 'memory' values and syntax, go to https://cloud.google.com/run/docs/configuring/memory-limits",
    }),
  ),
  startupCpuBoost: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether CPU should be boosted on startup of a new container instance above the requested CPU threshold, this can help reduce cold-start latency.',
    }),
  ),
}).annotate({ description: 'ResourceRequirements describes the compute resource requirements.' })

export type GoogleCloudRunV2ResourceRequirements = Schema.Schema.Type<
  typeof GoogleCloudRunV2ResourceRequirementsSchema
>

export const GoogleCloudRunV2VolumeMountSchema = Schema.Struct({
  mountPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Path within the container at which the volume should be mounted. Must not contain ':'. For Cloud SQL volumes, it can be left empty, or must otherwise be `/cloudsql`. All instances defined in the Volume will be available as `/cloudsql/[instance]`. For more information on Cloud SQL volumes, visit https://cloud.google.com/sql/docs/mysql/connect-run",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. This must match the Name of a Volume.' }),
  ),
}).annotate({ description: 'VolumeMount describes a mounting of a Volume within a container.' })

export type GoogleCloudRunV2VolumeMount = Schema.Schema.Type<
  typeof GoogleCloudRunV2VolumeMountSchema
>

export const GoogleCloudRunV2ContainerSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Arguments to the entrypoint. The docker image's CMD is used if this is not provided.",
    }),
  ),
  command: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Entrypoint array. Not executed within a shell. The docker image's ENTRYPOINT is used if this is not provided.",
    }),
  ),
  dependsOn: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Names of the containers that must start before this container.',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2EnvVarSchema).annotate({
      description: 'List of environment variables to set in the container.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Name of the container image in Dockerhub, Google Artifact Registry, or Google Container Registry. If the host is not provided, Dockerhub is assumed.',
    }),
  ),
  livenessProbe: Schema.optionalKey(
    GoogleCloudRunV2ProbeSchema.annotate({
      description:
        'Periodic probe of container liveness. Container will be restarted if the probe fails.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the container specified as a DNS_LABEL (RFC 1123).',
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ContainerPortSchema).annotate({
      description:
        'List of ports to expose from the container. Only a single port can be specified. The specified ports must be listening on all interfaces (0.0.0.0) within the container to be accessible. If omitted, a port number will be chosen and passed to the container through the PORT environment variable for the container to listen on.',
    }),
  ),
  resources: Schema.optionalKey(
    GoogleCloudRunV2ResourceRequirementsSchema.annotate({
      description: 'Compute Resource requirements by this container.',
    }),
  ),
  startupProbe: Schema.optionalKey(
    GoogleCloudRunV2ProbeSchema.annotate({
      description:
        'Startup probe of application within the container. All other probes are disabled if a startup probe is provided, until it succeeds. Container will not be added to service endpoints if the probe fails.',
    }),
  ),
  volumeMounts: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2VolumeMountSchema).annotate({
      description: "Volume to mount into the container's filesystem.",
    }),
  ),
  workingDir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image.",
    }),
  ),
}).annotate({
  description:
    'A single application container. This specifies both the container to run, the command to run in the container and the arguments to supply to it. Note that additional arguments can be supplied by the system to the container at runtime.',
})

export type GoogleCloudRunV2Container = Schema.Schema.Type<typeof GoogleCloudRunV2ContainerSchema>

export const GoogleCloudRunV2ContainerOverrideSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Arguments to the entrypoint. Will replace existing args for override.',
    }),
  ),
  clearArgs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. True if the intention is to clear out existing args list.',
    }),
  ),
  env: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2EnvVarSchema).annotate({
      description:
        'List of environment variables to set in the container. Will be merged with existing env for override.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the container specified as a DNS_LABEL.' }),
  ),
}).annotate({ description: 'Per-container override specification.' })

export type GoogleCloudRunV2ContainerOverride = Schema.Schema.Type<
  typeof GoogleCloudRunV2ContainerOverrideSchema
>

export const GoogleCloudRunV2EmptyDirVolumeSourceSchema = Schema.Struct({
  medium: Schema.optionalKey(
    Schema.Literals(['MEDIUM_UNSPECIFIED', 'MEMORY']).annotate({
      description:
        'The medium on which the data is stored. Acceptable values today is only MEMORY or none. When none, the default will currently be backed by memory but could change over time. +optional',
    }),
  ),
  sizeLimit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Limit on the storage usable by this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers. The default is nil which means that the limit is undefined. More info: https://cloud.google.com/run/docs/configuring/in-memory-volumes#configure-volume. Info in Kubernetes: https://kubernetes.io/docs/concepts/storage/volumes/#emptydir',
    }),
  ),
}).annotate({
  description:
    'In memory (tmpfs) ephemeral storage. It is ephemeral in the sense that when the sandbox is taken down, the data is destroyed with it (it does not persist across sandbox runs).',
})

export type GoogleCloudRunV2EmptyDirVolumeSource = Schema.Schema.Type<
  typeof GoogleCloudRunV2EmptyDirVolumeSourceSchema
>

export const GoogleCloudRunV2GCSVolumeSourceSchema = Schema.Struct({
  bucket: Schema.optionalKey(Schema.String.annotate({ description: 'GCS Bucket name' })),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, mount the GCS bucket as read-only' }),
  ),
}).annotate({ description: 'Represents a GCS Bucket mounted as a volume.' })

export type GoogleCloudRunV2GCSVolumeSource = Schema.Schema.Type<
  typeof GoogleCloudRunV2GCSVolumeSourceSchema
>

export const GoogleCloudRunV2NFSVolumeSourceSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path that is exported by the NFS server.' }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, mount the NFS volume as read only' }),
  ),
  server: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hostname or IP address of the NFS server' }),
  ),
}).annotate({ description: 'Represents an NFS mount.' })

export type GoogleCloudRunV2NFSVolumeSource = Schema.Schema.Type<
  typeof GoogleCloudRunV2NFSVolumeSourceSchema
>

export const GoogleCloudRunV2VersionToPathSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Integer octal mode bits to use on this file, must be a value between 01 and 0777 (octal). If 0 or not set, the Volume's default mode will be used. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.",
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The relative path of the secret in the container.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Cloud Secret Manager secret version. Can be 'latest' for the latest value, or an integer or a secret alias for a specific version.",
    }),
  ),
}).annotate({
  description:
    "VersionToPath maps a specific version of a secret to a relative file to mount to, relative to VolumeMount's mount_path.",
})

export type GoogleCloudRunV2VersionToPath = Schema.Schema.Type<
  typeof GoogleCloudRunV2VersionToPathSchema
>

export const GoogleCloudRunV2SecretVolumeSourceSchema = Schema.Struct({
  defaultMode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Integer representation of mode bits to use on created files by default. Must be a value between 0000 and 0777 (octal), defaulting to 0444. Directories within the path are not affected by this setting. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set. This might be in conflict with other options that affect the file mode, like fsGroup, and as a result, other mode bits could be set.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2VersionToPathSchema).annotate({
      description:
        'If unspecified, the volume will expose a file whose name is the secret, relative to VolumeMount.mount_path. If specified, the key will be used as the version to fetch from Cloud Secret Manager and the path will be the name of the file exposed in the volume. When items are defined, they must specify a path and a version.',
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the secret in Cloud Secret Manager. Format: {secret} if the secret is in the same project. projects/{project}/secrets/{secret} if the secret is in a different project.',
    }),
  ),
}).annotate({
  description:
    "The secret's value will be presented as the content of a file whose name is defined in the item path. If no items are defined, the name of the file is the secret.",
})

export type GoogleCloudRunV2SecretVolumeSource = Schema.Schema.Type<
  typeof GoogleCloudRunV2SecretVolumeSourceSchema
>

export const GoogleCloudRunV2VolumeSchema = Schema.Struct({
  cloudSqlInstance: Schema.optionalKey(
    GoogleCloudRunV2CloudSqlInstanceSchema.annotate({
      description:
        'For Cloud SQL volumes, contains the specific instances that should be mounted. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
    }),
  ),
  emptyDir: Schema.optionalKey(
    GoogleCloudRunV2EmptyDirVolumeSourceSchema.annotate({
      description: 'Ephemeral storage used as a shared volume.',
    }),
  ),
  gcs: Schema.optionalKey(
    GoogleCloudRunV2GCSVolumeSourceSchema.annotate({
      description: 'Persistent storage backed by a Google Cloud Storage bucket.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "Required. Volume's name." })),
  nfs: Schema.optionalKey(
    GoogleCloudRunV2NFSVolumeSourceSchema.annotate({
      description: 'For NFS Voumes, contains the path to the nfs Volume',
    }),
  ),
  secret: Schema.optionalKey(
    GoogleCloudRunV2SecretVolumeSourceSchema.annotate({
      description: 'Secret represents a secret that should populate this volume.',
    }),
  ),
}).annotate({ description: 'Volume represents a named volume in a container.' })

export type GoogleCloudRunV2Volume = Schema.Schema.Type<typeof GoogleCloudRunV2VolumeSchema>

export const GoogleCloudRunV2NetworkInterfaceSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VPC network that the Cloud Run resource will be able to send traffic to. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If network is not specified, it will be looked up from the subnetwork.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VPC subnetwork that the Cloud Run resource will get IPs from. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If subnetwork is not specified, the subnetwork with the same name with the network will be used.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Network tags applied to this Cloud Run resource.',
    }),
  ),
}).annotate({ description: 'Direct VPC egress settings.' })

export type GoogleCloudRunV2NetworkInterface = Schema.Schema.Type<
  typeof GoogleCloudRunV2NetworkInterfaceSchema
>

export const GoogleCloudRunV2VpcAccessSchema = Schema.Struct({
  connector: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'VPC Access connector name. Format: projects/{project}/locations/{location}/connectors/{connector}, where {project} can be project id or number. For more information on sending traffic to a VPC network via a connector, visit https://cloud.google.com/run/docs/configuring/vpc-connectors.',
    }),
  ),
  egress: Schema.optionalKey(
    Schema.Literals(['VPC_EGRESS_UNSPECIFIED', 'ALL_TRAFFIC', 'PRIVATE_RANGES_ONLY']).annotate({
      description:
        'Traffic VPC egress settings. If not provided, it defaults to PRIVATE_RANGES_ONLY.',
    }),
  ),
  networkInterfaces: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2NetworkInterfaceSchema).annotate({
      description:
        'Direct VPC egress settings. Currently only single network interface is supported.',
    }),
  ),
}).annotate({
  description:
    'VPC Access settings. For more information on sending traffic to a VPC network, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
})

export type GoogleCloudRunV2VpcAccess = Schema.Schema.Type<typeof GoogleCloudRunV2VpcAccessSchema>

export const GoogleCloudRunV2TaskTemplateSchema = Schema.Struct({
  containers: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ContainerSchema).annotate({
      description: 'Holds the single container that defines the unit of execution for this task.',
    }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
    }),
  ),
  executionEnvironment: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_ENVIRONMENT_UNSPECIFIED',
      'EXECUTION_ENVIRONMENT_GEN1',
      'EXECUTION_ENVIRONMENT_GEN2',
    ]).annotate({ description: 'The execution environment being used to host this Task.' }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of retries allowed per Task, before marking this Task failed. Defaults to 3.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout. Defaults to 600 seconds.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2VolumeSchema).annotate({
      description: 'A list of Volumes to make available to containers.',
    }),
  ),
  vpcAccess: Schema.optionalKey(
    GoogleCloudRunV2VpcAccessSchema.annotate({
      description:
        'VPC Access configuration to use for this Task. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
    }),
  ),
}).annotate({
  description: 'TaskTemplate describes the data a task should have when created from a template.',
})

export type GoogleCloudRunV2TaskTemplate = Schema.Schema.Type<
  typeof GoogleCloudRunV2TaskTemplateSchema
>

export const GoogleCloudRunV2ExecutionSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      readOnly: true,
    }),
  ),
  cancelledCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of tasks which reached phase Cancelled.',
      readOnly: true,
    }),
  ),
  completionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the execution was completed. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
      description:
        'Output only. The Condition of this Execution, containing its readiness status, and detailed error information in case it did not reach the desired state.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the execution was acknowledged by the execution controller. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
      readOnly: true,
    }),
  ),
  failedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of tasks which reached phase Failed.',
      readOnly: true,
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A number that monotonically increases every time the user modifies the desired state.',
      readOnly: true,
    }),
  ),
  job: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the parent Job.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
      readOnly: true,
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({
      description:
        'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
    }),
  ),
  logUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URI where logs for this execution can be found in Cloud Console.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique name of this Execution.',
      readOnly: true,
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The generation of this Execution. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. Specifies the maximum desired number of tasks the execution should run at any given time. Must be <= task_count. The actual number of tasks running in steady state will be less than this number when ((.spec.task_count - .status.successful) < .spec.parallelism), i.e. when the work left to do is less than max parallelism.',
      readOnly: true,
    }),
  ),
  reconciling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
      readOnly: true,
    }),
  ),
  retriedCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of tasks which have retried at least once.',
      readOnly: true,
    }),
  ),
  runningCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of actively running tasks.',
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the execution started to run. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  succeededCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The number of tasks which reached phase Succeeded.',
      readOnly: true,
    }),
  ),
  taskCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution.',
      readOnly: true,
    }),
  ),
  template: Schema.optionalKey(
    GoogleCloudRunV2TaskTemplateSchema.annotate({
      description: 'Output only. The template used to create tasks for this execution.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The last-modified time.', readOnly: true }),
  ),
}).annotate({
  description:
    'Execution represents the configuration of a single execution. A execution an immutable resource that references a container image which is run to completion.',
})

export type GoogleCloudRunV2Execution = Schema.Schema.Type<typeof GoogleCloudRunV2ExecutionSchema>

export const GoogleCloudRunV2ExecutionReferenceSchema = Schema.Struct({
  completionTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation timestamp of the execution.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation timestamp of the execution.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the execution.' })),
}).annotate({
  description:
    'Reference to an Execution. Use /Executions.GetExecution with the given name to get full execution including the latest status.',
})

export type GoogleCloudRunV2ExecutionReference = Schema.Schema.Type<
  typeof GoogleCloudRunV2ExecutionReferenceSchema
>

export const GoogleCloudRunV2ExecutionTemplateSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 ExecutionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 ExecutionTemplate.",
    }),
  ),
  parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the maximum desired number of tasks the execution should run at given time. Must be <= task_count. When the job is run, if this field is 0 or unset, the maximum possible value will be used for that execution. The actual number of tasks running in steady state will be less than this number when there are fewer tasks waiting to be completed remaining, i.e. when the work left to do is less than max parallelism.',
    }),
  ),
  taskCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution. Defaults to 1.',
    }),
  ),
  template: Schema.optionalKey(
    GoogleCloudRunV2TaskTemplateSchema.annotate({
      description:
        'Required. Describes the task(s) that will be created when executing an execution.',
    }),
  ),
}).annotate({
  description:
    'ExecutionTemplate describes the data an execution should have when created from a template.',
})

export type GoogleCloudRunV2ExecutionTemplate = Schema.Schema.Type<
  typeof GoogleCloudRunV2ExecutionTemplateSchema
>

export const GoogleCloudRunV2JobSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
    }),
  ),
  binaryAuthorization: Schema.optionalKey(
    GoogleCloudRunV2BinaryAuthorizationSchema.annotate({
      description: 'Settings for the Binary Authorization feature.',
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({ description: 'Arbitrary identifier for the API client.' }),
  ),
  clientVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Arbitrary version identifier for the API client.' }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
      description:
        'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Email address of the authenticated creator.',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The deletion time.', readOnly: true }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      readOnly: true,
    }),
  ),
  executionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of executions created for this job.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the time after which it will be permamently deleted.',
      readOnly: true,
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A number that monotonically increases every time the user modifies the desired state.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
    }),
  ),
  lastModifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Email address of the last authenticated modifier.',
      readOnly: true,
    }),
  ),
  latestCreatedExecution: Schema.optionalKey(
    GoogleCloudRunV2ExecutionReferenceSchema.annotate({
      description: 'Output only. Name of the last created execution.',
      readOnly: true,
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({
      description:
        'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  reconciling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  template: Schema.optionalKey(
    GoogleCloudRunV2ExecutionTemplateSchema.annotate({
      description: 'Required. The template used to create executions for this Job.',
    }),
  ),
  terminalCondition: Schema.optionalKey(
    GoogleCloudRunV2ConditionSchema.annotate({
      description:
        'Output only. The Condition of this Job, containing its readiness status, and detailed error information in case it did not reach the desired state.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The last-modified time.', readOnly: true }),
  ),
}).annotate({
  description:
    'Job represents the configuration of a single job, which references a container image that is run to completion.',
})

export type GoogleCloudRunV2Job = Schema.Schema.Type<typeof GoogleCloudRunV2JobSchema>

export const GoogleCloudRunV2ListExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ExecutionSchema).annotate({
      description: 'The resulting list of Executions.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token indicating there are more items than page_size. Use it in the next ListExecutions request to continue.',
    }),
  ),
}).annotate({ description: 'Response message containing a list of Executions.' })

export type GoogleCloudRunV2ListExecutionsResponse = Schema.Schema.Type<
  typeof GoogleCloudRunV2ListExecutionsResponseSchema
>

export const GoogleCloudRunV2ListJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2JobSchema).annotate({
      description: 'The resulting list of Jobs.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token indicating there are more items than page_size. Use it in the next ListJobs request to continue.',
    }),
  ),
}).annotate({ description: 'Response message containing a list of Jobs.' })

export type GoogleCloudRunV2ListJobsResponse = Schema.Schema.Type<
  typeof GoogleCloudRunV2ListJobsResponseSchema
>

export const GoogleCloudRunV2RevisionScalingSchema = Schema.Struct({
  maxInstanceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of serving instances that this resource should have.',
    }),
  ),
  minInstanceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum number of serving instances that this resource should have.',
    }),
  ),
}).annotate({ description: 'Settings for revision-level scaling settings.' })

export type GoogleCloudRunV2RevisionScaling = Schema.Schema.Type<
  typeof GoogleCloudRunV2RevisionScalingSchema
>

export const GoogleCloudRunV2RevisionScalingStatusSchema = Schema.Struct({
  desiredMinInstanceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The current number of min instances provisioned for this revision.',
    }),
  ),
}).annotate({ description: 'Effective settings for the current revision' })

export type GoogleCloudRunV2RevisionScalingStatus = Schema.Schema.Type<
  typeof GoogleCloudRunV2RevisionScalingStatusSchema
>

export const GoogleCloudRunV2RevisionSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      readOnly: true,
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
      description:
        'Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.',
      readOnly: true,
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ContainerSchema).annotate({
      description:
        'Holds the single container that defines the unit of execution for this Revision.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
      readOnly: true,
    }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
    }),
  ),
  encryptionKeyRevocationAction: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED',
      'PREVENT_NEW',
      'SHUTDOWN',
    ]).annotate({ description: 'The action to take if the encryption key is revoked.' }),
  ),
  encryptionKeyShutdownDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      readOnly: true,
    }),
  ),
  executionEnvironment: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_ENVIRONMENT_UNSPECIFIED',
      'EXECUTION_ENVIRONMENT_GEN1',
      'EXECUTION_ENVIRONMENT_GEN2',
    ]).annotate({ description: 'The execution environment being used to host this Revision.' }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
      readOnly: true,
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A number that monotonically increases every time the user modifies the desired state.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.",
      readOnly: true,
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({
      description:
        'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
    }),
  ),
  logUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The Google Console URI to obtain logs for the Revision.',
      readOnly: true,
    }),
  ),
  maxInstanceRequestConcurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Sets the maximum number of requests that each serving instance can receive.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique name of this Revision.',
      readOnly: true,
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  reconciling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.",
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  scaling: Schema.optionalKey(
    GoogleCloudRunV2RevisionScalingSchema.annotate({
      description: 'Scaling settings for this revision.',
    }),
  ),
  scalingStatus: Schema.optionalKey(
    GoogleCloudRunV2RevisionScalingStatusSchema.annotate({
      description: 'Output only. The current effective scaling settings for the revision.',
      readOnly: true,
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the parent service.',
      readOnly: true,
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.',
    }),
  ),
  sessionAffinity: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable session affinity.' }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Max allowed time for an instance to respond to a request.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The last-modified time.', readOnly: true }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2VolumeSchema).annotate({
      description: 'A list of Volumes to make available to containers.',
    }),
  ),
  vpcAccess: Schema.optionalKey(
    GoogleCloudRunV2VpcAccessSchema.annotate({
      description:
        'VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
    }),
  ),
}).annotate({
  description:
    'A Revision is an immutable snapshot of code and configuration. A Revision references a container image. Revisions are only created by updates to its parent Service.',
})

export type GoogleCloudRunV2Revision = Schema.Schema.Type<typeof GoogleCloudRunV2RevisionSchema>

export const GoogleCloudRunV2ListRevisionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token indicating there are more items than page_size. Use it in the next ListRevisions request to continue.',
    }),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2RevisionSchema).annotate({
      description: 'The resulting list of Revisions.',
    }),
  ),
}).annotate({ description: 'Response message containing a list of Revisions.' })

export type GoogleCloudRunV2ListRevisionsResponse = Schema.Schema.Type<
  typeof GoogleCloudRunV2ListRevisionsResponseSchema
>

export const GoogleCloudRunV2ServiceScalingSchema = Schema.Struct({
  minInstanceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'total min instances for the service. This number of instances is divided among all revisions with specified traffic based on the percent of traffic they are receiving. (ALPHA)',
    }),
  ),
}).annotate({
  description: 'Scaling settings applied at the service level rather than at the revision level.',
})

export type GoogleCloudRunV2ServiceScaling = Schema.Schema.Type<
  typeof GoogleCloudRunV2ServiceScalingSchema
>

export const GoogleCloudRunV2RevisionTemplateSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 RevisionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ContainerSchema).annotate({
      description:
        'Holds the single container that defines the unit of execution for this Revision.',
    }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
    }),
  ),
  executionEnvironment: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_ENVIRONMENT_UNSPECIFIED',
      'EXECUTION_ENVIRONMENT_GEN1',
      'EXECUTION_ENVIRONMENT_GEN2',
    ]).annotate({ description: 'The sandbox environment to host this Revision.' }),
  ),
  healthCheckDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Disables health checking containers during deployment.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 RevisionTemplate.",
    }),
  ),
  maxInstanceRequestConcurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Sets the maximum number of requests that each serving instance can receive.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name for the revision. If this field is omitted, it will be automatically generated based on the Service name.',
    }),
  ),
  scaling: Schema.optionalKey(
    GoogleCloudRunV2RevisionScalingSchema.annotate({
      description: 'Scaling settings for this Revision.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has. If not provided, the revision will use the project's default service account.",
    }),
  ),
  sessionAffinity: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Optional. Enable session affinity.' }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Max allowed time for an instance to respond to a request.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2VolumeSchema).annotate({
      description: 'A list of Volumes to make available to containers.',
    }),
  ),
  vpcAccess: Schema.optionalKey(
    GoogleCloudRunV2VpcAccessSchema.annotate({
      description:
        'VPC Access configuration to use for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
    }),
  ),
}).annotate({
  description:
    'RevisionTemplate describes the data a revision should have when created from a template.',
})

export type GoogleCloudRunV2RevisionTemplate = Schema.Schema.Type<
  typeof GoogleCloudRunV2RevisionTemplateSchema
>

export const GoogleCloudRunV2TrafficTargetSchema = Schema.Struct({
  percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies percent of the traffic to this Revision. This defaults to zero if unspecified.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Revision to which to send this portion of traffic, if traffic allocation is by revision.',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates a string to be part of the URI to exclusively reference this target.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED',
      'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST',
      'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION',
    ]).annotate({ description: 'The allocation type for this traffic target.' }),
  ),
}).annotate({
  description:
    'Holds a single traffic routing entry for the Service. Allocations can be done to a specific Revision name, or pointing to the latest Ready Revision.',
})

export type GoogleCloudRunV2TrafficTarget = Schema.Schema.Type<
  typeof GoogleCloudRunV2TrafficTargetSchema
>

export const GoogleCloudRunV2TrafficTargetStatusSchema = Schema.Struct({
  percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Specifies percent of the traffic to this Revision.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.String.annotate({ description: 'Revision to which this traffic is sent.' }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the string used in the URI to exclusively reference this target.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED',
      'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST',
      'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION',
    ]).annotate({ description: 'The allocation type for this traffic target.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Displays the target URI.' })),
}).annotate({ description: 'Represents the observed state of a single `TrafficTarget` entry.' })

export type GoogleCloudRunV2TrafficTargetStatus = Schema.Schema.Type<
  typeof GoogleCloudRunV2TrafficTargetStatusSchema
>

export const GoogleCloudRunV2ServiceSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
    }),
  ),
  binaryAuthorization: Schema.optionalKey(
    GoogleCloudRunV2BinaryAuthorizationSchema.annotate({
      description: 'Settings for the Binary Authorization feature.',
    }),
  ),
  client: Schema.optionalKey(
    Schema.String.annotate({ description: 'Arbitrary identifier for the API client.' }),
  ),
  clientVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Arbitrary version identifier for the API client.' }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
      description:
        'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The creation time.', readOnly: true }),
  ),
  creator: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Email address of the authenticated creator.',
      readOnly: true,
    }),
  ),
  customAudiences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
    }),
  ),
  defaultUriDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Disables public resolution of the default URI of this service.',
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The deletion time.', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User-provided description of the Service. This field currently has a 512-character limit.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the time after which it will be permamently deleted.',
      readOnly: true,
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
      readOnly: true,
    }),
  ),
  ingress: Schema.optionalKey(
    Schema.Literals([
      'INGRESS_TRAFFIC_UNSPECIFIED',
      'INGRESS_TRAFFIC_ALL',
      'INGRESS_TRAFFIC_INTERNAL_ONLY',
      'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
    ]).annotate({
      description:
        'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
    }),
  ),
  lastModifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Email address of the last authenticated modifier.',
      readOnly: true,
    }),
  ),
  latestCreatedRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  latestReadyRevision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  launchStage: Schema.optionalKey(
    Schema.Literals([
      'LAUNCH_STAGE_UNSPECIFIED',
      'UNIMPLEMENTED',
      'PRELAUNCH',
      'EARLY_ACCESS',
      'ALPHA',
      'BETA',
      'GA',
      'DEPRECATED',
    ]).annotate({
      description:
        'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
      readOnly: true,
    }),
  ),
  reconciling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  scaling: Schema.optionalKey(
    GoogleCloudRunV2ServiceScalingSchema.annotate({
      description: 'Optional. Specifies service-level scaling settings',
    }),
  ),
  template: Schema.optionalKey(
    GoogleCloudRunV2RevisionTemplateSchema.annotate({
      description: 'Required. The template used to create revisions for this Service.',
    }),
  ),
  terminalCondition: Schema.optionalKey(
    GoogleCloudRunV2ConditionSchema.annotate({
      description:
        'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  traffic: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2TrafficTargetSchema).annotate({
      description:
        'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
    }),
  ),
  trafficStatuses: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2TrafficTargetStatusSchema).annotate({
      description:
        'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The last-modified time.', readOnly: true }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The main URI in which this Service is serving traffic.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Service acts as a top-level container that manages a set of configurations and revision templates which implement a network service. Service exists to provide a singular abstraction which can be access controlled, reasoned about, and which encapsulates software lifecycle decisions such as rollout policy and team resource ownership.',
})

export type GoogleCloudRunV2Service = Schema.Schema.Type<typeof GoogleCloudRunV2ServiceSchema>

export const GoogleCloudRunV2ListServicesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token indicating there are more items than page_size. Use it in the next ListServices request to continue.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ServiceSchema).annotate({
      description: 'The resulting list of Services.',
    }),
  ),
}).annotate({ description: 'Response message containing a list of Services.' })

export type GoogleCloudRunV2ListServicesResponse = Schema.Schema.Type<
  typeof GoogleCloudRunV2ListServicesResponseSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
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

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleCloudRunV2TaskAttemptResultSchema = Schema.Struct({
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The exit code of this attempt. This may be unset if the container was unable to exit cleanly with a code due to some other failure. See status field for possible failure details.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description:
        'Output only. The status of this attempt. If the status code is OK, then the attempt succeeded.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Result of a task attempt.' })

export type GoogleCloudRunV2TaskAttemptResult = Schema.Schema.Type<
  typeof GoogleCloudRunV2TaskAttemptResultSchema
>

export const GoogleCloudRunV2TaskSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      readOnly: true,
    }),
  ),
  completionTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the Task was completed. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ConditionSchema).annotate({
      description:
        'Output only. The Condition of this Task, containing its readiness status, and detailed error information in case it did not reach the desired state.',
      readOnly: true,
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ContainerSchema).annotate({
      description: 'Holds the single container that defines the unit of execution for this task.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the task was created by the system. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  deleteTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
      readOnly: true,
    }),
  ),
  encryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      readOnly: true,
    }),
  ),
  execution: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the parent Execution.',
      readOnly: true,
    }),
  ),
  executionEnvironment: Schema.optionalKey(
    Schema.Literals([
      'EXECUTION_ENVIRONMENT_UNSPECIFIED',
      'EXECUTION_ENVIRONMENT_GEN1',
      'EXECUTION_ENVIRONMENT_GEN2',
    ]).annotate({ description: 'The execution environment being used to host this Task.' }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
      readOnly: true,
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. A number that monotonically increases every time the user modifies the desired state.',
      readOnly: true,
    }),
  ),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Index of the Task, unique per execution, and beginning at 0.',
      readOnly: true,
    }),
  ),
  job: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the parent Job.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
      readOnly: true,
    }),
  ),
  lastAttemptResult: Schema.optionalKey(
    GoogleCloudRunV2TaskAttemptResultSchema.annotate({
      description: 'Output only. Result of the last attempt of this Task.',
      readOnly: true,
    }),
  ),
  logUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URI where logs for this execution can be found in Cloud Console.',
      readOnly: true,
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of retries allowed per Task, before marking this Task failed.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique name of this Task.',
      readOnly: true,
    }),
  ),
  observedGeneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The generation of this Task. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }),
  ),
  reconciling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
      readOnly: true,
    }),
  ),
  retried: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. The number of times this Task was retried. Tasks are retried when they fail up to the maxRetries limit.',
      readOnly: true,
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Reserved for future use.',
      readOnly: true,
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the task was scheduled to run by the system. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Represents time when the task started to run. It is not guaranteed to be set in happens-before order across separate operations.',
      readOnly: true,
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Server assigned unique identifier for the Task. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The last-modified time.', readOnly: true }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2VolumeSchema).annotate({
      description: 'A list of Volumes to make available to containers.',
    }),
  ),
  vpcAccess: Schema.optionalKey(
    GoogleCloudRunV2VpcAccessSchema.annotate({
      description:
        'Output only. VPC Access configuration to use for this Task. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Task represents a single run of a container to completion.' })

export type GoogleCloudRunV2Task = Schema.Schema.Type<typeof GoogleCloudRunV2TaskSchema>

export const GoogleCloudRunV2ListTasksResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token indicating there are more items than page_size. Use it in the next ListTasks request to continue.',
    }),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2TaskSchema).annotate({
      description: 'The resulting list of Tasks.',
    }),
  ),
}).annotate({ description: 'Response message containing a list of Tasks.' })

export type GoogleCloudRunV2ListTasksResponse = Schema.Schema.Type<
  typeof GoogleCloudRunV2ListTasksResponseSchema
>

export const GoogleCloudRunV2OverridesSchema = Schema.Struct({
  containerOverrides: Schema.optionalKey(
    Schema.Array(GoogleCloudRunV2ContainerOverrideSchema).annotate({
      description: 'Per container override specification.',
    }),
  ),
  taskCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The desired number of tasks the execution should run. Will replace existing task_count value.',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Duration in seconds the task may be active before the system will actively try to mark it failed and kill associated containers. Will replace existing timeout_seconds value.',
    }),
  ),
}).annotate({ description: 'RunJob Overrides that contains Execution fields to be overridden.' })

export type GoogleCloudRunV2Overrides = Schema.Schema.Type<typeof GoogleCloudRunV2OverridesSchema>

export const GoogleCloudRunV2RunJobRequestSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
    }),
  ),
  overrides: Schema.optionalKey(
    GoogleCloudRunV2OverridesSchema.annotate({
      description:
        'Overrides specification for a given execution of a job. If provided, overrides will be applied to update the execution or task spec.',
    }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the request should be validated without actually deleting any resources.',
    }),
  ),
}).annotate({ description: 'Request message to create a new Execution of a Job.' })

export type GoogleCloudRunV2RunJobRequest = Schema.Schema.Type<
  typeof GoogleCloudRunV2RunJobRequestSchema
>

export const GoogleIamV1AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type GoogleIamV1AuditLogConfig = Schema.Schema.Type<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type GoogleIamV1AuditConfig = Schema.Schema.Type<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type GoogleTypeExpr = Schema.Schema.Type<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    GoogleTypeExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = Schema.Schema.Type<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(GoogleIamV1AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleIamV1BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type GoogleIamV1Policy = Schema.Schema.Type<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = Schema.Struct({
  policy: Schema.optionalKey(
    GoogleIamV1PolicySchema.annotate({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
    }),
  ),
}).annotate({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = Schema.Schema.Type<
  typeof GoogleIamV1SetIamPolicyRequestSchema
>

export const GoogleIamV1TestIamPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
    }),
  ),
}).annotate({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
}).annotate({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = Schema.Schema.Type<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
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
        'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = Schema.Struct({
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
    }),
  ),
}).annotate({ description: 'The request message for Operations.WaitOperation.' })

export type GoogleLongrunningWaitOperationRequest = Schema.Schema.Type<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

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

export const getV2NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleCloudRunV2RevisionSchema),
})

export const deleteV2NameHandler = defineHandler({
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
      etag: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const patchV2NameHandler = defineHandler({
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
      allowMissing: Schema.optionalKey(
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
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudRunV2ServiceSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV2NameOperationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV2NameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRunV2CancelExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV2NameRunHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleCloudRunV2RunJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV2NameWaitHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GoogleLongrunningWaitOperationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV2ParentExecutionsHandler = defineHandler({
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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRunV2ListExecutionsResponseSchema),
})

export const getV2ParentJobsHandler = defineHandler({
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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRunV2ListJobsResponseSchema),
})

export const postV2ParentJobsHandler = defineHandler({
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
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudRunV2JobSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV2ParentRevisionsHandler = defineHandler({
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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRunV2ListRevisionsResponseSchema),
})

export const getV2ParentServicesHandler = defineHandler({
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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRunV2ListServicesResponseSchema),
})

export const postV2ParentServicesHandler = defineHandler({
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
      serviceId: Schema.optionalKey(Schema.String),
      validateOnly: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudRunV2ServiceSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV2ParentTasksHandler = defineHandler({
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
      showDeleted: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudRunV2ListTasksResponseSchema),
})

export const getV2ResourceGetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
      'options.requestedPolicyVersion': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1PolicySchema),
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema),
})
