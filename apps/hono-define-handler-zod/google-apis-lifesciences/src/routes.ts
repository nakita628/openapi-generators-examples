import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceleratorSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'How many accelerators of this type to attach.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The accelerator type string (for example, "nvidia-tesla-k80"). Only NVIDIA GPU accelerators are currently supported. If an NVIDIA GPU is attached, the required runtime libraries will be made available to all containers under `/usr/local/nvidia`. The driver version to install must be specified using the NVIDIA driver version parameter on the virtual machine specification. Note that attaching a GPU increases the worker VM startup time by a few minutes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Carries information about an accelerator that can be attached to a VM.' })

export type Accelerator = z.infer<typeof AcceleratorSchema>

export const SecretSchema = z
  .object({
    cipherText: z
      .string()
      .meta({
        description:
          'The value of the cipherText response from the `encrypt` method. This field is intentionally unaudited.',
      })
      .exactOptional(),
    keyName: z
      .string()
      .meta({
        description:
          'The name of the Cloud KMS key that will be used to decrypt the secret value. The VM service account must have the required permissions and authentication scopes to invoke the `decrypt` method on the specified key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Holds encrypted information that is only decrypted and stored in RAM by the worker VM when running the pipeline.',
  })

export type Secret = z.infer<typeof SecretSchema>

export const MountSchema = z
  .object({
    disk: z
      .string()
      .meta({
        description: 'The name of the disk to mount, as specified in the resources section.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path to mount the disk inside the container.' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({ description: 'If true, the disk is mounted read-only inside the container.' })
      .exactOptional(),
  })
  .meta({ description: 'Carries information about a particular disk mount inside a container.' })

export type Mount = z.infer<typeof MountSchema>

export const ActionSchema = z
  .object({
    alwaysRun: z
      .boolean()
      .meta({
        description:
          'By default, after an action fails, no further actions are run. This flag indicates that this action must be run even if the pipeline has already failed. This is useful for actions that copy output files off of the VM or for debugging. Note that no actions will be run if image prefetching fails.',
      })
      .exactOptional(),
    blockExternalNetwork: z
      .boolean()
      .meta({ description: 'Prevents the container from accessing the external network.' })
      .exactOptional(),
    commands: z
      .array(z.string())
      .meta({
        description:
          'If specified, overrides the `CMD` specified in the container. If the container also has an `ENTRYPOINT` the values are used as entrypoint arguments. Otherwise, they are used as a command and arguments to run inside the container.',
      })
      .exactOptional(),
    containerName: z
      .string()
      .meta({
        description:
          'An optional name for the container. The container hostname will be set to this name, making it useful for inter-container communication. The name must contain only upper and lowercase alphanumeric characters and hyphens and cannot start with a hyphen.',
      })
      .exactOptional(),
    credentials: SecretSchema.meta({
      description:
        'If the specified image is hosted on a private registry other than Google Container Registry, the credentials required to pull the image must be specified here as an encrypted secret. The secret must decrypt to a JSON-encoded dictionary containing both `username` and `password` keys.',
    }).exactOptional(),
    disableImagePrefetch: z
      .boolean()
      .meta({
        description:
          'All container images are typically downloaded before any actions are executed. This helps prevent typos in URIs or issues like lack of disk space from wasting large amounts of compute resources. If set, this flag prevents the worker from downloading the image until just before the action is executed.',
      })
      .exactOptional(),
    disableStandardErrorCapture: z
      .boolean()
      .meta({
        description:
          "A small portion of the container's standard error stream is typically captured and returned inside the `ContainerStoppedEvent`. Setting this flag disables this functionality.",
      })
      .exactOptional(),
    enableFuse: z
      .boolean()
      .meta({
        description:
          'Enable access to the FUSE device for this action. Filesystems can then be mounted into disks shared with other actions. The other actions do not need the `enable_fuse` flag to access the mounted filesystem. This has the effect of causing the container to be executed with `CAP_SYS_ADMIN` and exposes `/dev/fuse` to the container, so use it only for containers you trust.',
      })
      .exactOptional(),
    encryptedEnvironment: SecretSchema.meta({
      description:
        'The encrypted environment to pass into the container. This environment is merged with values specified in the google.cloud.lifesciences.v2beta.Pipeline message, overwriting any duplicate values. The secret must decrypt to a JSON-encoded dictionary where key-value pairs serve as environment variable names and their values. The decoded environment variables can overwrite the values specified by the `environment` field.',
    }).exactOptional(),
    entrypoint: z
      .string()
      .meta({ description: 'If specified, overrides the `ENTRYPOINT` specified in the container.' })
      .exactOptional(),
    environment: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The environment to pass into the container. This environment is merged with values specified in the google.cloud.lifesciences.v2beta.Pipeline message, overwriting any duplicate values. In addition to the values passed here, a few other values are automatically injected into the environment. These cannot be hidden or overwritten. `GOOGLE_PIPELINE_FAILED` will be set to "1" if the pipeline failed because an action has exited with a non-zero status (and did not have the `IGNORE_EXIT_STATUS` flag set). This can be used to determine if additional debug or logging actions should execute. `GOOGLE_LAST_EXIT_STATUS` will be set to the exit status of the last non-background action that executed. This can be used by workflow engine authors to determine whether an individual action has succeeded or failed.',
      })
      .exactOptional(),
    ignoreExitStatus: z
      .boolean()
      .meta({
        description:
          'Normally, a non-zero exit status causes the pipeline to fail. This flag allows execution of other actions to continue instead.',
      })
      .exactOptional(),
    imageUri: z
      .string()
      .meta({
        description:
          "Required. The URI to pull the container image from. Note that all images referenced by actions in the pipeline are pulled before the first action runs. If multiple actions reference the same image, it is only pulled once, ensuring that the same image is used for all actions in a single pipeline. The image URI can be either a complete host and image specification (e.g., quay.io/biocontainers/samtools), a library and image name (e.g., google/cloud-sdk) or a bare image name ('bash') to pull from the default library. No schema is required in any of these cases. If the specified image is not public, the service account specified for the Virtual Machine must have access to pull the images from GCR, or appropriate credentials must be specified in the google.cloud.lifesciences.v2beta.Action.credentials field.",
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Labels to associate with the action. This field is provided to assist workflow engine authors in identifying actions (for example, to indicate what sort of action they perform, such as localization or debugging). They are returned in the operation metadata, but are otherwise ignored.',
      })
      .exactOptional(),
    mounts: z
      .array(MountSchema)
      .meta({
        description:
          "A list of mounts to make available to the action. In addition to the values specified here, every action has a special virtual disk mounted under `/google` that contains log files and other operational components. - /google/logs All logs written during the pipeline execution. - /google/logs/output The combined standard output and standard error of all actions run as part of the pipeline execution. - /google/logs/action/*/stdout The complete contents of each individual action's standard output. - /google/logs/action/*/stderr The complete contents of each individual action's standard error output. ",
      })
      .exactOptional(),
    pidNamespace: z
      .string()
      .meta({
        description:
          'An optional identifier for a PID namespace to run the action inside. Multiple actions should use the same string to share a namespace. If unspecified, a separate isolated namespace is used.',
      })
      .exactOptional(),
    portMappings: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A map of containers to host port mappings for this container. If the container already specifies exposed ports, use the `PUBLISH_EXPOSED_PORTS` flag instead. The host port number must be less than 65536. If it is zero, an unused random port is assigned. To determine the resulting port number, consult the `ContainerStartedEvent` in the operation metadata.',
      })
      .exactOptional(),
    publishExposedPorts: z
      .boolean()
      .meta({
        description:
          'Exposes all ports specified by `EXPOSE` statements in the container. To discover the host side port numbers, consult the `ACTION_STARTED` event in the operation metadata.',
      })
      .exactOptional(),
    runInBackground: z
      .boolean()
      .meta({
        description:
          'This flag allows an action to continue running in the background while executing subsequent actions. This is useful to provide services to other actions (or to provide debugging support tools like SSH servers).',
      })
      .exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'The maximum amount of time to give the action to complete. If the action fails to complete before the timeout, it will be terminated and the exit status will be non-zero. The pipeline will continue or terminate based on the rules defined by the `ALWAYS_RUN` and `IGNORE_EXIT_STATUS` flags.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies a single action that runs a Docker container.' })

