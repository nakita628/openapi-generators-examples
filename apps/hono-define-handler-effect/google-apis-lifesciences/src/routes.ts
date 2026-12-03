import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceleratorSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'How many accelerators of this type to attach.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The accelerator type string (for example, "nvidia-tesla-k80"). Only NVIDIA GPU accelerators are currently supported. If an NVIDIA GPU is attached, the required runtime libraries will be made available to all containers under `/usr/local/nvidia`. The driver version to install must be specified using the NVIDIA driver version parameter on the virtual machine specification. Note that attaching a GPU increases the worker VM startup time by a few minutes.',
    }),
  ),
}).annotate({
  description: 'Carries information about an accelerator that can be attached to a VM.',
})

export type Accelerator = Schema.Schema.Type<typeof AcceleratorSchema>

export const SecretSchema = Schema.Struct({
  cipherText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the cipherText response from the `encrypt` method. This field is intentionally unaudited.',
    }),
  ),
  keyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud KMS key that will be used to decrypt the secret value. The VM service account must have the required permissions and authentication scopes to invoke the `decrypt` method on the specified key.',
    }),
  ),
}).annotate({
  description:
    'Holds encrypted information that is only decrypted and stored in RAM by the worker VM when running the pipeline.',
})

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const MountSchema = Schema.Struct({
  disk: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the disk to mount, as specified in the resources section.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to mount the disk inside the container.' }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the disk is mounted read-only inside the container.',
    }),
  ),
}).annotate({
  description: 'Carries information about a particular disk mount inside a container.',
})

export type Mount = Schema.Schema.Type<typeof MountSchema>

