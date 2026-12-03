import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudRunV2BinaryAuthorizationSchema = z
  .object({
    breakglassJustification: z
      .string()
      .meta({
        description:
          'If present, indicates to use Breakglass using this justification. If use_default is False, then it must be empty. For more information on breakglass, see https://cloud.google.com/binary-authorization/docs/using-breakglass',
      })
      .exactOptional(),
    useDefault: z
      .boolean()
      .meta({
        description:
          "If True, indicates to use the default project's binary authorization policy. If False, binary authorization will be disabled.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for Binary Authorization feature.' })

export type GoogleCloudRunV2BinaryAuthorization = z.infer<
  typeof GoogleCloudRunV2BinaryAuthorizationSchema
>

export const GoogleCloudRunV2CancelExecutionRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({
        description:
          'A system-generated fingerprint for this version of the resource. This may be used to detect modification conflict during updates.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'Indicates that the request should be validated without actually cancelling any resources.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for deleting an Execution.' })

export type GoogleCloudRunV2CancelExecutionRequest = z.infer<
  typeof GoogleCloudRunV2CancelExecutionRequestSchema
>

export const GoogleCloudRunV2CloudSqlInstanceSchema = z
  .object({
    instances: z
      .array(z.string())
      .meta({
        description:
          'The Cloud SQL instance connection names, as can be found in https://console.cloud.google.com/sql/instances. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run. Format: {project}:{location}:{instance}',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of Cloud SQL instances. Each one will be available under /cloudsql/[instance]. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
  })

export type GoogleCloudRunV2CloudSqlInstance = z.infer<
  typeof GoogleCloudRunV2CloudSqlInstanceSchema
>

export const GoogleCloudRunV2ConditionSchema = z
  .object({
    executionReason: z
      .enum([
        'EXECUTION_REASON_UNDEFINED',
        'JOB_STATUS_SERVICE_POLLING_ERROR',
        'NON_ZERO_EXIT_CODE',
        'CANCELLED',
        'CANCELLING',
        'DELETED',
      ])
      .meta({ description: 'A reason for the execution condition.' })
      .exactOptional(),
    lastTransitionTime: z
      .string()
      .meta({ description: 'Last time the condition transitioned from one status to another.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human readable message indicating details about the current status.' })
      .exactOptional(),
    reason: z
      .enum([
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
      ])
      .meta({ description: 'A common (service-level) reason for this condition.' })
      .exactOptional(),
    revisionReason: z
      .enum([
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
      ])
      .meta({ description: 'A reason for the revision condition.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({
        description: 'How to interpret failures of this condition, one of Error, Warning, Info',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CONDITION_PENDING',
        'CONDITION_RECONCILING',
        'CONDITION_FAILED',
        'CONDITION_SUCCEEDED',
      ])
      .meta({ description: 'State of the condition.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'type is used to communicate the status of the reconciliation process. See also: https://github.com/knative/serving/blob/main/docs/spec/errors.md#error-conditions-and-reporting Types common to all resources include: * "Ready": True when the Resource is ready.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Defines a status condition for a resource.' })

export type GoogleCloudRunV2Condition = z.infer<typeof GoogleCloudRunV2ConditionSchema>

export const GoogleCloudRunV2SecretKeySelectorSchema = z
  .object({
    secret: z
      .string()
      .meta({
        description:
          'Required. The name of the secret in Cloud Secret Manager. Format: {secret_name} if the secret is in the same project. projects/{project}/secrets/{secret_name} if the secret is in a different project.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "The Cloud Secret Manager secret version. Can be 'latest' for the latest version, an integer for a specific version, or a version alias.",
      })
      .exactOptional(),
  })
  .meta({ description: 'SecretEnvVarSource represents a source for the value of an EnvVar.' })

export type GoogleCloudRunV2SecretKeySelector = z.infer<
  typeof GoogleCloudRunV2SecretKeySelectorSchema
>

export const GoogleCloudRunV2EnvVarSourceSchema = z
  .object({
    secretKeyRef: GoogleCloudRunV2SecretKeySelectorSchema.meta({
      description: 'Selects a secret and a specific version from Cloud Secret Manager.',
    }).exactOptional(),
  })
  .meta({ description: 'EnvVarSource represents a source for the value of an EnvVar.' })

export type GoogleCloudRunV2EnvVarSource = z.infer<typeof GoogleCloudRunV2EnvVarSourceSchema>

export const GoogleCloudRunV2EnvVarSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. Name of the environment variable. Must not exceed 32768 characters.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Variable references $(VAR_NAME) are expanded using the previous defined environment variables in the container and any route environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. The $(VAR_NAME) syntax can be escaped with a double $$, ie: $$(VAR_NAME). Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "", and the maximum length is 32768 bytes.',
      })
      .exactOptional(),
    valueSource: GoogleCloudRunV2EnvVarSourceSchema.meta({
      description: "Source for the environment variable's value.",
    }).exactOptional(),
  })
  .meta({ description: 'EnvVar represents an environment variable present in a Container.' })

export type GoogleCloudRunV2EnvVar = z.infer<typeof GoogleCloudRunV2EnvVarSchema>

export const GoogleCloudRunV2GRPCActionSchema = z
  .object({
    port: z
      .int32()
      .meta({
        description:
          'Port number of the gRPC service. Number must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md ). If this is not specified, the default behavior is defined by gRPC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'GRPCAction describes an action involving a GRPC port.' })

export type GoogleCloudRunV2GRPCAction = z.infer<typeof GoogleCloudRunV2GRPCActionSchema>

export const GoogleCloudRunV2HTTPHeaderSchema = z
  .object({
    name: z.string().meta({ description: 'Required. The header field name' }).exactOptional(),
    value: z.string().meta({ description: 'The header field value' }).exactOptional(),
  })
  .meta({ description: 'HTTPHeader describes a custom header to be used in HTTP probes' })

export type GoogleCloudRunV2HTTPHeader = z.infer<typeof GoogleCloudRunV2HTTPHeaderSchema>

export const GoogleCloudRunV2HTTPGetActionSchema = z
  .object({
    httpHeaders: z
      .array(GoogleCloudRunV2HTTPHeaderSchema)
      .meta({ description: 'Custom headers to set in the request. HTTP allows repeated headers.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "Path to access on the HTTP server. Defaults to '/'." })
      .exactOptional(),
    port: z
      .int32()
      .meta({
        description:
          'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      })
      .exactOptional(),
  })
  .meta({ description: 'HTTPGetAction describes an action based on HTTP Get requests.' })

export type GoogleCloudRunV2HTTPGetAction = z.infer<typeof GoogleCloudRunV2HTTPGetActionSchema>

export const GoogleCloudRunV2TCPSocketActionSchema = z
  .object({
    port: z
      .int32()
      .meta({
        description:
          'Port number to access on the container. Must be in the range 1 to 65535. If not specified, defaults to the exposed port of the container, which is the value of container.ports[0].containerPort.',
      })
      .exactOptional(),
  })
  .meta({ description: 'TCPSocketAction describes an action based on opening a socket' })

export type GoogleCloudRunV2TCPSocketAction = z.infer<typeof GoogleCloudRunV2TCPSocketActionSchema>

export const GoogleCloudRunV2ProbeSchema = z
  .object({
    failureThreshold: z
      .int32()
      .meta({
        description:
          'Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
      })
      .exactOptional(),
    grpc: GoogleCloudRunV2GRPCActionSchema.meta({
      description:
        'GRPC specifies an action involving a gRPC port. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
    }).exactOptional(),
    httpGet: GoogleCloudRunV2HTTPGetActionSchema.meta({
      description:
        'HTTPGet specifies the http request to perform. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
    }).exactOptional(),
    initialDelaySeconds: z
      .int32()
      .meta({
        description:
          'Number of seconds after the container has started before the probe is initiated. Defaults to 0 seconds. Minimum value is 0. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240.',
      })
      .exactOptional(),
    periodSeconds: z
      .int32()
      .meta({
        description:
          'How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value for liveness probe is 3600. Maximum value for startup probe is 240. Must be greater or equal than timeout_seconds.',
      })
      .exactOptional(),
    tcpSocket: GoogleCloudRunV2TCPSocketActionSchema.meta({
      description:
        'TCPSocket specifies an action involving a TCP port. Exactly one of httpGet, tcpSocket, or grpc must be specified.',
    }).exactOptional(),
    timeoutSeconds: z
      .int32()
      .meta({
        description:
          'Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 3600. Must be smaller than period_seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
  })

export type GoogleCloudRunV2Probe = z.infer<typeof GoogleCloudRunV2ProbeSchema>

export const GoogleCloudRunV2ContainerPortSchema = z
  .object({
    containerPort: z
      .int32()
      .meta({
        description:
          'Port number the container listens on. This must be a valid TCP port number, 0 < container_port < 65536.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'If specified, used to specify which protocol to use. Allowed values are "http1" and "h2c".',
      })
      .exactOptional(),
  })
  .meta({ description: 'ContainerPort represents a network port in a single container.' })

export type GoogleCloudRunV2ContainerPort = z.infer<typeof GoogleCloudRunV2ContainerPortSchema>

export const GoogleCloudRunV2ResourceRequirementsSchema = z
  .object({
    cpuIdle: z
      .boolean()
      .meta({
        description:
          'Determines whether CPU is only allocated during requests (true by default). However, if ResourceRequirements is set, the caller must explicitly set this field to true to preserve the default behavior.',
      })
      .exactOptional(),
    limits: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Only `memory` and `cpu` keys in the map are supported. Notes: * The only supported values for CPU are '1', '2', '4', and '8'. Setting 4 CPU requires at least 2Gi of memory. For more information, go to https://cloud.google.com/run/docs/configuring/cpu. * For supported 'memory' values and syntax, go to https://cloud.google.com/run/docs/configuring/memory-limits",
      })
      .exactOptional(),
    startupCpuBoost: z
      .boolean()
      .meta({
        description:
          'Determines whether CPU should be boosted on startup of a new container instance above the requested CPU threshold, this can help reduce cold-start latency.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ResourceRequirements describes the compute resource requirements.' })

export type GoogleCloudRunV2ResourceRequirements = z.infer<
  typeof GoogleCloudRunV2ResourceRequirementsSchema
>

export const GoogleCloudRunV2VolumeMountSchema = z
  .object({
    mountPath: z
      .string()
      .meta({
        description:
          "Required. Path within the container at which the volume should be mounted. Must not contain ':'. For Cloud SQL volumes, it can be left empty, or must otherwise be `/cloudsql`. All instances defined in the Volume will be available as `/cloudsql/[instance]`. For more information on Cloud SQL volumes, visit https://cloud.google.com/sql/docs/mysql/connect-run",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Required. This must match the Name of a Volume.' })
      .exactOptional(),
  })
  .meta({ description: 'VolumeMount describes a mounting of a Volume within a container.' })

export type GoogleCloudRunV2VolumeMount = z.infer<typeof GoogleCloudRunV2VolumeMountSchema>

export const GoogleCloudRunV2ContainerSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({
        description:
          "Arguments to the entrypoint. The docker image's CMD is used if this is not provided.",
      })
      .exactOptional(),
    command: z
      .array(z.string())
      .meta({
        description:
          "Entrypoint array. Not executed within a shell. The docker image's ENTRYPOINT is used if this is not provided.",
      })
      .exactOptional(),
    dependsOn: z
      .array(z.string())
      .meta({ description: 'Names of the containers that must start before this container.' })
      .exactOptional(),
    env: z
      .array(GoogleCloudRunV2EnvVarSchema)
      .meta({ description: 'List of environment variables to set in the container.' })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'Required. Name of the container image in Dockerhub, Google Artifact Registry, or Google Container Registry. If the host is not provided, Dockerhub is assumed.',
      })
      .exactOptional(),
    livenessProbe: GoogleCloudRunV2ProbeSchema.meta({
      description:
        'Periodic probe of container liveness. Container will be restarted if the probe fails.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the container specified as a DNS_LABEL (RFC 1123).' })
      .exactOptional(),
    ports: z
      .array(GoogleCloudRunV2ContainerPortSchema)
      .meta({
        description:
          'List of ports to expose from the container. Only a single port can be specified. The specified ports must be listening on all interfaces (0.0.0.0) within the container to be accessible. If omitted, a port number will be chosen and passed to the container through the PORT environment variable for the container to listen on.',
      })
      .exactOptional(),
    resources: GoogleCloudRunV2ResourceRequirementsSchema.meta({
      description: 'Compute Resource requirements by this container.',
    }).exactOptional(),
    startupProbe: GoogleCloudRunV2ProbeSchema.meta({
      description:
        'Startup probe of application within the container. All other probes are disabled if a startup probe is provided, until it succeeds. Container will not be added to service endpoints if the probe fails.',
    }).exactOptional(),
    volumeMounts: z
      .array(GoogleCloudRunV2VolumeMountSchema)
      .meta({ description: "Volume to mount into the container's filesystem." })
      .exactOptional(),
    workingDir: z
      .string()
      .meta({
        description:
          "Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single application container. This specifies both the container to run, the command to run in the container and the arguments to supply to it. Note that additional arguments can be supplied by the system to the container at runtime.',
  })

export type GoogleCloudRunV2Container = z.infer<typeof GoogleCloudRunV2ContainerSchema>

export const GoogleCloudRunV2ContainerOverrideSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({
        description:
          'Optional. Arguments to the entrypoint. Will replace existing args for override.',
      })
      .exactOptional(),
    clearArgs: z
      .boolean()
      .meta({ description: 'Optional. True if the intention is to clear out existing args list.' })
      .exactOptional(),
    env: z
      .array(GoogleCloudRunV2EnvVarSchema)
      .meta({
        description:
          'List of environment variables to set in the container. Will be merged with existing env for override.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the container specified as a DNS_LABEL.' })
      .exactOptional(),
  })
  .meta({ description: 'Per-container override specification.' })

export type GoogleCloudRunV2ContainerOverride = z.infer<
  typeof GoogleCloudRunV2ContainerOverrideSchema
>

export const GoogleCloudRunV2EmptyDirVolumeSourceSchema = z
  .object({
    medium: z
      .enum(['MEDIUM_UNSPECIFIED', 'MEMORY'])
      .meta({
        description:
          'The medium on which the data is stored. Acceptable values today is only MEMORY or none. When none, the default will currently be backed by memory but could change over time. +optional',
      })
      .exactOptional(),
    sizeLimit: z
      .string()
      .meta({
        description:
          'Limit on the storage usable by this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers. The default is nil which means that the limit is undefined. More info: https://cloud.google.com/run/docs/configuring/in-memory-volumes#configure-volume. Info in Kubernetes: https://kubernetes.io/docs/concepts/storage/volumes/#emptydir',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'In memory (tmpfs) ephemeral storage. It is ephemeral in the sense that when the sandbox is taken down, the data is destroyed with it (it does not persist across sandbox runs).',
  })

export type GoogleCloudRunV2EmptyDirVolumeSource = z.infer<
  typeof GoogleCloudRunV2EmptyDirVolumeSourceSchema
>

export const GoogleCloudRunV2GCSVolumeSourceSchema = z
  .object({
    bucket: z.string().meta({ description: 'GCS Bucket name' }).exactOptional(),
    readOnly: z
      .boolean()
      .meta({ description: 'If true, mount the GCS bucket as read-only' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a GCS Bucket mounted as a volume.' })

export type GoogleCloudRunV2GCSVolumeSource = z.infer<typeof GoogleCloudRunV2GCSVolumeSourceSchema>

export const GoogleCloudRunV2NFSVolumeSourceSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'Path that is exported by the NFS server.' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({ description: 'If true, mount the NFS volume as read only' })
      .exactOptional(),
    server: z
      .string()
      .meta({ description: 'Hostname or IP address of the NFS server' })
      .exactOptional(),
  })
  .meta({ description: 'Represents an NFS mount.' })

export type GoogleCloudRunV2NFSVolumeSource = z.infer<typeof GoogleCloudRunV2NFSVolumeSourceSchema>

export const GoogleCloudRunV2VersionToPathSchema = z
  .object({
    mode: z
      .int32()
      .meta({
        description:
          "Integer octal mode bits to use on this file, must be a value between 01 and 0777 (octal). If 0 or not set, the Volume's default mode will be used. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.",
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Required. The relative path of the secret in the container.' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          "The Cloud Secret Manager secret version. Can be 'latest' for the latest value, or an integer or a secret alias for a specific version.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "VersionToPath maps a specific version of a secret to a relative file to mount to, relative to VolumeMount's mount_path.",
  })

export type GoogleCloudRunV2VersionToPath = z.infer<typeof GoogleCloudRunV2VersionToPathSchema>

export const GoogleCloudRunV2SecretVolumeSourceSchema = z
  .object({
    defaultMode: z
      .int32()
      .meta({
        description:
          'Integer representation of mode bits to use on created files by default. Must be a value between 0000 and 0777 (octal), defaulting to 0444. Directories within the path are not affected by this setting. Notes * Internally, a umask of 0222 will be applied to any non-zero value. * This is an integer representation of the mode bits. So, the octal integer value should look exactly as the chmod numeric notation with a leading zero. Some examples: for chmod 777 (a=rwx), set to 0777 (octal) or 511 (base-10). For chmod 640 (u=rw,g=r), set to 0640 (octal) or 416 (base-10). For chmod 755 (u=rwx,g=rx,o=rx), set to 0755 (octal) or 493 (base-10). * This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set. This might be in conflict with other options that affect the file mode, like fsGroup, and as a result, other mode bits could be set.',
      })
      .exactOptional(),
    items: z
      .array(GoogleCloudRunV2VersionToPathSchema)
      .meta({
        description:
          'If unspecified, the volume will expose a file whose name is the secret, relative to VolumeMount.mount_path. If specified, the key will be used as the version to fetch from Cloud Secret Manager and the path will be the name of the file exposed in the volume. When items are defined, they must specify a path and a version.',
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({
        description:
          'Required. The name of the secret in Cloud Secret Manager. Format: {secret} if the secret is in the same project. projects/{project}/secrets/{secret} if the secret is in a different project.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "The secret's value will be presented as the content of a file whose name is defined in the item path. If no items are defined, the name of the file is the secret.",
  })

export type GoogleCloudRunV2SecretVolumeSource = z.infer<
  typeof GoogleCloudRunV2SecretVolumeSourceSchema
>

export const GoogleCloudRunV2VolumeSchema = z
  .object({
    cloudSqlInstance: GoogleCloudRunV2CloudSqlInstanceSchema.meta({
      description:
        'For Cloud SQL volumes, contains the specific instances that should be mounted. Visit https://cloud.google.com/sql/docs/mysql/connect-run for more information on how to connect Cloud SQL and Cloud Run.',
    }).exactOptional(),
    emptyDir: GoogleCloudRunV2EmptyDirVolumeSourceSchema.meta({
      description: 'Ephemeral storage used as a shared volume.',
    }).exactOptional(),
    gcs: GoogleCloudRunV2GCSVolumeSourceSchema.meta({
      description: 'Persistent storage backed by a Google Cloud Storage bucket.',
    }).exactOptional(),
    name: z.string().meta({ description: "Required. Volume's name." }).exactOptional(),
    nfs: GoogleCloudRunV2NFSVolumeSourceSchema.meta({
      description: 'For NFS Voumes, contains the path to the nfs Volume',
    }).exactOptional(),
    secret: GoogleCloudRunV2SecretVolumeSourceSchema.meta({
      description: 'Secret represents a secret that should populate this volume.',
    }).exactOptional(),
  })
  .meta({ description: 'Volume represents a named volume in a container.' })

export type GoogleCloudRunV2Volume = z.infer<typeof GoogleCloudRunV2VolumeSchema>

export const GoogleCloudRunV2NetworkInterfaceSchema = z
  .object({
    network: z
      .string()
      .meta({
        description:
          'The VPC network that the Cloud Run resource will be able to send traffic to. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If network is not specified, it will be looked up from the subnetwork.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'The VPC subnetwork that the Cloud Run resource will get IPs from. At least one of network or subnetwork must be specified. If both network and subnetwork are specified, the given VPC subnetwork must belong to the given VPC network. If subnetwork is not specified, the subnetwork with the same name with the network will be used.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Network tags applied to this Cloud Run resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Direct VPC egress settings.' })

export type GoogleCloudRunV2NetworkInterface = z.infer<
  typeof GoogleCloudRunV2NetworkInterfaceSchema
>

export const GoogleCloudRunV2VpcAccessSchema = z
  .object({
    connector: z
      .string()
      .meta({
        description:
          'VPC Access connector name. Format: projects/{project}/locations/{location}/connectors/{connector}, where {project} can be project id or number. For more information on sending traffic to a VPC network via a connector, visit https://cloud.google.com/run/docs/configuring/vpc-connectors.',
      })
      .exactOptional(),
    egress: z
      .enum(['VPC_EGRESS_UNSPECIFIED', 'ALL_TRAFFIC', 'PRIVATE_RANGES_ONLY'])
      .meta({
        description:
          'Traffic VPC egress settings. If not provided, it defaults to PRIVATE_RANGES_ONLY.',
      })
      .exactOptional(),
    networkInterfaces: z
      .array(GoogleCloudRunV2NetworkInterfaceSchema)
      .meta({
        description:
          'Direct VPC egress settings. Currently only single network interface is supported.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'VPC Access settings. For more information on sending traffic to a VPC network, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
  })

export type GoogleCloudRunV2VpcAccess = z.infer<typeof GoogleCloudRunV2VpcAccessSchema>

export const GoogleCloudRunV2TaskTemplateSchema = z
  .object({
    containers: z
      .array(GoogleCloudRunV2ContainerSchema)
      .meta({
        description: 'Holds the single container that defines the unit of execution for this task.',
      })
      .exactOptional(),
    encryptionKey: z
      .string()
      .meta({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      })
      .exactOptional(),
    executionEnvironment: z
      .enum([
        'EXECUTION_ENVIRONMENT_UNSPECIFIED',
        'EXECUTION_ENVIRONMENT_GEN1',
        'EXECUTION_ENVIRONMENT_GEN2',
      ])
      .meta({ description: 'The execution environment being used to host this Task.' })
      .exactOptional(),
    maxRetries: z
      .int32()
      .meta({
        description:
          'Number of retries allowed per Task, before marking this Task failed. Defaults to 3.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout. Defaults to 600 seconds.',
      })
      .exactOptional(),
    volumes: z
      .array(GoogleCloudRunV2VolumeSchema)
      .meta({ description: 'A list of Volumes to make available to containers.' })
      .exactOptional(),
    vpcAccess: GoogleCloudRunV2VpcAccessSchema.meta({
      description:
        'VPC Access configuration to use for this Task. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
    }).exactOptional(),
  })
  .meta({
    description: 'TaskTemplate describes the data a task should have when created from a template.',
  })

export type GoogleCloudRunV2TaskTemplate = z.infer<typeof GoogleCloudRunV2TaskTemplateSchema>

export const GoogleCloudRunV2ExecutionSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      })
      .exactOptional(),
    cancelledCount: z
      .int32()
      .meta({
        description: 'Output only. The number of tasks which reached phase Cancelled.',
        readOnly: true,
      })
      .exactOptional(),
    completionTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the execution was completed. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    conditions: z
      .array(GoogleCloudRunV2ConditionSchema)
      .meta({
        description:
          'Output only. The Condition of this Execution, containing its readiness status, and detailed error information in case it did not reach the desired state.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the execution was acknowledged by the execution controller. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      })
      .exactOptional(),
    failedCount: z
      .int32()
      .meta({
        description: 'Output only. The number of tasks which reached phase Failed.',
        readOnly: true,
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      })
      .exactOptional(),
    job: z
      .string()
      .meta({ description: 'Output only. The name of the parent Job.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
        readOnly: true,
      })
      .exactOptional(),
    launchStage: z
      .enum([
        'LAUNCH_STAGE_UNSPECIFIED',
        'UNIMPLEMENTED',
        'PRELAUNCH',
        'EARLY_ACCESS',
        'ALPHA',
        'BETA',
        'GA',
        'DEPRECATED',
      ])
      .meta({
        description:
          'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
      })
      .exactOptional(),
    logUri: z
      .string()
      .meta({
        description:
          'Output only. URI where logs for this execution can be found in Cloud Console.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The unique name of this Execution.', readOnly: true })
      .exactOptional(),
    observedGeneration: z
      .string()
      .meta({
        description:
          'Output only. The generation of this Execution. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    parallelism: z
      .int32()
      .meta({
        description:
          'Output only. Specifies the maximum desired number of tasks the execution should run at any given time. Must be <= task_count. The actual number of tasks running in steady state will be less than this number when ((.spec.task_count - .status.successful) < .spec.parallelism), i.e. when the work left to do is less than max parallelism.',
        readOnly: true,
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      })
      .exactOptional(),
    retriedCount: z
      .int32()
      .meta({
        description: 'Output only. The number of tasks which have retried at least once.',
        readOnly: true,
      })
      .exactOptional(),
    runningCount: z
      .int32()
      .meta({ description: 'Output only. The number of actively running tasks.', readOnly: true })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the execution started to run. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    succeededCount: z
      .int32()
      .meta({
        description: 'Output only. The number of tasks which reached phase Succeeded.',
        readOnly: true,
      })
      .exactOptional(),
    taskCount: z
      .int32()
      .meta({
        description:
          'Output only. Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution.',
        readOnly: true,
      })
      .exactOptional(),
    template: GoogleCloudRunV2TaskTemplateSchema.meta({
      description: 'Output only. The template used to create tasks for this execution.',
      readOnly: true,
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last-modified time.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Execution represents the configuration of a single execution. A execution an immutable resource that references a container image which is run to completion.',
  })

export type GoogleCloudRunV2Execution = z.infer<typeof GoogleCloudRunV2ExecutionSchema>

export const GoogleCloudRunV2ExecutionReferenceSchema = z
  .object({
    completionTime: z
      .string()
      .meta({ description: 'Creation timestamp of the execution.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Creation timestamp of the execution.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the execution.' }).exactOptional(),
  })
  .meta({
    description:
      'Reference to an Execution. Use /Executions.GetExecution with the given name to get full execution including the latest status.',
  })

export type GoogleCloudRunV2ExecutionReference = z.infer<
  typeof GoogleCloudRunV2ExecutionReferenceSchema
>

export const GoogleCloudRunV2ExecutionTemplateSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 ExecutionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 ExecutionTemplate.",
      })
      .exactOptional(),
    parallelism: z
      .int32()
      .meta({
        description:
          'Specifies the maximum desired number of tasks the execution should run at given time. Must be <= task_count. When the job is run, if this field is 0 or unset, the maximum possible value will be used for that execution. The actual number of tasks running in steady state will be less than this number when there are fewer tasks waiting to be completed remaining, i.e. when the work left to do is less than max parallelism.',
      })
      .exactOptional(),
    taskCount: z
      .int32()
      .meta({
        description:
          'Specifies the desired number of tasks the execution should run. Setting to 1 means that parallelism is limited to 1 and the success of that task signals the success of the execution. Defaults to 1.',
      })
      .exactOptional(),
    template: GoogleCloudRunV2TaskTemplateSchema.meta({
      description:
        'Required. Describes the task(s) that will be created when executing an execution.',
    }).exactOptional(),
  })
  .meta({
    description:
      'ExecutionTemplate describes the data an execution should have when created from a template.',
  })

export type GoogleCloudRunV2ExecutionTemplate = z.infer<
  typeof GoogleCloudRunV2ExecutionTemplateSchema
>

export const GoogleCloudRunV2JobSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected on new resources. All system annotations in v1 now have a corresponding field in v2 Job. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      })
      .exactOptional(),
    binaryAuthorization: GoogleCloudRunV2BinaryAuthorizationSchema.meta({
      description: 'Settings for the Binary Authorization feature.',
    }).exactOptional(),
    client: z
      .string()
      .meta({ description: 'Arbitrary identifier for the API client.' })
      .exactOptional(),
    clientVersion: z
      .string()
      .meta({ description: 'Arbitrary version identifier for the API client.' })
      .exactOptional(),
    conditions: z
      .array(GoogleCloudRunV2ConditionSchema)
      .meta({
        description:
          'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Job does not reach its desired state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description: 'Output only. Email address of the authenticated creator.',
        readOnly: true,
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({ description: 'Output only. The deletion time.', readOnly: true })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      })
      .exactOptional(),
    executionCount: z
      .int32()
      .meta({
        description: 'Output only. Number of executions created for this job.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted.',
        readOnly: true,
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Job.",
      })
      .exactOptional(),
    lastModifier: z
      .string()
      .meta({
        description: 'Output only. Email address of the last authenticated modifier.',
        readOnly: true,
      })
      .exactOptional(),
    latestCreatedExecution: GoogleCloudRunV2ExecutionReferenceSchema.meta({
      description: 'Output only. Name of the last created execution.',
      readOnly: true,
    }).exactOptional(),
    launchStage: z
      .enum([
        'LAUNCH_STAGE_UNSPECIFIED',
        'UNIMPLEMENTED',
        'PRELAUNCH',
        'EARLY_ACCESS',
        'ALPHA',
        'BETA',
        'GA',
        'DEPRECATED',
      ])
      .meta({
        description:
          'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The fully qualified name of this Job. Format: projects/{project}/locations/{location}/jobs/{job}',
      })
      .exactOptional(),
    observedGeneration: z
      .string()
      .meta({
        description:
          'Output only. The generation of this Job. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          'Output only. Returns true if the Job is currently being acted upon by the system to bring it into the desired state. When a new Job is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Job to the desired state. This process is called reconciliation. While reconciliation is in process, `observed_generation` and `latest_succeeded_execution`, will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the state matches the Job, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `observed_generation` and `generation`, `latest_succeeded_execution` and `latest_created_execution`. If reconciliation failed, `observed_generation` and `latest_succeeded_execution` will have the state of the last succeeded execution or empty for newly created Job. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
        readOnly: true,
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    template: GoogleCloudRunV2ExecutionTemplateSchema.meta({
      description: 'Required. The template used to create executions for this Job.',
    }).exactOptional(),
    terminalCondition: GoogleCloudRunV2ConditionSchema.meta({
      description:
        'Output only. The Condition of this Job, containing its readiness status, and detailed error information in case it did not reach the desired state.',
      readOnly: true,
    }).exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server assigned unique identifier for the Execution. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last-modified time.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Job represents the configuration of a single job, which references a container image that is run to completion.',
  })

export type GoogleCloudRunV2Job = z.infer<typeof GoogleCloudRunV2JobSchema>

export const GoogleCloudRunV2ListExecutionsResponseSchema = z
  .object({
    executions: z
      .array(GoogleCloudRunV2ExecutionSchema)
      .meta({ description: 'The resulting list of Executions.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListExecutions request to continue.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing a list of Executions.' })

export type GoogleCloudRunV2ListExecutionsResponse = z.infer<
  typeof GoogleCloudRunV2ListExecutionsResponseSchema
>

export const GoogleCloudRunV2ListJobsResponseSchema = z
  .object({
    jobs: z
      .array(GoogleCloudRunV2JobSchema)
      .meta({ description: 'The resulting list of Jobs.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListJobs request to continue.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing a list of Jobs.' })

export type GoogleCloudRunV2ListJobsResponse = z.infer<
  typeof GoogleCloudRunV2ListJobsResponseSchema
>

export const GoogleCloudRunV2RevisionScalingSchema = z
  .object({
    maxInstanceCount: z
      .int32()
      .meta({ description: 'Maximum number of serving instances that this resource should have.' })
      .exactOptional(),
    minInstanceCount: z
      .int32()
      .meta({ description: 'Minimum number of serving instances that this resource should have.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings for revision-level scaling settings.' })

export type GoogleCloudRunV2RevisionScaling = z.infer<typeof GoogleCloudRunV2RevisionScalingSchema>

export const GoogleCloudRunV2RevisionScalingStatusSchema = z
  .object({
    desiredMinInstanceCount: z
      .int32()
      .meta({ description: 'The current number of min instances provisioned for this revision.' })
      .exactOptional(),
  })
  .meta({ description: 'Effective settings for the current revision' })

export type GoogleCloudRunV2RevisionScalingStatus = z.infer<
  typeof GoogleCloudRunV2RevisionScalingStatusSchema
>

export const GoogleCloudRunV2RevisionSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      })
      .exactOptional(),
    conditions: z
      .array(GoogleCloudRunV2ConditionSchema)
      .meta({
        description:
          'Output only. The Condition of this Revision, containing its readiness status, and detailed error information in case it did not reach a serving state.',
        readOnly: true,
      })
      .exactOptional(),
    containers: z
      .array(GoogleCloudRunV2ContainerSchema)
      .meta({
        description:
          'Holds the single container that defines the unit of execution for this Revision.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      })
      .exactOptional(),
    encryptionKey: z
      .string()
      .meta({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      })
      .exactOptional(),
    encryptionKeyRevocationAction: z
      .enum(['ENCRYPTION_KEY_REVOCATION_ACTION_UNSPECIFIED', 'PREVENT_NEW', 'SHUTDOWN'])
      .meta({ description: 'The action to take if the encryption key is revoked.' })
      .exactOptional(),
    encryptionKeyShutdownDuration: z
      .string()
      .meta({
        description:
          'If encryption_key_revocation_action is SHUTDOWN, the duration before shutting down all instances. The minimum increment is 1 hour.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      })
      .exactOptional(),
    executionEnvironment: z
      .enum([
        'EXECUTION_ENVIRONMENT_UNSPECIFIED',
        'EXECUTION_ENVIRONMENT_GEN1',
        'EXECUTION_ENVIRONMENT_GEN2',
      ])
      .meta({ description: 'The execution environment being used to host this Revision.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels.",
        readOnly: true,
      })
      .exactOptional(),
    launchStage: z
      .enum([
        'LAUNCH_STAGE_UNSPECIFIED',
        'UNIMPLEMENTED',
        'PRELAUNCH',
        'EARLY_ACCESS',
        'ALPHA',
        'BETA',
        'GA',
        'DEPRECATED',
      ])
      .meta({
        description:
          'The least stable launch stage needed to create this resource, as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. Note that this value might not be what was used as input. For example, if ALPHA was provided as input in the parent resource, but only BETA and GA-level features are were, this field will be BETA.',
      })
      .exactOptional(),
    logUri: z
      .string()
      .meta({
        description: 'Output only. The Google Console URI to obtain logs for the Revision.',
        readOnly: true,
      })
      .exactOptional(),
    maxInstanceRequestConcurrency: z
      .int32()
      .meta({
        description: 'Sets the maximum number of requests that each serving instance can receive.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The unique name of this Revision.', readOnly: true })
      .exactOptional(),
    observedGeneration: z
      .string()
      .meta({
        description:
          'Output only. The generation of this Revision currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Service.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    scaling: GoogleCloudRunV2RevisionScalingSchema.meta({
      description: 'Scaling settings for this revision.',
    }).exactOptional(),
    scalingStatus: GoogleCloudRunV2RevisionScalingStatusSchema.meta({
      description: 'Output only. The current effective scaling settings for the revision.',
      readOnly: true,
    }).exactOptional(),
    service: z
      .string()
      .meta({ description: 'Output only. The name of the parent service.', readOnly: true })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has.',
      })
      .exactOptional(),
    sessionAffinity: z.boolean().meta({ description: 'Enable session affinity.' }).exactOptional(),
    timeout: z
      .string()
      .meta({ description: 'Max allowed time for an instance to respond to a request.' })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server assigned unique identifier for the Revision. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last-modified time.', readOnly: true })
      .exactOptional(),
    volumes: z
      .array(GoogleCloudRunV2VolumeSchema)
      .meta({ description: 'A list of Volumes to make available to containers.' })
      .exactOptional(),
    vpcAccess: GoogleCloudRunV2VpcAccessSchema.meta({
      description:
        'VPC Access configuration for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Revision is an immutable snapshot of code and configuration. A Revision references a container image. Revisions are only created by updates to its parent Service.',
  })

export type GoogleCloudRunV2Revision = z.infer<typeof GoogleCloudRunV2RevisionSchema>

export const GoogleCloudRunV2ListRevisionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListRevisions request to continue.',
      })
      .exactOptional(),
    revisions: z
      .array(GoogleCloudRunV2RevisionSchema)
      .meta({ description: 'The resulting list of Revisions.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing a list of Revisions.' })

export type GoogleCloudRunV2ListRevisionsResponse = z.infer<
  typeof GoogleCloudRunV2ListRevisionsResponseSchema
>

export const GoogleCloudRunV2ServiceScalingSchema = z
  .object({
    minInstanceCount: z
      .int32()
      .meta({
        description:
          'total min instances for the service. This number of instances is divided among all revisions with specified traffic based on the percent of traffic they are receiving. (ALPHA)',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Scaling settings applied at the service level rather than at the revision level.',
  })

export type GoogleCloudRunV2ServiceScaling = z.infer<typeof GoogleCloudRunV2ServiceScalingSchema>

export const GoogleCloudRunV2RevisionTemplateSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system annotations in v1 now have a corresponding field in v2 RevisionTemplate. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      })
      .exactOptional(),
    containers: z
      .array(GoogleCloudRunV2ContainerSchema)
      .meta({
        description:
          'Holds the single container that defines the unit of execution for this Revision.',
      })
      .exactOptional(),
    encryptionKey: z
      .string()
      .meta({
        description:
          'A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
      })
      .exactOptional(),
    executionEnvironment: z
      .enum([
        'EXECUTION_ENVIRONMENT_UNSPECIFIED',
        'EXECUTION_ENVIRONMENT_GEN1',
        'EXECUTION_ENVIRONMENT_GEN2',
      ])
      .meta({ description: 'The sandbox environment to host this Revision.' })
      .exactOptional(),
    healthCheckDisabled: z
      .boolean()
      .meta({ description: 'Optional. Disables health checking containers during deployment.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 RevisionTemplate.",
      })
      .exactOptional(),
    maxInstanceRequestConcurrency: z
      .int32()
      .meta({
        description: 'Sets the maximum number of requests that each serving instance can receive.',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({
        description:
          'The unique name for the revision. If this field is omitted, it will be automatically generated based on the Service name.',
      })
      .exactOptional(),
    scaling: GoogleCloudRunV2RevisionScalingSchema.meta({
      description: 'Scaling settings for this Revision.',
    }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          "Email address of the IAM service account associated with the revision of the service. The service account represents the identity of the running revision, and determines what permissions the revision has. If not provided, the revision will use the project's default service account.",
      })
      .exactOptional(),
    sessionAffinity: z
      .boolean()
      .meta({ description: 'Optional. Enable session affinity.' })
      .exactOptional(),
    timeout: z
      .string()
      .meta({ description: 'Max allowed time for an instance to respond to a request.' })
      .exactOptional(),
    volumes: z
      .array(GoogleCloudRunV2VolumeSchema)
      .meta({ description: 'A list of Volumes to make available to containers.' })
      .exactOptional(),
    vpcAccess: GoogleCloudRunV2VpcAccessSchema.meta({
      description:
        'VPC Access configuration to use for this Revision. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
    }).exactOptional(),
  })
  .meta({
    description:
      'RevisionTemplate describes the data a revision should have when created from a template.',
  })

export type GoogleCloudRunV2RevisionTemplate = z.infer<
  typeof GoogleCloudRunV2RevisionTemplateSchema
>

export const GoogleCloudRunV2TrafficTargetSchema = z
  .object({
    percent: z
      .int32()
      .meta({
        description:
          'Specifies percent of the traffic to this Revision. This defaults to zero if unspecified.',
      })
      .exactOptional(),
    revision: z
      .string()
      .meta({
        description:
          'Revision to which to send this portion of traffic, if traffic allocation is by revision.',
      })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description:
          'Indicates a string to be part of the URI to exclusively reference this target.',
      })
      .exactOptional(),
    type: z
      .enum([
        'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED',
        'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST',
        'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION',
      ])
      .meta({ description: 'The allocation type for this traffic target.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Holds a single traffic routing entry for the Service. Allocations can be done to a specific Revision name, or pointing to the latest Ready Revision.',
  })

export type GoogleCloudRunV2TrafficTarget = z.infer<typeof GoogleCloudRunV2TrafficTargetSchema>

export const GoogleCloudRunV2TrafficTargetStatusSchema = z
  .object({
    percent: z
      .int32()
      .meta({ description: 'Specifies percent of the traffic to this Revision.' })
      .exactOptional(),
    revision: z
      .string()
      .meta({ description: 'Revision to which this traffic is sent.' })
      .exactOptional(),
    tag: z
      .string()
      .meta({
        description: 'Indicates the string used in the URI to exclusively reference this target.',
      })
      .exactOptional(),
    type: z
      .enum([
        'TRAFFIC_TARGET_ALLOCATION_TYPE_UNSPECIFIED',
        'TRAFFIC_TARGET_ALLOCATION_TYPE_LATEST',
        'TRAFFIC_TARGET_ALLOCATION_TYPE_REVISION',
      ])
      .meta({ description: 'The allocation type for this traffic target.' })
      .exactOptional(),
    uri: z.string().meta({ description: 'Displays the target URI.' }).exactOptional(),
  })
  .meta({ description: 'Represents the observed state of a single `TrafficTarget` entry.' })

export type GoogleCloudRunV2TrafficTargetStatus = z.infer<
  typeof GoogleCloudRunV2TrafficTargetStatusSchema
>

export const GoogleCloudRunV2ServiceSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects. Cloud Run API v2 does not support annotations with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected in new resources. All system annotations in v1 now have a corresponding field in v2 Service. This field follows Kubernetes annotations' namespacing, limits, and rules.",
      })
      .exactOptional(),
    binaryAuthorization: GoogleCloudRunV2BinaryAuthorizationSchema.meta({
      description: 'Settings for the Binary Authorization feature.',
    }).exactOptional(),
    client: z
      .string()
      .meta({ description: 'Arbitrary identifier for the API client.' })
      .exactOptional(),
    clientVersion: z
      .string()
      .meta({ description: 'Arbitrary version identifier for the API client.' })
      .exactOptional(),
    conditions: z
      .array(GoogleCloudRunV2ConditionSchema)
      .meta({
        description:
          'Output only. The Conditions of all other associated sub-resources. They contain additional diagnostics information in case the Service does not reach its Serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The creation time.', readOnly: true })
      .exactOptional(),
    creator: z
      .string()
      .meta({
        description: 'Output only. Email address of the authenticated creator.',
        readOnly: true,
      })
      .exactOptional(),
    customAudiences: z
      .array(z.string())
      .meta({
        description:
          'One or more custom audiences that you want this service to support. Specify each custom audience as the full URL in a string. The custom audiences are encoded in the token and used to authenticate requests. For more information, see https://cloud.google.com/run/docs/configuring/custom-audiences.',
      })
      .exactOptional(),
    defaultUriDisabled: z
      .boolean()
      .meta({
        description: 'Optional. Disables public resolution of the default URI of this service.',
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({ description: 'Output only. The deletion time.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'User-provided description of the Service. This field currently has a 512-character limit.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted.',
        readOnly: true,
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
        readOnly: true,
      })
      .exactOptional(),
    ingress: z
      .enum([
        'INGRESS_TRAFFIC_UNSPECIFIED',
        'INGRESS_TRAFFIC_ALL',
        'INGRESS_TRAFFIC_INTERNAL_ONLY',
        'INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER',
      ])
      .meta({
        description:
          'Provides the ingress settings for this Service. On output, returns the currently observed ingress settings, or INGRESS_TRAFFIC_UNSPECIFIED if no revision is active.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels. Cloud Run API v2 does not support labels with `run.googleapis.com`, `cloud.googleapis.com`, `serving.knative.dev`, or `autoscaling.knative.dev` namespaces, and they will be rejected. All system labels in v1 now have a corresponding field in v2 Service.",
      })
      .exactOptional(),
    lastModifier: z
      .string()
      .meta({
        description: 'Output only. Email address of the last authenticated modifier.',
        readOnly: true,
      })
      .exactOptional(),
    latestCreatedRevision: z
      .string()
      .meta({
        description:
          'Output only. Name of the last created revision. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    latestReadyRevision: z
      .string()
      .meta({
        description:
          'Output only. Name of the latest revision that is serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    launchStage: z
      .enum([
        'LAUNCH_STAGE_UNSPECIFIED',
        'UNIMPLEMENTED',
        'PRELAUNCH',
        'EARLY_ACCESS',
        'ALPHA',
        'BETA',
        'GA',
        'DEPRECATED',
      ])
      .meta({
        description:
          'The launch stage as defined by [Google Cloud Platform Launch Stages](https://cloud.google.com/terms/launch-stages). Cloud Run supports `ALPHA`, `BETA`, and `GA`. If no value is specified, GA is assumed. Set the launch stage to a preview stage on input to allow use of preview features in that stage. On read (or output), describes whether the resource uses preview features. For example, if ALPHA is provided as input, but only BETA and GA-level features are used, this field will be BETA on output.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The fully qualified name of this Service. In CreateServiceRequest, this field is ignored, and instead composed from CreateServiceRequest.parent and CreateServiceRequest.service_id. Format: projects/{project}/locations/{location}/services/{service_id}',
      })
      .exactOptional(),
    observedGeneration: z
      .string()
      .meta({
        description:
          'Output only. The generation of this Service currently serving traffic. See comments in `reconciling` for additional information on reconciliation process in Cloud Run. Please note that unlike v1, this is an int64 value. As with most Google APIs, its JSON representation will be a `string` instead of an `integer`.',
        readOnly: true,
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          'Output only. Returns true if the Service is currently being acted upon by the system to bring it into the desired state. When a new Service is created, or an existing one is updated, Cloud Run will asynchronously perform all necessary steps to bring the Service to the desired serving state. This process is called reconciliation. While reconciliation is in process, `observed_generation`, `latest_ready_revison`, `traffic_statuses`, and `uri` will have transient values that might mismatch the intended state: Once reconciliation is over (and this field is false), there are two possible outcomes: reconciliation succeeded and the serving state matches the Service, or there was an error, and reconciliation failed. This state can be found in `terminal_condition.state`. If reconciliation succeeded, the following fields will match: `traffic` and `traffic_statuses`, `observed_generation` and `generation`, `latest_ready_revision` and `latest_created_revision`. If reconciliation failed, `traffic_statuses`, `observed_generation`, and `latest_ready_revision` will have the state of the last serving revision, or empty for newly created Services. Additional information on the failure can be found in `terminal_condition` and `conditions`.',
        readOnly: true,
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    scaling: GoogleCloudRunV2ServiceScalingSchema.meta({
      description: 'Optional. Specifies service-level scaling settings',
    }).exactOptional(),
    template: GoogleCloudRunV2RevisionTemplateSchema.meta({
      description: 'Required. The template used to create revisions for this Service.',
    }).exactOptional(),
    terminalCondition: GoogleCloudRunV2ConditionSchema.meta({
      description:
        'Output only. The Condition of this Service, containing its readiness status, and detailed error information in case it did not reach a serving state. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
      readOnly: true,
    }).exactOptional(),
    traffic: z
      .array(GoogleCloudRunV2TrafficTargetSchema)
      .meta({
        description:
          'Specifies how to distribute traffic over a collection of Revisions belonging to the Service. If traffic is empty or not provided, defaults to 100% traffic to the latest `Ready` Revision.',
      })
      .exactOptional(),
    trafficStatuses: z
      .array(GoogleCloudRunV2TrafficTargetStatusSchema)
      .meta({
        description:
          'Output only. Detailed status information for corresponding traffic targets. See comments in `reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server assigned unique identifier for the trigger. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last-modified time.', readOnly: true })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description: 'Output only. The main URI in which this Service is serving traffic.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Service acts as a top-level container that manages a set of configurations and revision templates which implement a network service. Service exists to provide a singular abstraction which can be access controlled, reasoned about, and which encapsulates software lifecycle decisions such as rollout policy and team resource ownership.',
  })

export type GoogleCloudRunV2Service = z.infer<typeof GoogleCloudRunV2ServiceSchema>

export const GoogleCloudRunV2ListServicesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListServices request to continue.',
      })
      .exactOptional(),
    services: z
      .array(GoogleCloudRunV2ServiceSchema)
      .meta({ description: 'The resulting list of Services.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing a list of Services.' })

export type GoogleCloudRunV2ListServicesResponse = z.infer<
  typeof GoogleCloudRunV2ListServicesResponseSchema
>

export const GoogleRpcStatusSchema = z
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

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleCloudRunV2TaskAttemptResultSchema = z
  .object({
    exitCode: z
      .int32()
      .meta({
        description:
          'Output only. The exit code of this attempt. This may be unset if the container was unable to exit cleanly with a code due to some other failure. See status field for possible failure details.',
        readOnly: true,
      })
      .exactOptional(),
    status: GoogleRpcStatusSchema.meta({
      description:
        'Output only. The status of this attempt. If the status code is OK, then the attempt succeeded.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Result of a task attempt.' })

export type GoogleCloudRunV2TaskAttemptResult = z.infer<
  typeof GoogleCloudRunV2TaskAttemptResultSchema
>

export const GoogleCloudRunV2TaskSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Output only. Unstructured key value map that may be set by external tools to store and arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        readOnly: true,
      })
      .exactOptional(),
    completionTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the Task was completed. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    conditions: z
      .array(GoogleCloudRunV2ConditionSchema)
      .meta({
        description:
          'Output only. The Condition of this Task, containing its readiness status, and detailed error information in case it did not reach the desired state.',
        readOnly: true,
      })
      .exactOptional(),
    containers: z
      .array(GoogleCloudRunV2ContainerSchema)
      .meta({
        description: 'Holds the single container that defines the unit of execution for this task.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the task was created by the system. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the deletion time. It is only populated as a response to a Delete request.',
        readOnly: true,
      })
      .exactOptional(),
    encryptionKey: z
      .string()
      .meta({
        description:
          'Output only. A reference to a customer managed encryption key (CMEK) to use to encrypt this container image. For more information, go to https://cloud.google.com/run/docs/securing/using-cmek',
        readOnly: true,
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
        readOnly: true,
      })
      .exactOptional(),
    execution: z
      .string()
      .meta({ description: 'Output only. The name of the parent Execution.', readOnly: true })
      .exactOptional(),
    executionEnvironment: z
      .enum([
        'EXECUTION_ENVIRONMENT_UNSPECIFIED',
        'EXECUTION_ENVIRONMENT_GEN1',
        'EXECUTION_ENVIRONMENT_GEN2',
      ])
      .meta({ description: 'The execution environment being used to host this Task.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. For a deleted resource, the time after which it will be permamently deleted. It is only populated as a response to a Delete request.',
        readOnly: true,
      })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Output only. A number that monotonically increases every time the user modifies the desired state.',
        readOnly: true,
      })
      .exactOptional(),
    index: z
      .int32()
      .meta({
        description: 'Output only. Index of the Task, unique per execution, and beginning at 0.',
        readOnly: true,
      })
      .exactOptional(),
    job: z
      .string()
      .meta({ description: 'Output only. The name of the parent Job.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Output only. Unstructured key value map that can be used to organize and categorize objects. User-provided labels are shared with Google's billing system, so they can be used to filter, or break down billing charges by team, component, environment, state, etc. For more information, visit https://cloud.google.com/resource-manager/docs/creating-managing-labels or https://cloud.google.com/run/docs/configuring/labels",
        readOnly: true,
      })
      .exactOptional(),
    lastAttemptResult: GoogleCloudRunV2TaskAttemptResultSchema.meta({
      description: 'Output only. Result of the last attempt of this Task.',
      readOnly: true,
    }).exactOptional(),
    logUri: z
      .string()
      .meta({
        description:
          'Output only. URI where logs for this execution can be found in Cloud Console.',
        readOnly: true,
      })
      .exactOptional(),
    maxRetries: z
      .int32()
      .meta({ description: 'Number of retries allowed per Task, before marking this Task failed.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The unique name of this Task.', readOnly: true })
      .exactOptional(),
    observedGeneration: z
      .string()
      .meta({
        description:
          'Output only. The generation of this Task. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.',
        readOnly: true,
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          "Output only. Indicates whether the resource's reconciliation is still in progress. See comments in `Job.reconciling` for additional information on reconciliation process in Cloud Run.",
        readOnly: true,
      })
      .exactOptional(),
    retried: z
      .int32()
      .meta({
        description:
          'Output only. The number of times this Task was retried. Tasks are retried when they fail up to the maxRetries limit.',
        readOnly: true,
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({ description: 'Output only. Reserved for future use.', readOnly: true })
      .exactOptional(),
    scheduledTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the task was scheduled to run by the system. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          "Email address of the IAM service account associated with the Task of a Job. The service account represents the identity of the running task, and determines what permissions the task has. If not provided, the task will use the project's default service account.",
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Output only. Represents time when the task started to run. It is not guaranteed to be set in happens-before order across separate operations.',
        readOnly: true,
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Max allowed time duration the Task may be active before the system will actively try to mark it failed and kill associated containers. This applies per attempt of a task, meaning each retry can run for the full timeout.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'Output only. Server assigned unique identifier for the Task. The value is a UUID4 string and guaranteed to remain unchanged until the resource is deleted.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. The last-modified time.', readOnly: true })
      .exactOptional(),
    volumes: z
      .array(GoogleCloudRunV2VolumeSchema)
      .meta({ description: 'A list of Volumes to make available to containers.' })
      .exactOptional(),
    vpcAccess: GoogleCloudRunV2VpcAccessSchema.meta({
      description:
        'Output only. VPC Access configuration to use for this Task. For more information, visit https://cloud.google.com/run/docs/configuring/connecting-vpc.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Task represents a single run of a container to completion.' })

export type GoogleCloudRunV2Task = z.infer<typeof GoogleCloudRunV2TaskSchema>

export const GoogleCloudRunV2ListTasksResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token indicating there are more items than page_size. Use it in the next ListTasks request to continue.',
      })
      .exactOptional(),
    tasks: z
      .array(GoogleCloudRunV2TaskSchema)
      .meta({ description: 'The resulting list of Tasks.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message containing a list of Tasks.' })

export type GoogleCloudRunV2ListTasksResponse = z.infer<
  typeof GoogleCloudRunV2ListTasksResponseSchema
>

export const GoogleCloudRunV2OverridesSchema = z
  .object({
    containerOverrides: z
      .array(GoogleCloudRunV2ContainerOverrideSchema)
      .meta({ description: 'Per container override specification.' })
      .exactOptional(),
    taskCount: z
      .int32()
      .meta({
        description:
          'Optional. The desired number of tasks the execution should run. Will replace existing task_count value.',
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'Duration in seconds the task may be active before the system will actively try to mark it failed and kill associated containers. Will replace existing timeout_seconds value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'RunJob Overrides that contains Execution fields to be overridden.' })

export type GoogleCloudRunV2Overrides = z.infer<typeof GoogleCloudRunV2OverridesSchema>

export const GoogleCloudRunV2RunJobRequestSchema = z
  .object({
    etag: z
      .string()
      .meta({
        description:
          'A system-generated fingerprint for this version of the resource. May be used to detect modification conflict during updates.',
      })
      .exactOptional(),
    overrides: GoogleCloudRunV2OverridesSchema.meta({
      description:
        'Overrides specification for a given execution of a job. If provided, overrides will be applied to update the execution or task spec.',
    }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'Indicates that the request should be validated without actually deleting any resources.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message to create a new Execution of a Job.' })

export type GoogleCloudRunV2RunJobRequest = z.infer<typeof GoogleCloudRunV2RunJobRequestSchema>

export const GoogleIamV1AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type GoogleIamV1AuditLogConfig = z.infer<typeof GoogleIamV1AuditLogConfigSchema>

export const GoogleIamV1AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(GoogleIamV1AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type GoogleIamV1AuditConfig = z.infer<typeof GoogleIamV1AuditConfigSchema>

export const GoogleTypeExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type GoogleTypeExpr = z.infer<typeof GoogleTypeExprSchema>

export const GoogleIamV1BindingSchema = z
  .object({
    condition: GoogleTypeExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workforce identity pool. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/group/{group_id}`: All workforce identities in a group. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All workforce identities with a specific attribute value. * `principalSet://iam.googleapis.com/locations/global/workforcePools/{pool_id}/*`: All identities in a workforce identity pool. * `principal://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/subject/{subject_attribute_value}`: A single identity in a workload identity pool. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/group/{group_id}`: A workload identity pool group. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/attribute.{attribute_name}/{attribute_value}`: All identities in a workload identity pool with a certain attribute. * `principalSet://iam.googleapis.com/projects/{project_number}/locations/global/workloadIdentityPools/{pool_id}/*`: All identities in a workload identity pool. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding. * `deleted:principal://iam.googleapis.com/locations/global/workforcePools/{pool_id}/subject/{subject_attribute_value}`: Deleted single identity in a workforce identity pool. For example, `deleted:principal://iam.googleapis.com/locations/global/workforcePools/my-pool-id/subject/my-subject-attribute-value`.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`. For an overview of the IAM roles and permissions, see the [IAM documentation](https://cloud.google.com/iam/docs/roles-overview). For a list of the available pre-defined roles, see [here](https://cloud.google.com/iam/docs/understanding-roles).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type GoogleIamV1Binding = z.infer<typeof GoogleIamV1BindingSchema>

export const GoogleIamV1PolicySchema = z
  .object({
    auditConfigs: z
      .array(GoogleIamV1AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(GoogleIamV1BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** ``` { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } ``` **YAML example:** ``` bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 ``` For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type GoogleIamV1Policy = z.infer<typeof GoogleIamV1PolicySchema>

export const GoogleIamV1SetIamPolicyRequestSchema = z
  .object({
    policy: GoogleIamV1PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type GoogleIamV1SetIamPolicyRequest = z.infer<typeof GoogleIamV1SetIamPolicyRequestSchema>

export const GoogleIamV1TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsRequest = z.infer<
  typeof GoogleIamV1TestIamPermissionsRequestSchema
>

export const GoogleIamV1TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type GoogleIamV1TestIamPermissionsResponse = z.infer<
  typeof GoogleIamV1TestIamPermissionsResponseSchema
>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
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
          'The normal, successful response of the operation. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleLongrunningWaitOperationRequestSchema = z
  .object({
    timeout: z
      .string()
      .meta({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request message for Operations.WaitOperation.' })

export type GoogleLongrunningWaitOperationRequest = z.infer<
  typeof GoogleLongrunningWaitOperationRequestSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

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

export const getV2NameHandler = defineHandler({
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
  response: GoogleCloudRunV2RevisionSchema,
})

export const deleteV2NameHandler = defineHandler({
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
    etag: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  response: GoogleLongrunningOperationSchema,
})

export const patchV2NameHandler = defineHandler({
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
    allowMissing: z.stringbool().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudRunV2ServiceSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2NameOperationsHandler = defineHandler({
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
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const postV2NameCancelHandler = defineHandler({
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
  json: GoogleCloudRunV2CancelExecutionRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2NameRunHandler = defineHandler({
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
  json: GoogleCloudRunV2RunJobRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV2NameWaitHandler = defineHandler({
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
  json: GoogleLongrunningWaitOperationRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2ParentExecutionsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudRunV2ListExecutionsResponseSchema,
})

export const getV2ParentJobsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudRunV2ListJobsResponseSchema,
})

export const postV2ParentJobsHandler = defineHandler({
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
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudRunV2JobSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2ParentRevisionsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudRunV2ListRevisionsResponseSchema,
})

export const getV2ParentServicesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudRunV2ListServicesResponseSchema,
})

export const postV2ParentServicesHandler = defineHandler({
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
    serviceId: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  json: GoogleCloudRunV2ServiceSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV2ParentTasksHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudRunV2ListTasksResponseSchema,
})

export const getV2ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
    'options.requestedPolicyVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GoogleIamV1PolicySchema,
})

export const postV2ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GoogleIamV1SetIamPolicyRequestSchema,
  response: GoogleIamV1PolicySchema,
})

export const postV2ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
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
  json: GoogleIamV1TestIamPermissionsRequestSchema,
  response: GoogleIamV1TestIamPermissionsResponseSchema,
})