export type Action = z.infer<typeof ActionSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const ContainerKilledEventSchema = z
  .object({
    actionId: z
      .int32()
      .meta({ description: 'The numeric ID of the action that started the container.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An event generated when a container is forcibly terminated by the worker. Currently, this only occurs when the container outlives the timeout specified by the user.',
  })

export type ContainerKilledEvent = z.infer<typeof ContainerKilledEventSchema>

export const ContainerStartedEventSchema = z
  .object({
    actionId: z
      .int32()
      .meta({ description: 'The numeric ID of the action that started this container.' })
      .exactOptional(),
    ipAddress: z
      .string()
      .meta({
        description:
          'The public IP address that can be used to connect to the container. This field is only populated when at least one port mapping is present. If the instance was created with a private address, this field will be empty even if port mappings exist.',
      })
      .exactOptional(),
    portMappings: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'The container-to-host port mappings installed for this container. This set will contain any ports exposed using the `PUBLISH_EXPOSED_PORTS` flag as well as any specified in the `Action` definition.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when a container starts.' })

export type ContainerStartedEvent = z.infer<typeof ContainerStartedEventSchema>

export const ContainerStoppedEventSchema = z
  .object({
    actionId: z
      .int32()
      .meta({ description: 'The numeric ID of the action that started this container.' })
      .exactOptional(),
    exitStatus: z
      .int32()
      .meta({ description: 'The exit status of the container.' })
      .exactOptional(),
    stderr: z
      .string()
      .meta({
        description:
          'The tail end of any content written to standard error by the container. If the content emits large amounts of debugging noise or contains sensitive information, you can prevent the content from being printed by setting the `DISABLE_STANDARD_ERROR_CAPTURE` flag. Note that only a small amount of the end of the stream is captured here. The entire stream is stored in the `/google/logs` directory mounted into each action, and can be copied off the machine as described elsewhere.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when a container exits.' })

export type ContainerStoppedEvent = z.infer<typeof ContainerStoppedEventSchema>

export const DelayedEventSchema = z
  .object({
    cause: z
      .string()
      .meta({
        description:
          'A textual description of the cause of the delay. The string can change without notice because it is often generated by another service (such as Compute Engine).',
      })
      .exactOptional(),
    metrics: z
      .array(z.string())
      .meta({
        description:
          'If the delay was caused by a resource shortage, this field lists the Compute Engine metrics that are preventing this operation from running (for example, `CPUS` or `INSTANCES`). If the particular metric is not known, a single `UNKNOWN` metric will be present.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An event generated whenever a resource limitation or transient error delays execution of a pipeline that was otherwise ready to run.',
  })

export type DelayedEvent = z.infer<typeof DelayedEventSchema>

export const DiskSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'A user-supplied name for the disk. Used when mounting the disk into actions. The name must contain only upper and lowercase alphanumeric characters and hyphens and cannot start with a hyphen.',
      })
      .exactOptional(),
    sizeGb: z
      .int32()
      .meta({
        description:
          'The size, in GB, of the disk to attach. If the size is not specified, a default is chosen to ensure reasonable I/O performance. If the disk type is specified as `local-ssd`, multiple local drives are automatically combined to provide the requested size. Note, however, that each physical SSD is 375GB in size, and no more than 8 drives can be attached to a single instance.',
      })
      .exactOptional(),
    sourceImage: z
      .string()
      .meta({ description: 'An optional image to put on the disk before attaching it to the VM.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The Compute Engine disk type. If unspecified, `pd-standard` is used.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Carries information about a disk that can be attached to a VM. See https://cloud.google.com/compute/docs/disks/performance for more information about disk type, size, and performance considerations. Specify either `Volume` or `Disk`, but not both.',
  })

export type Disk = z.infer<typeof DiskSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FailedEventSchema = z
  .object({
    cause: z
      .string()
      .meta({ description: 'The human-readable description of the cause of the failure.' })
      .exactOptional(),
    code: z
      .enum([
        'OK',
        'CANCELLED',
        'UNKNOWN',
        'INVALID_ARGUMENT',
        'DEADLINE_EXCEEDED',
        'NOT_FOUND',
        'ALREADY_EXISTS',
        'PERMISSION_DENIED',
        'UNAUTHENTICATED',
        'RESOURCE_EXHAUSTED',
        'FAILED_PRECONDITION',
        'ABORTED',
        'OUT_OF_RANGE',
        'UNIMPLEMENTED',
        'INTERNAL',
        'UNAVAILABLE',
        'DATA_LOSS',
      ])
      .meta({ description: 'The Google standard error code that best describes this failure.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An event generated when the execution of a pipeline has failed. Note that other events can continue to occur after this event.',
  })

export type FailedEvent = z.infer<typeof FailedEventSchema>

export const PullStartedEventSchema = z
  .object({
    imageUri: z
      .string()
      .meta({ description: 'The URI of the image that was pulled.' })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when the worker starts pulling an image.' })

export type PullStartedEvent = z.infer<typeof PullStartedEventSchema>

export const PullStoppedEventSchema = z
  .object({
    imageUri: z
      .string()
      .meta({ description: 'The URI of the image that was pulled.' })
      .exactOptional(),
  })
  .meta({ description: 'An event generated when the worker stops pulling an image.' })

export type PullStoppedEvent = z.infer<typeof PullStoppedEventSchema>

export const UnexpectedExitStatusEventSchema = z
  .object({
    actionId: z
      .int32()
      .meta({ description: 'The numeric ID of the action that started the container.' })
      .exactOptional(),
    exitStatus: z
      .int32()
      .meta({ description: 'The exit status of the container.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An event generated when the execution of a container results in a non-zero exit status that was not otherwise ignored. Execution will continue, but only actions that are flagged as `ALWAYS_RUN` will be executed. Other actions will be skipped.',
  })

export type UnexpectedExitStatusEvent = z.infer<typeof UnexpectedExitStatusEventSchema>

export const WorkerAssignedEventSchema = z
  .object({
    instance: z.string().meta({ description: "The worker's instance name." }).exactOptional(),
    machineType: z
      .string()
      .meta({ description: 'The machine type that was assigned for the worker.' })
      .exactOptional(),
    zone: z.string().meta({ description: 'The zone the worker is running in.' }).exactOptional(),
  })
  .meta({
    description: 'An event generated after a worker VM has been assigned to run the pipeline.',
  })

export type WorkerAssignedEvent = z.infer<typeof WorkerAssignedEventSchema>

export const WorkerReleasedEventSchema = z
  .object({
    instance: z.string().meta({ description: "The worker's instance name." }).exactOptional(),
    zone: z.string().meta({ description: 'The zone the worker was running in.' }).exactOptional(),
  })
  .meta({
    description:
      'An event generated when the worker VM that was assigned to the pipeline has been released (deleted).',
  })

export type WorkerReleasedEvent = z.infer<typeof WorkerReleasedEventSchema>

export const EventSchema = z
  .object({
    containerKilled: ContainerKilledEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.ContainerKilledEvent.',
    }).exactOptional(),
    containerStarted: ContainerStartedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.ContainerStartedEvent.',
    }).exactOptional(),
    containerStopped: ContainerStoppedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.ContainerStoppedEvent.',
    }).exactOptional(),
    delayed: DelayedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.DelayedEvent.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A human-readable description of the event. Note that these strings can change at any time without notice. Any application logic must use the information in the `details` field.',
      })
      .exactOptional(),
    failed: FailedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.FailedEvent.',
    }).exactOptional(),
    pullStarted: PullStartedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.PullStartedEvent.',
    }).exactOptional(),
    pullStopped: PullStoppedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.PullStoppedEvent.',
    }).exactOptional(),
    timestamp: z
      .string()
      .meta({ description: 'The time at which the event occurred.' })
      .exactOptional(),
    unexpectedExitStatus: UnexpectedExitStatusEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.UnexpectedExitStatusEvent.',
    }).exactOptional(),
    workerAssigned: WorkerAssignedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.WorkerAssignedEvent.',
    }).exactOptional(),
    workerReleased: WorkerReleasedEventSchema.meta({
      description: 'See google.cloud.lifesciences.v2beta.WorkerReleasedEvent.',
    }).exactOptional(),
  })
  .meta({ description: 'Carries information about events that occur during pipeline execution.' })