export const ActionSchema = Schema.Struct({
  alwaysRun: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'By default, after an action fails, no further actions are run. This flag indicates that this action must be run even if the pipeline has already failed. This is useful for actions that copy output files off of the VM or for debugging. Note that no actions will be run if image prefetching fails.',
    }),
  ),
  blockExternalNetwork: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Prevents the container from accessing the external network.',
    }),
  ),
  commands: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If specified, overrides the `CMD` specified in the container. If the container also has an `ENTRYPOINT` the values are used as entrypoint arguments. Otherwise, they are used as a command and arguments to run inside the container.',
    }),
  ),
  containerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional name for the container. The container hostname will be set to this name, making it useful for inter-container communication. The name must contain only upper and lowercase alphanumeric characters and hyphens and cannot start with a hyphen.',
    }),
  ),
  credentials: Schema.optionalKey(
    SecretSchema.annotate({
      description:
        'If the specified image is hosted on a private registry other than Google Container Registry, the credentials required to pull the image must be specified here as an encrypted secret. The secret must decrypt to a JSON-encoded dictionary containing both `username` and `password` keys.',
    }),
  ),
  disableImagePrefetch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'All container images are typically downloaded before any actions are executed. This helps prevent typos in URIs or issues like lack of disk space from wasting large amounts of compute resources. If set, this flag prevents the worker from downloading the image until just before the action is executed.',
    }),
  ),
  disableStandardErrorCapture: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A small portion of the container's standard error stream is typically captured and returned inside the `ContainerStoppedEvent`. Setting this flag disables this functionality.",
    }),
  ),
  enableFuse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable access to the FUSE device for this action. Filesystems can then be mounted into disks shared with other actions. The other actions do not need the `enable_fuse` flag to access the mounted filesystem. This has the effect of causing the container to be executed with `CAP_SYS_ADMIN` and exposes `/dev/fuse` to the container, so use it only for containers you trust.',
    }),
  ),
  encryptedEnvironment: Schema.optionalKey(
    SecretSchema.annotate({
      description:
        'The encrypted environment to pass into the container. This environment is merged with values specified in the google.cloud.lifesciences.v2beta.Pipeline message, overwriting any duplicate values. The secret must decrypt to a JSON-encoded dictionary where key-value pairs serve as environment variable names and their values. The decoded environment variables can overwrite the values specified by the `environment` field.',
    }),
  ),
  entrypoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If specified, overrides the `ENTRYPOINT` specified in the container.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The environment to pass into the container. This environment is merged with values specified in the google.cloud.lifesciences.v2beta.Pipeline message, overwriting any duplicate values. In addition to the values passed here, a few other values are automatically injected into the environment. These cannot be hidden or overwritten. `GOOGLE_PIPELINE_FAILED` will be set to "1" if the pipeline failed because an action has exited with a non-zero status (and did not have the `IGNORE_EXIT_STATUS` flag set). This can be used to determine if additional debug or logging actions should execute. `GOOGLE_LAST_EXIT_STATUS` will be set to the exit status of the last non-background action that executed. This can be used by workflow engine authors to determine whether an individual action has succeeded or failed.',
    }),
  ),
  ignoreExitStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Normally, a non-zero exit status causes the pipeline to fail. This flag allows execution of other actions to continue instead.',
    }),
  ),
  imageUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The URI to pull the container image from. Note that all images referenced by actions in the pipeline are pulled before the first action runs. If multiple actions reference the same image, it is only pulled once, ensuring that the same image is used for all actions in a single pipeline. The image URI can be either a complete host and image specification (e.g., quay.io/biocontainers/samtools), a library and image name (e.g., google/cloud-sdk) or a bare image name ('bash') to pull from the default library. No schema is required in any of these cases. If the specified image is not public, the service account specified for the Virtual Machine must have access to pull the images from GCR, or appropriate credentials must be specified in the google.cloud.lifesciences.v2beta.Action.credentials field.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Labels to associate with the action. This field is provided to assist workflow engine authors in identifying actions (for example, to indicate what sort of action they perform, such as localization or debugging). They are returned in the operation metadata, but are otherwise ignored.',
    }),
  ),
  mounts: Schema.optionalKey(
    Schema.Array(MountSchema).annotate({
      description:
        "A list of mounts to make available to the action. In addition to the values specified here, every action has a special virtual disk mounted under `/google` that contains log files and other operational components. - /google/logs All logs written during the pipeline execution. - /google/logs/output The combined standard output and standard error of all actions run as part of the pipeline execution. - /google/logs/action/*/stdout The complete contents of each individual action's standard output. - /google/logs/action/*/stderr The complete contents of each individual action's standard error output. ",
    }),
  ),
  pidNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional identifier for a PID namespace to run the action inside. Multiple actions should use the same string to share a namespace. If unspecified, a separate isolated namespace is used.',
    }),
  ),
  portMappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'A map of containers to host port mappings for this container. If the container already specifies exposed ports, use the `PUBLISH_EXPOSED_PORTS` flag instead. The host port number must be less than 65536. If it is zero, an unused random port is assigned. To determine the resulting port number, consult the `ContainerStartedEvent` in the operation metadata.',
    }),
  ),
  publishExposedPorts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Exposes all ports specified by `EXPOSE` statements in the container. To discover the host side port numbers, consult the `ACTION_STARTED` event in the operation metadata.',
    }),
  ),
  runInBackground: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This flag allows an action to continue running in the background while executing subsequent actions. This is useful to provide services to other actions (or to provide debugging support tools like SSH servers).',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum amount of time to give the action to complete. If the action fails to complete before the timeout, it will be terminated and the exit status will be non-zero. The pipeline will continue or terminate based on the rules defined by the `ALWAYS_RUN` and `IGNORE_EXIT_STATUS` flags.',
    }),
  ),
}).annotate({ description: 'Specifies a single action that runs a Docker container.' })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const CancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const ContainerKilledEventSchema = Schema.Struct({
  actionId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The numeric ID of the action that started the container.',
    }),
  ),
}).annotate({
  description:
    'An event generated when a container is forcibly terminated by the worker. Currently, this only occurs when the container outlives the timeout specified by the user.',
})

export type ContainerKilledEvent = Schema.Schema.Type<typeof ContainerKilledEventSchema>

export const ContainerStartedEventSchema = Schema.Struct({
  actionId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The numeric ID of the action that started this container.',
    }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The public IP address that can be used to connect to the container. This field is only populated when at least one port mapping is present. If the instance was created with a private address, this field will be empty even if port mappings exist.',
    }),
  ),
  portMappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The container-to-host port mappings installed for this container. This set will contain any ports exposed using the `PUBLISH_EXPOSED_PORTS` flag as well as any specified in the `Action` definition.',
    }),
  ),
}).annotate({ description: 'An event generated when a container starts.' })

export type ContainerStartedEvent = Schema.Schema.Type<typeof ContainerStartedEventSchema>

export const ContainerStoppedEventSchema = Schema.Struct({
  actionId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The numeric ID of the action that started this container.',
    }),
  ),
  exitStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The exit status of the container.',
    }),
  ),
  stderr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tail end of any content written to standard error by the container. If the content emits large amounts of debugging noise or contains sensitive information, you can prevent the content from being printed by setting the `DISABLE_STANDARD_ERROR_CAPTURE` flag. Note that only a small amount of the end of the stream is captured here. The entire stream is stored in the `/google/logs` directory mounted into each action, and can be copied off the machine as described elsewhere.',
    }),
  ),
}).annotate({ description: 'An event generated when a container exits.' })

export type ContainerStoppedEvent = Schema.Schema.Type<typeof ContainerStoppedEventSchema>

export const DelayedEventSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A textual description of the cause of the delay. The string can change without notice because it is often generated by another service (such as Compute Engine).',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If the delay was caused by a resource shortage, this field lists the Compute Engine metrics that are preventing this operation from running (for example, `CPUS` or `INSTANCES`). If the particular metric is not known, a single `UNKNOWN` metric will be present.',
    }),
  ),
}).annotate({
  description:
    'An event generated whenever a resource limitation or transient error delays execution of a pipeline that was otherwise ready to run.',
})

export type DelayedEvent = Schema.Schema.Type<typeof DelayedEventSchema>

export const DiskSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-supplied name for the disk. Used when mounting the disk into actions. The name must contain only upper and lowercase alphanumeric characters and hyphens and cannot start with a hyphen.',
    }),
  ),
  sizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The size, in GB, of the disk to attach. If the size is not specified, a default is chosen to ensure reasonable I/O performance. If the disk type is specified as `local-ssd`, multiple local drives are automatically combined to provide the requested size. Note, however, that each physical SSD is 375GB in size, and no more than 8 drives can be attached to a single instance.',
    }),
  ),
  sourceImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional image to put on the disk before attaching it to the VM.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Compute Engine disk type. If unspecified, `pd-standard` is used.',
    }),
  ),
}).annotate({
  description:
    'Carries information about a disk that can be attached to a VM. See https://cloud.google.com/compute/docs/disks/performance for more information about disk type, size, and performance considerations. Specify either `Volume` or `Disk`, but not both.',
})

export type Disk = Schema.Schema.Type<typeof DiskSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FailedEventSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human-readable description of the cause of the failure.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The Google standard error code that best describes this failure.',
    }),
  ),
}).annotate({
  description:
    'An event generated when the execution of a pipeline has failed. Note that other events can continue to occur after this event.',
})

export type FailedEvent = Schema.Schema.Type<typeof FailedEventSchema>

export const PullStartedEventSchema = Schema.Struct({
  imageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the image that was pulled.' }),
  ),
}).annotate({ description: 'An event generated when the worker starts pulling an image.' })

export type PullStartedEvent = Schema.Schema.Type<typeof PullStartedEventSchema>

export const PullStoppedEventSchema = Schema.Struct({
  imageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of the image that was pulled.' }),
  ),
}).annotate({ description: 'An event generated when the worker stops pulling an image.' })

export type PullStoppedEvent = Schema.Schema.Type<typeof PullStoppedEventSchema>

export const UnexpectedExitStatusEventSchema = Schema.Struct({
  actionId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The numeric ID of the action that started the container.',
    }),
  ),
  exitStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The exit status of the container.',
    }),
  ),
}).annotate({
  description:
    'An event generated when the execution of a container results in a non-zero exit status that was not otherwise ignored. Execution will continue, but only actions that are flagged as `ALWAYS_RUN` will be executed. Other actions will be skipped.',
})

export type UnexpectedExitStatusEvent = Schema.Schema.Type<typeof UnexpectedExitStatusEventSchema>

export const WorkerAssignedEventSchema = Schema.Struct({
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: "The worker's instance name." }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The machine type that was assigned for the worker.' }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone the worker is running in.' }),
  ),
}).annotate({
  description: 'An event generated after a worker VM has been assigned to run the pipeline.',
})

export type WorkerAssignedEvent = Schema.Schema.Type<typeof WorkerAssignedEventSchema>

export const WorkerReleasedEventSchema = Schema.Struct({
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: "The worker's instance name." }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone the worker was running in.' }),
  ),
}).annotate({
  description:
    'An event generated when the worker VM that was assigned to the pipeline has been released (deleted).',
})

export type WorkerReleasedEvent = Schema.Schema.Type<typeof WorkerReleasedEventSchema>