export type Event = z.infer<typeof EventSchema>

export const ExistingDiskSchema = z
  .object({
    disk: z
      .string()
      .meta({
        description:
          'If `disk` contains slashes, the Cloud Life Sciences API assumes that it is a complete URL for the disk. If `disk` does not contain slashes, the Cloud Life Sciences API assumes that the disk is a zonal disk and a URL will be generated of the form `zones//disks/`, where `` is the zone in which the instance is allocated. The disk must be ext4 formatted. If all `Mount` references to this disk have the `read_only` flag set to true, the disk will be attached in `read-only` mode and can be shared with other instances. Otherwise, the disk will be available for writing but cannot be shared.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for an existing disk to be attached to the VM.' })

export type ExistingDisk = z.infer<typeof ExistingDiskSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const StatusSchema = z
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

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'An Metadata object. This will always be returned with the Operation.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The server-assigned name for the operation. This may be passed to the other operation methods to retrieve information about the operation's status.",
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'An Empty object.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const NetworkSchema = z
  .object({
    network: z
      .string()
      .meta({
        description:
          "The network name to attach the VM's network interface to. The value will be prefixed with `global/networks/` unless it contains a `/`, in which case it is assumed to be a fully specified network resource URL. If unspecified, the global default network is used.",
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'If the specified network is configured for custom subnet creation, the name of the subnetwork to attach the instance to must be specified here. The value is prefixed with `regions/*/subnetworks/` unless it contains a `/`, in which case it is assumed to be a fully specified subnetwork resource URL. If the `*` character appears in the value, it is replaced with the region that the virtual machine has been allocated in.',
      })
      .exactOptional(),
    usePrivateAddress: z
      .boolean()
      .meta({
        description:
          'If set to true, do not attach a public IP address to the VM. Note that without a public IP address, additional configuration is required to allow the VM to access Google services. See https://cloud.google.com/vpc/docs/configure-private-google-access for more information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'VM networking options.' })

export type Network = z.infer<typeof NetworkSchema>

export const ServiceAccountSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used.',
      })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Carries information about a Google Cloud service account.' })

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const NFSMountSchema = z
  .object({
    target: z
      .string()
      .meta({
        description: 'A target NFS mount. The target must be specified as `address:/mount".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for an `NFSMount` to be attached to the VM.' })

export type NFSMount = z.infer<typeof NFSMountSchema>

export const PersistentDiskSchema = z
  .object({
    sizeGb: z
      .int32()
      .meta({
        description:
          'The size, in GB, of the disk to attach. If the size is not specified, a default is chosen to ensure reasonable I/O performance. If the disk type is specified as `local-ssd`, multiple local drives are automatically combined to provide the requested size. Note, however, that each physical SSD is 375GB in size, and no more than 8 drives can be attached to a single instance.',
      })
      .exactOptional(),
    sourceImage: z
      .string()
      .meta({ description: 'An image to put on the disk before attaching it to the VM.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The Compute Engine disk type. If unspecified, `pd-standard` is used.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for a persistent disk to be attached to the VM. See https://cloud.google.com/compute/docs/disks/performance for more information about disk type, size, and performance considerations.',
  })

export type PersistentDisk = z.infer<typeof PersistentDiskSchema>

export const VolumeSchema = z
  .object({
    existingDisk: ExistingDiskSchema.meta({
      description: 'Configuration for a existing disk.',
    }).exactOptional(),
    nfsMount: NFSMountSchema.meta({
      description: 'Configuration for an NFS mount.',
    }).exactOptional(),
    persistentDisk: PersistentDiskSchema.meta({
      description: 'Configuration for a persistent disk.',
    }).exactOptional(),
    volume: z
      .string()
      .meta({
        description:
          'A user-supplied name for the volume. Used when mounting the volume into `Actions`. The name must contain only upper and lowercase alphanumeric characters and hyphens and cannot start with a hyphen.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Carries information about storage that can be attached to a VM. Specify either `Volume` or `Disk`, but not both.',
  })

export type Volume = z.infer<typeof VolumeSchema>

export const VirtualMachineSchema = z
  .object({
    accelerators: z
      .array(AcceleratorSchema)
      .meta({ description: 'The list of accelerators to attach to the VM.' })
      .exactOptional(),
    bootDiskSizeGb: z
      .int32()
      .meta({
        description:
          'The size of the boot disk, in GB. The boot disk must be large enough to accommodate all of the Docker images from each action in the pipeline at the same time. If not specified, a small but reasonable default value is used.',
      })
      .exactOptional(),
    bootImage: z
      .string()
      .meta({
        description:
          'The host operating system image to use. Currently, only Container-Optimized OS images can be used. The default value is `projects/cos-cloud/global/images/family/cos-stable`, which selects the latest stable release of Container-Optimized OS. This option is provided to allow testing against the beta release of the operating system to ensure that the new version does not interact negatively with production pipelines. To test a pipeline against the beta release of Container-Optimized OS, use the value `projects/cos-cloud/global/images/family/cos-beta`.',
      })
      .exactOptional(),
    cpuPlatform: z
      .string()
      .meta({
        description:
          'The CPU platform to request. An instance based on a newer platform can be allocated, but never one with fewer capabilities. The value of this parameter must be a valid Compute Engine CPU platform name (such as "Intel Skylake"). This parameter is only useful for carefully optimized work loads where the CPU platform has a significant impact. For more information about the effect of this parameter, see https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform.',
      })
      .exactOptional(),
    disks: z
      .array(DiskSchema)
      .meta({
        description:
          'The list of disks to create and attach to the VM. Specify either the `volumes[]` field or the `disks[]` field, but not both.',
      })
      .exactOptional(),
    dockerCacheImages: z
      .array(z.string())
      .meta({
        description:
          'The Compute Engine Disk Images to use as a Docker cache. The disks will be mounted into the Docker folder in a way that the images present in the cache will not need to be pulled. The digests of the cached images must match those of the tags used or the latest version will still be pulled. The root directory of the ext4 image must contain `image` and `overlay2` directories copied from the Docker directory of a VM where the desired Docker images have already been pulled. Any images pulled that are not cached will be stored on the first cache disk instead of the boot disk. Only a single image is supported.',
      })
      .exactOptional(),
    enableStackdriverMonitoring: z
      .boolean()
      .meta({ description: 'Whether Stackdriver monitoring should be enabled on the VM.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Optional set of labels to apply to the VM and any attached disk resources. These labels must adhere to the [name and value restrictions](https://cloud.google.com/compute/docs/labeling-resources) on VM labels imposed by Compute Engine. Labels keys with the prefix 'google-' are reserved for use by Google. Labels applied at creation time to the VM. Applied on a best-effort basis to attached disk resources shortly after VM creation.",
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Required. The machine type of the virtual machine to create. Must be the short name of a standard machine type (such as "n1-standard-1") or a custom machine type (such as "custom-1-4096", where "1" indicates the number of vCPUs and "4096" indicates the memory in MB). See [Creating an instance with a custom machine type](https://cloud.google.com/compute/docs/instances/creating-instance-with-custom-machine-type#create) for more specifications on creating a custom machine type.',
      })
      .exactOptional(),
    network: NetworkSchema.meta({ description: 'The VM network configuration.' }).exactOptional(),
    nvidiaDriverVersion: z
      .string()
      .meta({
        description:
          'The NVIDIA driver version to use when attaching an NVIDIA GPU accelerator. The version specified here must be compatible with the GPU libraries contained in the container being executed, and must be one of the drivers hosted in the `nvidia-drivers-us-public` bucket on Google Cloud Storage.',
      })
      .exactOptional(),
    preemptible: z
      .boolean()
      .meta({ description: 'If true, allocate a preemptible VM.' })
      .exactOptional(),
    reservation: z
      .string()
      .meta({
        description:
          "If specified, the VM will only be allocated inside the matching reservation. It will fail if the VM parameters don't match the reservation.",
      })
      .exactOptional(),
    serviceAccount: ServiceAccountSchema.meta({
      description:
        'The service account to install on the VM. This account does not need any permissions other than those required by the pipeline.',
    }).exactOptional(),
    volumes: z
      .array(VolumeSchema)
      .meta({
        description:
          'The list of disks and other storage to create or attach to the VM. Specify either the `volumes[]` field or the `disks[]` field, but not both.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Carries information about a Compute Engine VM resource.' })

export type VirtualMachine = z.infer<typeof VirtualMachineSchema>

export const ResourcesSchema = z
  .object({
    regions: z
      .array(z.string())
      .meta({
        description:
          'The list of regions allowed for VM allocation. If set, the `zones` field must not be set.',
      })
      .exactOptional(),
    virtualMachine: VirtualMachineSchema.meta({
      description: 'The virtual machine specification.',
    }).exactOptional(),
    zones: z
      .array(z.string())
      .meta({
        description:
          'The list of zones allowed for VM allocation. If set, the `regions` field must not be set.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The system resources for the pipeline run. At least one zone or region must be specified or the pipeline run will fail.',
  })

export type Resources = z.infer<typeof ResourcesSchema>

export const PipelineSchema = z
  .object({
    actions: z
      .array(ActionSchema)
      .meta({ description: 'The list of actions to execute, in the order they are specified.' })
      .exactOptional(),
    encryptedEnvironment: SecretSchema.meta({
      description:
        'The encrypted environment to pass into every action. Each action can also specify its own encrypted environment. The secret must decrypt to a JSON-encoded dictionary where key-value pairs serve as environment variable names and their values. The decoded environment variables can overwrite the values specified by the `environment` field.',
    }).exactOptional(),
    environment: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The environment to pass into every action. Each action can also specify additional environment variables but cannot delete an entry from this map (though they can overwrite it with a different value).',
      })
      .exactOptional(),
    resources: ResourcesSchema.meta({
      description: 'The resources required for execution.',
    }).exactOptional(),
    timeout: z
      .string()
      .meta({
        description:
          'The maximum amount of time to give the pipeline to complete. This includes the time spent waiting for a worker to be allocated. If the pipeline fails to complete before the timeout, it will be cancelled and the error code will be set to DEADLINE_EXCEEDED. If unspecified, it will default to 7 days.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies a series of actions to execute, expressed as Docker containers.',
  })

export type Pipeline = z.infer<typeof PipelineSchema>

export const MetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The time at which the operation was created by the API.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'The time at which execution was completed and resources were cleaned up.',
      })
      .exactOptional(),
    events: z
      .array(EventSchema)
      .meta({
        description:
          'The list of events that have happened so far during the execution of this operation.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'The user-defined labels associated with this operation.' })
      .exactOptional(),
    pipeline: PipelineSchema.meta({
      description: 'The pipeline this operation represents.',
    }).exactOptional(),
    pubSubTopic: z
      .string()
      .meta({
        description:
          'The name of the Cloud Pub/Sub topic where notifications of operation status changes are sent.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'The first time at which resources were allocated to execute the pipeline.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Carries information about the pipeline execution that is returned in the long running operation's metadata field.",
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const RunPipelineRequestSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
      })
      .exactOptional(),
    pipeline: PipelineSchema.meta({
      description: 'Required. The description of the pipeline to run.',
    }).exactOptional(),
    pubSubTopic: z
      .string()
      .meta({
        description:
          'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Life Sciences Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The arguments to the `RunPipeline` method. The requesting user must have the `iam.serviceAccounts.actAs` permission for the Cloud Life Sciences service account or the request will fail.',
  })

export type RunPipelineRequest = z.infer<typeof RunPipelineRequestSchema>

export const RunPipelineResponseSchema = z
  .object({})
  .meta({
    description:
      "The response to the RunPipeline method, returned in the operation's result field on success.",
  })

export type RunPipelineResponse = z.infer<typeof RunPipelineResponseSchema>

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

export const getV2betaNameHandler = defineHandler({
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
  response: OperationSchema,
})

export const getV2betaNameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
})

export const getV2betaNameOperationsHandler = defineHandler({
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
  response: ListOperationsResponseSchema,
})

export const postV2betaNameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV2betaParentPipelinesRunHandler = defineHandler({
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
  }),
  json: RunPipelineRequestSchema,
  response: OperationSchema,
})