export const EventSchema = Schema.Struct({
  containerKilled: Schema.optionalKey(
    ContainerKilledEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.ContainerKilledEvent.',
    }),
  ),
  containerStarted: Schema.optionalKey(
    ContainerStartedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.ContainerStartedEvent.',
    }),
  ),
  containerStopped: Schema.optionalKey(
    ContainerStoppedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.ContainerStoppedEvent.',
    }),
  ),
  delayed: Schema.optionalKey(
    DelayedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.DelayedEvent.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable description of the event. Note that these strings can change at any time without notice. Any application logic must use the information in the `details` field.',
    }),
  ),
  failed: Schema.optionalKey(
    FailedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.FailedEvent.',
    }),
  ),
  pullStarted: Schema.optionalKey(
    PullStartedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.PullStartedEvent.',
    }),
  ),
  pullStopped: Schema.optionalKey(
    PullStoppedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.PullStoppedEvent.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the event occurred.' }),
  ),
  unexpectedExitStatus: Schema.optionalKey(
    UnexpectedExitStatusEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.UnexpectedExitStatusEvent.',
    }),
  ),
  workerAssigned: Schema.optionalKey(
    WorkerAssignedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.WorkerAssignedEvent.',
    }),
  ),
  workerReleased: Schema.optionalKey(
    WorkerReleasedEventSchema.annotate({
      description: 'See google.cloud.lifesciences.v2beta.WorkerReleasedEvent.',
    }),
  ),
}).annotate({
  description: 'Carries information about events that occur during pipeline execution.',
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ExistingDiskSchema = Schema.Struct({
  disk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `disk` contains slashes, the Cloud Life Sciences API assumes that it is a complete URL for the disk. If `disk` does not contain slashes, the Cloud Life Sciences API assumes that the disk is a zonal disk and a URL will be generated of the form `zones//disks/`, where `` is the zone in which the instance is allocated. The disk must be ext4 formatted. If all `Mount` references to this disk have the `read_only` flag set to true, the disk will be attached in `read-only` mode and can be shared with other instances. Otherwise, the disk will be available for writing but cannot be shared.',
    }),
  ),
}).annotate({ description: 'Configuration for an existing disk to be attached to the VM.' })

export type ExistingDisk = Schema.Schema.Type<typeof ExistingDiskSchema>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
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
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const StatusSchema = Schema.Struct({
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

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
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
      description: 'An Metadata object. This will always be returned with the Operation.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The server-assigned name for the operation. This may be passed to the other operation methods to retrieve information about the operation's status.",
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'An Empty object.' }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const NetworkSchema = Schema.Struct({
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The network name to attach the VM's network interface to. The value will be prefixed with `global/networks/` unless it contains a `/`, in which case it is assumed to be a fully specified network resource URL. If unspecified, the global default network is used.",
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the specified network is configured for custom subnet creation, the name of the subnetwork to attach the instance to must be specified here. The value is prefixed with `regions/*/subnetworks/` unless it contains a `/`, in which case it is assumed to be a fully specified subnetwork resource URL. If the `*` character appears in the value, it is replaced with the region that the virtual machine has been allocated in.',
    }),
  ),
  usePrivateAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, do not attach a public IP address to the VM. Note that without a public IP address, additional configuration is required to allow the VM to access Google services. See https://cloud.google.com/vpc/docs/configure-private-google-access for more information.',
    }),
  ),
}).annotate({ description: 'VM networking options.' })

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const ServiceAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the service account. If not specified, the default Compute Engine service account for the project will be used.',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of scopes to be enabled for this service account on the VM, in addition to the cloud-platform API scope that will be added by default.',
    }),
  ),
}).annotate({ description: 'Carries information about a Google Cloud service account.' })

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const NFSMountSchema = Schema.Struct({
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A target NFS mount. The target must be specified as `address:/mount".',
    }),
  ),
}).annotate({ description: 'Configuration for an `NFSMount` to be attached to the VM.' })

export type NFSMount = Schema.Schema.Type<typeof NFSMountSchema>

export const PersistentDiskSchema = Schema.Struct({
  sizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The size, in GB, of the disk to attach. If the size is not specified, a default is chosen to ensure reasonable I/O performance. If the disk type is specified as `local-ssd`, multiple local drives are automatically combined to provide the requested size. Note, however, that each physical SSD is 375GB in size, and no more than 8 drives can be attached to a single instance.',
    }),
  ),
  sourceImage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An image to put on the disk before attaching it to the VM.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Compute Engine disk type. If unspecified, `pd-standard` is used.',
    }),
  ),
}).annotate({
  description:
    'Configuration for a persistent disk to be attached to the VM. See https://cloud.google.com/compute/docs/disks/performance for more information about disk type, size, and performance considerations.',
})

export type PersistentDisk = Schema.Schema.Type<typeof PersistentDiskSchema>

export const VolumeSchema = Schema.Struct({
  existingDisk: Schema.optionalKey(
    ExistingDiskSchema.annotate({ description: 'Configuration for a existing disk.' }),
  ),
  nfsMount: Schema.optionalKey(
    NFSMountSchema.annotate({ description: 'Configuration for an NFS mount.' }),
  ),
  persistentDisk: Schema.optionalKey(
    PersistentDiskSchema.annotate({ description: 'Configuration for a persistent disk.' }),
  ),
  volume: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-supplied name for the volume. Used when mounting the volume into `Actions`. The name must contain only upper and lowercase alphanumeric characters and hyphens and cannot start with a hyphen.',
    }),
  ),
}).annotate({
  description:
    'Carries information about storage that can be attached to a VM. Specify either `Volume` or `Disk`, but not both.',
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const VirtualMachineSchema = Schema.Struct({
  accelerators: Schema.optionalKey(
    Schema.Array(AcceleratorSchema).annotate({
      description: 'The list of accelerators to attach to the VM.',
    }),
  ),
  bootDiskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The size of the boot disk, in GB. The boot disk must be large enough to accommodate all of the Docker images from each action in the pipeline at the same time. If not specified, a small but reasonable default value is used.',
    }),
  ),
  bootImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The host operating system image to use. Currently, only Container-Optimized OS images can be used. The default value is `projects/cos-cloud/global/images/family/cos-stable`, which selects the latest stable release of Container-Optimized OS. This option is provided to allow testing against the beta release of the operating system to ensure that the new version does not interact negatively with production pipelines. To test a pipeline against the beta release of Container-Optimized OS, use the value `projects/cos-cloud/global/images/family/cos-beta`.',
    }),
  ),
  cpuPlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The CPU platform to request. An instance based on a newer platform can be allocated, but never one with fewer capabilities. The value of this parameter must be a valid Compute Engine CPU platform name (such as "Intel Skylake"). This parameter is only useful for carefully optimized work loads where the CPU platform has a significant impact. For more information about the effect of this parameter, see https://cloud.google.com/compute/docs/instances/specify-min-cpu-platform.',
    }),
  ),
  disks: Schema.optionalKey(
    Schema.Array(DiskSchema).annotate({
      description:
        'The list of disks to create and attach to the VM. Specify either the `volumes[]` field or the `disks[]` field, but not both.',
    }),
  ),
  dockerCacheImages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The Compute Engine Disk Images to use as a Docker cache. The disks will be mounted into the Docker folder in a way that the images present in the cache will not need to be pulled. The digests of the cached images must match those of the tags used or the latest version will still be pulled. The root directory of the ext4 image must contain `image` and `overlay2` directories copied from the Docker directory of a VM where the desired Docker images have already been pulled. Any images pulled that are not cached will be stored on the first cache disk instead of the boot disk. Only a single image is supported.',
    }),
  ),
  enableStackdriverMonitoring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Stackdriver monitoring should be enabled on the VM.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Optional set of labels to apply to the VM and any attached disk resources. These labels must adhere to the [name and value restrictions](https://cloud.google.com/compute/docs/labeling-resources) on VM labels imposed by Compute Engine. Labels keys with the prefix 'google-' are reserved for use by Google. Labels applied at creation time to the VM. Applied on a best-effort basis to attached disk resources shortly after VM creation.",
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The machine type of the virtual machine to create. Must be the short name of a standard machine type (such as "n1-standard-1") or a custom machine type (such as "custom-1-4096", where "1" indicates the number of vCPUs and "4096" indicates the memory in MB). See [Creating an instance with a custom machine type](https://cloud.google.com/compute/docs/instances/creating-instance-with-custom-machine-type#create) for more specifications on creating a custom machine type.',
    }),
  ),
  network: Schema.optionalKey(
    NetworkSchema.annotate({ description: 'The VM network configuration.' }),
  ),
  nvidiaDriverVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The NVIDIA driver version to use when attaching an NVIDIA GPU accelerator. The version specified here must be compatible with the GPU libraries contained in the container being executed, and must be one of the drivers hosted in the `nvidia-drivers-us-public` bucket on Google Cloud Storage.',
    }),
  ),
  preemptible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, allocate a preemptible VM.' }),
  ),
  reservation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If specified, the VM will only be allocated inside the matching reservation. It will fail if the VM parameters don't match the reservation.",
    }),
  ),
  serviceAccount: Schema.optionalKey(
    ServiceAccountSchema.annotate({
      description:
        'The service account to install on the VM. This account does not need any permissions other than those required by the pipeline.',
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({
      description:
        'The list of disks and other storage to create or attach to the VM. Specify either the `volumes[]` field or the `disks[]` field, but not both.',
    }),
  ),
}).annotate({ description: 'Carries information about a Compute Engine VM resource.' })

export type VirtualMachine = Schema.Schema.Type<typeof VirtualMachineSchema>

export const ResourcesSchema = Schema.Struct({
  regions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of regions allowed for VM allocation. If set, the `zones` field must not be set.',
    }),
  ),
  virtualMachine: Schema.optionalKey(
    VirtualMachineSchema.annotate({ description: 'The virtual machine specification.' }),
  ),
  zones: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of zones allowed for VM allocation. If set, the `regions` field must not be set.',
    }),
  ),
}).annotate({
  description:
    'The system resources for the pipeline run. At least one zone or region must be specified or the pipeline run will fail.',
})

export type Resources = Schema.Schema.Type<typeof ResourcesSchema>

export const PipelineSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(ActionSchema).annotate({
      description: 'The list of actions to execute, in the order they are specified.',
    }),
  ),
  encryptedEnvironment: Schema.optionalKey(
    SecretSchema.annotate({
      description:
        'The encrypted environment to pass into every action. Each action can also specify its own encrypted environment. The secret must decrypt to a JSON-encoded dictionary where key-value pairs serve as environment variable names and their values. The decoded environment variables can overwrite the values specified by the `environment` field.',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The environment to pass into every action. Each action can also specify additional environment variables but cannot delete an entry from this map (though they can overwrite it with a different value).',
    }),
  ),
  resources: Schema.optionalKey(
    ResourcesSchema.annotate({ description: 'The resources required for execution.' }),
  ),
  timeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum amount of time to give the pipeline to complete. This includes the time spent waiting for a worker to be allocated. If the pipeline fails to complete before the timeout, it will be cancelled and the error code will be set to DEADLINE_EXCEEDED. If unspecified, it will default to 7 days.',
    }),
  ),
}).annotate({
  description: 'Specifies a series of actions to execute, expressed as Docker containers.',
})

export type Pipeline = Schema.Schema.Type<typeof PipelineSchema>

export const MetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the operation was created by the API.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which execution was completed and resources were cleaned up.',
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({
      description:
        'The list of events that have happened so far during the execution of this operation.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The user-defined labels associated with this operation.',
    }),
  ),
  pipeline: Schema.optionalKey(
    PipelineSchema.annotate({ description: 'The pipeline this operation represents.' }),
  ),
  pubSubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud Pub/Sub topic where notifications of operation status changes are sent.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first time at which resources were allocated to execute the pipeline.',
    }),
  ),
}).annotate({
  description:
    "Carries information about the pipeline execution that is returned in the long running operation's metadata field.",
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const RunPipelineRequestSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-defined labels to associate with the returned operation. These labels are not propagated to any Google Cloud Platform resources used by the operation, and can be modified at any time. To associate labels with resources created while executing the operation, see the appropriate resource message (for example, `VirtualMachine`).',
    }),
  ),
  pipeline: Schema.optionalKey(
    PipelineSchema.annotate({ description: 'Required. The description of the pipeline to run.' }),
  ),
  pubSubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of an existing Pub/Sub topic. The server will publish messages to this topic whenever the status of the operation changes. The Life Sciences Service Agent account must have publisher permissions to the specified topic or notifications will not be sent.',
    }),
  ),
}).annotate({
  description:
    'The arguments to the `RunPipeline` method. The requesting user must have the `iam.serviceAccounts.actAs` permission for the Cloud Life Sciences service account or the request will fail.',
})

export type RunPipelineRequest = Schema.Schema.Type<typeof RunPipelineRequestSchema>

export const RunPipelineResponseSchema = Schema.Struct({}).annotate({
  description:
    "The response to the RunPipeline method, returned in the operation's result field on success.",
})

export type RunPipelineResponse = Schema.Schema.Type<typeof RunPipelineResponseSchema>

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

export const getV2betaNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2betaNameLocationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV2betaNameOperationsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV2betaNameCancelHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2betaParentPipelinesRunHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(RunPipelineRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
