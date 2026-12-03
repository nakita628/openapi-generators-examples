import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AssociateServiceRoleToAccountResponseSchema = z.object({
  associatedAt: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
})

export type AssociateServiceRoleToAccountResponse = z.infer<
  typeof AssociateServiceRoleToAccountResponseSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const IoTThingNameSchema = z.string().min(1).max(128)

export type IoTThingName = z.infer<typeof IoTThingNameSchema>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const AssociateClientDeviceWithCoreDeviceErrorEntrySchema = z
  .object({
    thingName: z
      .intersection(
        IoTThingNameSchema,
        z.any().meta({ description: 'The name of the IoT thing whose associate request failed.' }),
      )
      .exactOptional(),
    code: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The error code for the request.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'A message that provides additional information about the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an error that occurs from a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  })

export type AssociateClientDeviceWithCoreDeviceErrorEntry = z.infer<
  typeof AssociateClientDeviceWithCoreDeviceErrorEntrySchema
>

export const AssociateClientDeviceWithCoreDeviceErrorListSchema = z
  .array(AssociateClientDeviceWithCoreDeviceErrorEntrySchema)
  .max(100)

export type AssociateClientDeviceWithCoreDeviceErrorList = z.infer<
  typeof AssociateClientDeviceWithCoreDeviceErrorListSchema
>

export const BatchAssociateClientDeviceWithCoreDeviceResponseSchema = z.object({
  errorEntries: z
    .intersection(
      AssociateClientDeviceWithCoreDeviceErrorListSchema,
      z
        .any()
        .meta({
          description:
            'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to associate.',
        }),
    )
    .exactOptional(),
})

export type BatchAssociateClientDeviceWithCoreDeviceResponse = z.infer<
  typeof BatchAssociateClientDeviceWithCoreDeviceResponseSchema
>

export const AssociateClientDeviceWithCoreDeviceEntrySchema = z
  .object({
    thingName: z.intersection(
      IoTThingNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the IoT thing that represents the client device to associate.',
        }),
    ),
  })
  .meta({
    description:
      'Contains a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  })

export type AssociateClientDeviceWithCoreDeviceEntry = z.infer<
  typeof AssociateClientDeviceWithCoreDeviceEntrySchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const DisassociateClientDeviceFromCoreDeviceErrorEntrySchema = z
  .object({
    thingName: z
      .intersection(
        IoTThingNameSchema,
        z
          .any()
          .meta({ description: 'The name of the IoT thing whose disassociate request failed.' }),
      )
      .exactOptional(),
    code: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The error code for the request.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({ description: 'A message that provides additional information about the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an error that occurs from a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  })

export type DisassociateClientDeviceFromCoreDeviceErrorEntry = z.infer<
  typeof DisassociateClientDeviceFromCoreDeviceErrorEntrySchema
>

export const DisassociateClientDeviceFromCoreDeviceErrorListSchema = z
  .array(DisassociateClientDeviceFromCoreDeviceErrorEntrySchema)
  .max(100)

export type DisassociateClientDeviceFromCoreDeviceErrorList = z.infer<
  typeof DisassociateClientDeviceFromCoreDeviceErrorListSchema
>

export const BatchDisassociateClientDeviceFromCoreDeviceResponseSchema = z.object({
  errorEntries: z
    .intersection(
      DisassociateClientDeviceFromCoreDeviceErrorListSchema,
      z
        .any()
        .meta({
          description:
            'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to disassociate.',
        }),
    )
    .exactOptional(),
})

export type BatchDisassociateClientDeviceFromCoreDeviceResponse = z.infer<
  typeof BatchDisassociateClientDeviceFromCoreDeviceResponseSchema
>

export const DisassociateClientDeviceFromCoreDeviceEntrySchema = z
  .object({
    thingName: z.intersection(
      IoTThingNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IoT thing that represents the client device to disassociate.',
        }),
    ),
  })
  .meta({
    description:
      'Contains a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  })

export type DisassociateClientDeviceFromCoreDeviceEntry = z.infer<
  typeof DisassociateClientDeviceFromCoreDeviceEntrySchema
>

export const CancelDeploymentResponseSchema = z.object({
  message: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'A message that communicates if the cancel was successful.' }),
    )
    .exactOptional(),
})

export type CancelDeploymentResponse = z.infer<typeof CancelDeploymentResponseSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ComponentVersionARNSchema = z
  .string()
  .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/)

export type ComponentVersionARN = z.infer<typeof ComponentVersionARNSchema>

export const ComponentNameStringSchema = z.string().min(1).max(128)

export type ComponentNameString = z.infer<typeof ComponentNameStringSchema>

export const ComponentVersionStringSchema = z.string().min(1).max(64)

export type ComponentVersionString = z.infer<typeof ComponentVersionStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CloudComponentStateSchema = z.enum([
  'REQUESTED',
  'INITIATED',
  'DEPLOYABLE',
  'FAILED',
  'DEPRECATED',
])

export type CloudComponentState = z.infer<typeof CloudComponentStateSchema>

export const StringMapSchema = z.record(z.string(), NonEmptyStringSchema)

export type StringMap = z.infer<typeof StringMapSchema>

export const VendorGuidanceSchema = z.enum(['ACTIVE', 'DISCONTINUED', 'DELETED'])

export type VendorGuidance = z.infer<typeof VendorGuidanceSchema>

export const CloudComponentStatusSchema = z
  .object({
    componentState: z
      .intersection(
        CloudComponentStateSchema,
        z.any().meta({ description: 'The state of the component version.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'A message that communicates details, such as errors, about the status of the component version.',
          }),
      )
      .exactOptional(),
    errors: z
      .intersection(
        StringMapSchema,
        z
          .any()
          .meta({
            description:
              "A dictionary of errors that communicate why the component version is in an error state. For example, if IoT Greengrass can't access an artifact for the component version, then <code>errors</code> contains the artifact's URI as a key, and the error message as the value for that key.",
          }),
      )
      .exactOptional(),
    vendorGuidance: z
      .intersection(
        VendorGuidanceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    vendorGuidanceMessage: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the status of a component version in the IoT Greengrass service.',
  })

export type CloudComponentStatus = z.infer<typeof CloudComponentStatusSchema>

export const CreateComponentVersionResponseSchema = z.object({
  arn: z
    .intersection(
      ComponentVersionARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
    )
    .exactOptional(),
  componentName: z.intersection(
    ComponentNameStringSchema,
    z.any().meta({ description: 'The name of the component.' }),
  ),
  componentVersion: z.intersection(
    ComponentVersionStringSchema,
    z.any().meta({ description: 'The version of the component.' }),
  ),
  creationTimestamp: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description: 'The time at which the component was created, expressed in ISO 8601 format.',
      }),
  ),
  status: z.intersection(
    CloudComponentStatusSchema,
    z
      .any()
      .meta({
        description:
          'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
      }),
  ),
})

export type CreateComponentVersionResponse = z.infer<typeof CreateComponentVersionResponseSchema>

export const PlatformAttributesMapSchema = z.record(z.string(), NonEmptyStringSchema)

export type PlatformAttributesMap = z.infer<typeof PlatformAttributesMapSchema>

export const ComponentPlatformSchema = z
  .object({
    name: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
          }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        PlatformAttributesMapSchema,
        z
          .any()
          .meta({
            description:
              'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a platform that a component supports.' })

export type ComponentPlatform = z.infer<typeof ComponentPlatformSchema>

export const ComponentPlatformListSchema = z.array(ComponentPlatformSchema)

export type ComponentPlatformList = z.infer<typeof ComponentPlatformListSchema>

export const ComponentDependencyTypeSchema = z.enum(['HARD', 'SOFT'])

export type ComponentDependencyType = z.infer<typeof ComponentDependencyTypeSchema>

export const ComponentDependencyRequirementSchema = z
  .object({
    versionRequirement: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The component version requirement for the component dependency.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
          }),
      )
      .exactOptional(),
    dependencyType: z
      .intersection(
        ComponentDependencyTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of this dependency. Choose from the following options:</p> <ul> <li> <p> <code>SOFT</code> – The component doesn't restart if the dependency changes state.</p> </li> <li> <p> <code>HARD</code> – The component restarts if the dependency changes state.</p> </li> </ul> <p>Default: <code>HARD</code> </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a component dependency for a Lambda function component.',
  })

export type ComponentDependencyRequirement = z.infer<typeof ComponentDependencyRequirementSchema>

export const ComponentDependencyMapSchema = z.record(
  z.string(),
  ComponentDependencyRequirementSchema,
)

export type ComponentDependencyMap = z.infer<typeof ComponentDependencyMapSchema>

export const TopicStringSchema = z.string()

export type TopicString = z.infer<typeof TopicStringSchema>

export const LambdaEventSourceTypeSchema = z.enum(['PUB_SUB', 'IOT_CORE'])

export type LambdaEventSourceType = z.infer<typeof LambdaEventSourceTypeSchema>

export const LambdaEventSourceSchema = z
  .object({
    topic: z.intersection(
      TopicStringSchema,
      z.any().meta({ description: 'The topic to which to subscribe to receive event messages.' }),
    ),
    type: z.intersection(
      LambdaEventSourceTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The type of event source. Choose from the following options:</p> <ul> <li> <p> <code>PUB_SUB</code> – Subscribe to local publish/subscribe messages. This event source type doesn't support MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> <li> <p> <code>IOT_CORE</code> – Subscribe to Amazon Web Services IoT Core MQTT messages. This event source type supports MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'Contains information about an event source for an Lambda function. The event source defines the topics on which this Lambda function subscribes to receive messages that run the function.',
  })

export type LambdaEventSource = z.infer<typeof LambdaEventSourceSchema>

export const LambdaEventSourceListSchema = z.array(LambdaEventSourceSchema)

export type LambdaEventSourceList = z.infer<typeof LambdaEventSourceListSchema>

export const OptionalIntegerSchema = z.int()

export type OptionalInteger = z.infer<typeof OptionalIntegerSchema>

export const OptionalBooleanSchema = z.boolean()

export type OptionalBoolean = z.infer<typeof OptionalBooleanSchema>

export const LambdaInputPayloadEncodingTypeSchema = z.enum(['json', 'binary'])

export type LambdaInputPayloadEncodingType = z.infer<typeof LambdaInputPayloadEncodingTypeSchema>

export const LambdaExecArgSchema = z.string()

export type LambdaExecArg = z.infer<typeof LambdaExecArgSchema>

export const LambdaExecArgsListSchema = z.array(LambdaExecArgSchema)

export type LambdaExecArgsList = z.infer<typeof LambdaExecArgsListSchema>

export const LambdaEnvironmentVariablesSchema = z.record(z.string(), StringSchema)

export type LambdaEnvironmentVariables = z.infer<typeof LambdaEnvironmentVariablesSchema>

export const LambdaIsolationModeSchema = z.enum(['GreengrassContainer', 'NoContainer'])

export type LambdaIsolationMode = z.infer<typeof LambdaIsolationModeSchema>

export const FileSystemPathSchema = z.string()

export type FileSystemPath = z.infer<typeof FileSystemPathSchema>

export const LambdaFilesystemPermissionSchema = z.enum(['ro', 'rw'])

export type LambdaFilesystemPermission = z.infer<typeof LambdaFilesystemPermissionSchema>

export const LambdaVolumeMountSchema = z
  .object({
    sourcePath: z.intersection(
      FileSystemPathSchema,
      z.any().meta({ description: 'The path to the physical volume in the file system.' }),
    ),
    destinationPath: z.intersection(
      FileSystemPathSchema,
      z.any().meta({ description: 'The path to the logical volume in the file system.' }),
    ),
    permission: z
      .intersection(
        LambdaFilesystemPermissionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The permission to access the volume: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
          }),
      )
      .exactOptional(),
    addGroupOwner: z
      .intersection(
        OptionalBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether or not to add the IoT Greengrass user group as an owner of the volume.</p> <p>Default: <code>false</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a volume that Linux processes in a container can access. When you define a volume, the IoT Greengrass Core software mounts the source files to the destination inside the container.',
  })

export type LambdaVolumeMount = z.infer<typeof LambdaVolumeMountSchema>

export const LambdaVolumeListSchema = z.array(LambdaVolumeMountSchema)

export type LambdaVolumeList = z.infer<typeof LambdaVolumeListSchema>

export const LambdaDeviceMountSchema = z
  .object({
    path: z.intersection(
      FileSystemPathSchema,
      z.any().meta({ description: 'The mount path for the device in the file system.' }),
    ),
    permission: z
      .intersection(
        LambdaFilesystemPermissionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The permission to access the device: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
          }),
      )
      .exactOptional(),
    addGroupOwner: z
      .intersection(
        OptionalBooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Whether or not to add the component's system user as an owner of the device.</p> <p>Default: <code>false</code> </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a device that Linux processes in a container can access.',
  })

export type LambdaDeviceMount = z.infer<typeof LambdaDeviceMountSchema>

export const LambdaDeviceListSchema = z.array(LambdaDeviceMountSchema)

export type LambdaDeviceList = z.infer<typeof LambdaDeviceListSchema>

export const LambdaContainerParamsSchema = z
  .object({
    memorySizeInKB: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The memory size of the container, expressed in kilobytes.</p> <p>Default: <code>16384</code> (16 MB)</p>',
          }),
      )
      .exactOptional(),
    mountROSysfs: z
      .intersection(
        OptionalBooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Whether or not the container can read information from the device's <code>/sys</code> folder.</p> <p>Default: <code>false</code> </p>",
          }),
      )
      .exactOptional(),
    volumes: z
      .intersection(
        LambdaVolumeListSchema,
        z.any().meta({ description: 'The list of volumes that the container can access.' }),
      )
      .exactOptional(),
    devices: z
      .intersection(
        LambdaDeviceListSchema,
        z.any().meta({ description: 'The list of system devices that the container can access.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a container in which Lambda functions run on Greengrass core devices.',
  })

export type LambdaContainerParams = z.infer<typeof LambdaContainerParamsSchema>

export const LambdaLinuxProcessParamsSchema = z
  .object({
    isolationMode: z
      .intersection(
        LambdaIsolationModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The isolation mode for the process that contains the Lambda function. The process can run in an isolated runtime environment inside the IoT Greengrass container, or as a regular process outside any container.</p> <p>Default: <code>GreengrassContainer</code> </p>',
          }),
      )
      .exactOptional(),
    containerParams: z
      .intersection(
        LambdaContainerParamsSchema,
        z
          .any()
          .meta({
            description: 'The parameters for the container in which the Lambda function runs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains parameters for a Linux process that contains an Lambda function.',
  })

export type LambdaLinuxProcessParams = z.infer<typeof LambdaLinuxProcessParamsSchema>

export const LambdaExecutionParametersSchema = z
  .object({
    eventSources: z
      .intersection(
        LambdaEventSourceListSchema,
        z
          .any()
          .meta({
            description:
              'The list of event sources to which to subscribe to receive work messages. The Lambda function runs when it receives a message from an event source. You can subscribe this function to local publish/subscribe messages and Amazon Web Services IoT Core MQTT messages.',
          }),
      )
      .exactOptional(),
    maxQueueSize: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum size of the message queue for the Lambda function component. The IoT Greengrass core stores messages in a FIFO (first-in-first-out) queue until it can run the Lambda function to consume each message.',
          }),
      )
      .exactOptional(),
    maxInstancesCount: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of instances that a non-pinned Lambda function can run at the same time.',
          }),
      )
      .exactOptional(),
    maxIdleTimeInSeconds: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time in seconds that a non-pinned Lambda function can idle before the IoT Greengrass Core software stops its process.',
          }),
      )
      .exactOptional(),
    timeoutInSeconds: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time in seconds that the Lambda function can process a work item.',
          }),
      )
      .exactOptional(),
    statusTimeoutInSeconds: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The interval in seconds at which a pinned (also known as long-lived) Lambda function component sends status updates to the Lambda manager component.',
          }),
      )
      .exactOptional(),
    pinned: z
      .intersection(
        OptionalBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether or not the Lambda function is pinned, or long-lived.</p> <ul> <li> <p>A pinned Lambda function starts when IoT Greengrass starts and keeps running in its own container.</p> </li> <li> <p>A non-pinned Lambda function starts only when it receives a work item and exists after it idles for <code>maxIdleTimeInSeconds</code>. If the function has multiple work items, the IoT Greengrass Core software creates multiple instances of the function.</p> </li> </ul> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    inputPayloadEncodingType: z
      .intersection(
        LambdaInputPayloadEncodingTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encoding type that the Lambda function supports.</p> <p>Default: <code>json</code> </p>',
          }),
      )
      .exactOptional(),
    execArgs: z
      .intersection(
        LambdaExecArgsListSchema,
        z
          .any()
          .meta({
            description: 'The list of arguments to pass to the Lambda function when it runs.',
          }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        LambdaEnvironmentVariablesSchema,
        z
          .any()
          .meta({
            description:
              'The map of environment variables that are available to the Lambda function when it runs.',
          }),
      )
      .exactOptional(),
    linuxProcessParams: z
      .intersection(
        LambdaLinuxProcessParamsSchema,
        z
          .any()
          .meta({
            description: 'The parameters for the Linux process that contains the Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains parameters for a Lambda function that runs on IoT Greengrass.' })

export type LambdaExecutionParameters = z.infer<typeof LambdaExecutionParametersSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const RequestAlreadyInProgressExceptionSchema = z.any()

export type RequestAlreadyInProgressException = z.infer<
  typeof RequestAlreadyInProgressExceptionSchema
>

export const IoTJobARNSchema = z.string().regex(/arn:[^:]*:iot:[^:]+:[0-9]+:job\/.+/)

export type IoTJobARN = z.infer<typeof IoTJobARNSchema>

export const CreateDeploymentResponseSchema = z.object({
  deploymentId: z
    .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ID of the deployment.' }))
    .exactOptional(),
  iotJobId: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'The ID of the IoT job that applies the deployment to target devices.',
        }),
    )
    .exactOptional(),
  iotJobArn: z
    .intersection(
      IoTJobARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        }),
    )
    .exactOptional(),
})

export type CreateDeploymentResponse = z.infer<typeof CreateDeploymentResponseSchema>

export const ComponentConfigurationStringSchema = z.string().min(1).max(10485760)

export type ComponentConfigurationString = z.infer<typeof ComponentConfigurationStringSchema>

export const ComponentConfigurationPathSchema = z.string().min(0).max(256)

export type ComponentConfigurationPath = z.infer<typeof ComponentConfigurationPathSchema>

export const ComponentConfigurationPathListSchema = z.array(ComponentConfigurationPathSchema)

export type ComponentConfigurationPathList = z.infer<typeof ComponentConfigurationPathListSchema>

export const ComponentConfigurationUpdateSchema = z
  .object({
    merge: z
      .intersection(
        ComponentConfigurationStringSchema,
        z
          .any()
          .meta({
            description:
              "A serialized JSON string that contains the configuration object to merge to target devices. The core device merges this configuration with the component's existing configuration. If this is the first time a component deploys on a device, the core device merges this configuration with the component's default configuration. This means that the core device keeps it's existing configuration for keys and values that you don't specify in this object. For more information, see <a href=\"https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#merge-configuration-update\">Merge configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.",
          }),
      )
      .exactOptional(),
    reset: z
      .intersection(
        ComponentConfigurationPathListSchema,
        z
          .any()
          .meta({
            description:
              'The list of configuration nodes to reset to default values on target devices. Use JSON pointers to specify each node to reset. JSON pointers start with a forward slash (<code>/</code>) and use forward slashes to separate the key for each level in the object. For more information, see the <a href="https://tools.ietf.org/html/rfc6901">JSON pointer specification</a> and <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#reset-configuration-update">Reset configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a deployment\'s update to a component\'s configuration on Greengrass core devices. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  })

export type ComponentConfigurationUpdate = z.infer<typeof ComponentConfigurationUpdateSchema>

export const MemorySchema = z.int().min(0).max(9223372036854772000)

export type Memory = z.infer<typeof MemorySchema>

export const CPUSchema = z.number().min(0)

export type CPU = z.infer<typeof CPUSchema>

export const SystemResourceLimitsSchema = z
  .object({
    memory: z
      .intersection(
        MemorySchema,
        z
          .any()
          .meta({
            description:
              "The maximum amount of RAM, expressed in kilobytes, that a component's processes can use on the core device.",
          }),
      )
      .exactOptional(),
    cpus: z
      .intersection(
        CPUSchema,
        z
          .any()
          .meta({
            description:
              "The maximum amount of CPU time that a component's processes can use on the core device. A core device's total CPU time is equivalent to the device's number of CPU cores. For example, on a core device with 4 CPU cores, you can set this value to <code>2</code> to limit the component's processes to 50 percent usage of each CPU core. On a device with 1 CPU core, you can set this value to <code>0.25</code> to limit the component's processes to 25 percent usage of the CPU. If you set this value to a number greater than the number of CPU cores, the IoT Greengrass Core software doesn't limit the component's CPU usage.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about system resource limits that the IoT Greengrass Core software applies to a component\'s processes. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.',
  })

export type SystemResourceLimits = z.infer<typeof SystemResourceLimitsSchema>

export const ComponentRunWithSchema = z
  .object({
    posixUser: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The POSIX system user and, optionally, group to use to run this component on Linux core devices. The user, and group if specified, must exist on each Linux core device. Specify the user and group separated by a colon (<code>:</code>) in the following format: <code>user:group</code>. The group is optional. If you don\'t specify a group, the IoT Greengrass Core software uses the primary user for the group.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system user and group that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
          }),
      )
      .exactOptional(),
    systemResourceLimits: z
      .intersection(
        SystemResourceLimitsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The system resource limits to apply to this component\'s process on the core device. IoT Greengrass currently supports this feature on only Linux core devices.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system resource limits that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.</p>',
          }),
      )
      .exactOptional(),
    windowsUser: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Windows user to use to run this component on Windows core devices. The user must exist on each Windows core device, and its name and password must be in the LocalSystem account\'s Credentials Manager instance.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default Windows user that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information system user and group that the IoT Greengrass Core software uses to run component processes on the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  })

export type ComponentRunWith = z.infer<typeof ComponentRunWithSchema>

export const ComponentDeploymentSpecificationSchema = z
  .object({
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    configurationUpdate: z
      .intersection(
        ComponentConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'The configuration updates to deploy for the component. You can define <i>reset</i> updates and <i>merge</i> updates. A reset updates the keys that you specify to the default configuration for the component. A merge updates the core device\'s component configuration with the keys and values that you specify. The IoT Greengrass Core software applies reset updates before it applies merge updates. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    runWith: z
      .intersection(
        ComponentRunWithSchema,
        z
          .any()
          .meta({
            description:
              'The system user and group that the IoT Greengrass Core software uses to run component processes on the core device. If you omit this parameter, the IoT Greengrass Core software uses the system user and group that you configure for the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a component to deploy.' })

export type ComponentDeploymentSpecification = z.infer<
  typeof ComponentDeploymentSpecificationSchema
>

export const IoTJobRolloutBaseRatePerMinuteSchema = z.int().min(1).max(1000)

export type IoTJobRolloutBaseRatePerMinute = z.infer<typeof IoTJobRolloutBaseRatePerMinuteSchema>

export const IoTJobRolloutIncrementFactorSchema = z.number().min(1).max(5)

export type IoTJobRolloutIncrementFactor = z.infer<typeof IoTJobRolloutIncrementFactorSchema>

export const IoTJobNumberOfThingsSchema = z.int().min(1)

export type IoTJobNumberOfThings = z.infer<typeof IoTJobNumberOfThingsSchema>

export const IoTJobRateIncreaseCriteriaSchema = z
  .object({
    numberOfNotifiedThings: z
      .intersection(
        IoTJobNumberOfThingsSchema,
        z
          .any()
          .meta({
            description:
              'The number of devices to receive the job notification before the rollout rate increases.',
          }),
      )
      .exactOptional(),
    numberOfSucceededThings: z
      .intersection(
        IoTJobNumberOfThingsSchema,
        z
          .any()
          .meta({
            description:
              'The number of devices to successfully run the configuration job before the rollout rate increases.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about criteria to meet before a job increases its rollout rate. Specify either <code>numberOfNotifiedThings</code> or <code>numberOfSucceededThings</code>.',
  })

export type IoTJobRateIncreaseCriteria = z.infer<typeof IoTJobRateIncreaseCriteriaSchema>

export const IoTJobExponentialRolloutRateSchema = z
  .object({
    baseRatePerMinute: z.intersection(
      IoTJobRolloutBaseRatePerMinuteSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of devices that receive a pending job notification, per minute, when the job starts. This parameter defines the initial rollout rate of the job.',
        }),
    ),
    incrementFactor: z.intersection(
      IoTJobRolloutIncrementFactorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The exponential factor to increase the rollout rate for the job.</p> <p>This parameter supports up to one digit after the decimal (for example, you can specify <code>1.5</code>, but not <code>1.55</code>).</p>',
        }),
    ),
    rateIncreaseCriteria: z.intersection(
      IoTJobRateIncreaseCriteriaSchema,
      z.any().meta({ description: 'The criteria to increase the rollout rate for the job.' }),
    ),
  })
  .meta({
    description:
      'Contains information about an exponential rollout rate for a configuration deployment job.',
  })

export type IoTJobExponentialRolloutRate = z.infer<typeof IoTJobExponentialRolloutRateSchema>

export const IoTJobMaxExecutionsPerMinSchema = z.int().min(1).max(1000)

export type IoTJobMaxExecutionsPerMin = z.infer<typeof IoTJobMaxExecutionsPerMinSchema>

export const IoTJobExecutionsRolloutConfigSchema = z
  .object({
    exponentialRate: z
      .intersection(
        IoTJobExponentialRolloutRateSchema,
        z.any().meta({ description: 'The exponential rate to increase the job rollout rate.' }),
      )
      .exactOptional(),
    maximumPerMinute: z
      .intersection(
        IoTJobMaxExecutionsPerMinSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of devices that receive a pending job notification, per minute.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the rollout configuration for a job. This configuration defines the rate at which the job deploys a configuration to a fleet of target devices.',
  })

export type IoTJobExecutionsRolloutConfig = z.infer<typeof IoTJobExecutionsRolloutConfigSchema>

export const IoTJobExecutionFailureTypeSchema = z.enum(['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'])

export type IoTJobExecutionFailureType = z.infer<typeof IoTJobExecutionFailureTypeSchema>

export const IoTJobAbortActionSchema = z.literal('CANCEL')

export type IoTJobAbortAction = z.infer<typeof IoTJobAbortActionSchema>

export const IoTJobAbortThresholdPercentageSchema = z.number().max(100)

export type IoTJobAbortThresholdPercentage = z.infer<typeof IoTJobAbortThresholdPercentageSchema>

export const IoTJobMinimumNumberOfExecutedThingsSchema = z.int().min(1)

export type IoTJobMinimumNumberOfExecutedThings = z.infer<
  typeof IoTJobMinimumNumberOfExecutedThingsSchema
>

export const IoTJobAbortCriteriaSchema = z
  .object({
    failureType: z.intersection(
      IoTJobExecutionFailureTypeSchema,
      z.any().meta({ description: 'The type of job deployment failure that can cancel a job.' }),
    ),
    action: z.intersection(
      IoTJobAbortActionSchema,
      z.any().meta({ description: 'The action to perform when the criteria are met.' }),
    ),
    thresholdPercentage: z.intersection(
      IoTJobAbortThresholdPercentageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The minimum percentage of <code>failureType</code> failures that occur before the job can cancel.</p> <p>This parameter supports up to two digits after the decimal (for example, you can specify <code>10.9</code> or <code>10.99</code>, but not <code>10.999</code>).</p>',
        }),
    ),
    minNumberOfExecutedThings: z.intersection(
      IoTJobMinimumNumberOfExecutedThingsSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of things that receive the configuration before the job can cancel.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Contains criteria that define when and how to cancel a job.</p> <p>The deployment stops if the following conditions are true:</p> <ol> <li> <p>The number of things that receive the deployment exceeds the <code>minNumberOfExecutedThings</code>.</p> </li> <li> <p>The percentage of failures with type <code>failureType</code> exceeds the <code>thresholdPercentage</code>.</p> </li> </ol>',
  })

export type IoTJobAbortCriteria = z.infer<typeof IoTJobAbortCriteriaSchema>

export const IoTJobAbortCriteriaListSchema = z.array(IoTJobAbortCriteriaSchema).min(1)

export type IoTJobAbortCriteriaList = z.infer<typeof IoTJobAbortCriteriaListSchema>

export const IoTJobAbortConfigSchema = z
  .object({
    criteriaList: z.intersection(
      IoTJobAbortCriteriaListSchema,
      z
        .any()
        .meta({
          description:
            'The list of criteria that define when and how to cancel the configuration deployment.',
        }),
    ),
  })
  .meta({
    description:
      'Contains a list of criteria that define when and how to cancel a configuration deployment.',
  })

export type IoTJobAbortConfig = z.infer<typeof IoTJobAbortConfigSchema>

export const IoTJobInProgressTimeoutInMinutesSchema = z.int()

export type IoTJobInProgressTimeoutInMinutes = z.infer<
  typeof IoTJobInProgressTimeoutInMinutesSchema
>

export const IoTJobTimeoutConfigSchema = z
  .object({
    inProgressTimeoutInMinutes: z
      .intersection(
        IoTJobInProgressTimeoutInMinutesSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time, in minutes, that devices have to complete the job. The timer starts when the job status is set to <code>IN_PROGRESS</code>. If the job status doesn't change to a terminal state before the time expires, then the job status is set to <code>TIMED_OUT</code>.</p> <p>The timeout interval must be between 1 minute and 7 days (10080 minutes).</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the timeout configuration for a job.' })

export type IoTJobTimeoutConfig = z.infer<typeof IoTJobTimeoutConfigSchema>

export const DeploymentFailureHandlingPolicySchema = z.enum(['ROLLBACK', 'DO_NOTHING'])

export type DeploymentFailureHandlingPolicy = z.infer<typeof DeploymentFailureHandlingPolicySchema>

export const DeploymentComponentUpdatePolicyActionSchema = z.enum([
  'NOTIFY_COMPONENTS',
  'SKIP_NOTIFY_COMPONENTS',
])

export type DeploymentComponentUpdatePolicyAction = z.infer<
  typeof DeploymentComponentUpdatePolicyActionSchema
>

export const DeploymentComponentUpdatePolicySchema = z
  .object({
    timeoutInSeconds: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time in seconds that each component on a device has to report that it's safe to update. If the component waits for longer than this timeout, then the deployment proceeds on the device.</p> <p>Default: <code>60</code> </p>",
          }),
      )
      .exactOptional(),
    action: z
      .intersection(
        DeploymentComponentUpdatePolicyActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether or not to notify components and wait for components to become safe to update. Choose from the following options:</p> <ul> <li> <p> <code>NOTIFY_COMPONENTS</code> – The deployment notifies each component before it stops and updates that component. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetocomponentupdates">SubscribeToComponentUpdates</a> IPC operation to receive these notifications. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-defercomponentupdate">DeferComponentUpdate</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> </li> <li> <p> <code>SKIP_NOTIFY_COMPONENTS</code> – The deployment doesn\'t notify components or wait for them to be safe to update.</p> </li> </ul> <p>Default: <code>NOTIFY_COMPONENTS</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Contains information about a deployment's policy that defines when components are safe to update.</p> <p>Each component on a device can report whether or not it's ready to update. After a component and its dependencies are ready, they can apply the update in the deployment. You can configure whether or not the deployment notifies components of an update and waits for a response. You specify the amount of time each component has to respond to the update notification.</p>",
  })

export type DeploymentComponentUpdatePolicy = z.infer<typeof DeploymentComponentUpdatePolicySchema>

export const DeploymentConfigurationValidationPolicySchema = z
  .object({
    timeoutInSeconds: z
      .intersection(
        OptionalIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time in seconds that a component can validate its configuration updates. If the validation time exceeds this timeout, then the deployment proceeds for the device.</p> <p>Default: <code>30</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about how long a component on a core device can validate its configuration updates before it times out. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetovalidateconfigurationupdates">SubscribeToValidateConfigurationUpdates</a> IPC operation to receive notifications when a deployment specifies a configuration update. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-sendconfigurationvalidityreport">SendConfigurationValidityReport</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  })

export type DeploymentConfigurationValidationPolicy = z.infer<
  typeof DeploymentConfigurationValidationPolicySchema
>

export const PublisherStringSchema = z.string()

export type PublisherString = z.infer<typeof PublisherStringSchema>

export const DescriptionStringSchema = z.string()

export type DescriptionString = z.infer<typeof DescriptionStringSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const DescribeComponentResponseSchema = z.object({
  arn: z
    .intersection(
      ComponentVersionARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
    )
    .exactOptional(),
  componentName: z
    .intersection(
      ComponentNameStringSchema,
      z.any().meta({ description: 'The name of the component.' }),
    )
    .exactOptional(),
  componentVersion: z
    .intersection(
      ComponentVersionStringSchema,
      z.any().meta({ description: 'The version of the component.' }),
    )
    .exactOptional(),
  creationTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time at which the component was created, expressed in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  publisher: z
    .intersection(
      PublisherStringSchema,
      z.any().meta({ description: 'The publisher of the component version.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The description of the component version.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      CloudComponentStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
        }),
    )
    .exactOptional(),
  platforms: z
    .intersection(
      ComponentPlatformListSchema,
      z.any().meta({ description: 'The platforms that the component version supports.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type DescribeComponentResponse = z.infer<typeof DescribeComponentResponseSchema>

export const DisassociateServiceRoleFromAccountResponseSchema = z.object({
  disassociatedAt: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The time when the service role was disassociated from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
})

export type DisassociateServiceRoleFromAccountResponse = z.infer<
  typeof DisassociateServiceRoleFromAccountResponseSchema
>

export const RecipeOutputFormatSchema = z.enum(['JSON', 'YAML'])

export type RecipeOutputFormat = z.infer<typeof RecipeOutputFormatSchema>

export const RecipeBlobSchema = z.string()

export type RecipeBlob = z.infer<typeof RecipeBlobSchema>

export const GetComponentResponseSchema = z.object({
  recipeOutputFormat: z.intersection(
    RecipeOutputFormatSchema,
    z.any().meta({ description: 'The format of the recipe.' }),
  ),
  recipe: z.intersection(
    RecipeBlobSchema,
    z.any().meta({ description: 'The recipe of the component version.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type GetComponentResponse = z.infer<typeof GetComponentResponseSchema>

export const GetComponentVersionArtifactResponseSchema = z.object({
  preSignedUrl: z.intersection(
    NonEmptyStringSchema,
    z.any().meta({ description: 'The URL of the artifact.' }),
  ),
})

export type GetComponentVersionArtifactResponse = z.infer<
  typeof GetComponentVersionArtifactResponseSchema
>

export const PortNumberIntSchema = z.int().min(0).max(65535)

export type PortNumberInt = z.infer<typeof PortNumberIntSchema>

export const ConnectivityInfoSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'An ID for the connectivity information.' }),
      )
      .exactOptional(),
    hostAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IP address or DNS address where client devices can connect to an MQTT broker on the Greengrass core device.',
          }),
      )
      .exactOptional(),
    portNumber: z
      .intersection(
        PortNumberIntSchema,
        z
          .any()
          .meta({
            description:
              'The port where the MQTT broker operates on the core device. This port is typically 8883, which is the default port for the MQTT broker component that runs on core devices.',
          }),
      )
      .exactOptional(),
    metadata: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Additional metadata to provide to client devices that connect to this core device.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about an endpoint and port where client devices can connect to an MQTT broker on a Greengrass core device.',
  })

export type ConnectivityInfo = z.infer<typeof ConnectivityInfoSchema>

export const ConnectivityInfoListSchema = z.array(ConnectivityInfoSchema)

export type ConnectivityInfoList = z.infer<typeof ConnectivityInfoListSchema>

export const GetConnectivityInfoResponseSchema = z.object({
  connectivityInfo: z
    .intersection(
      ConnectivityInfoListSchema,
      z.any().meta({ description: 'The connectivity information for the core device.' }),
    )
    .exactOptional(),
  message: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A message about the connectivity information request.' }),
    )
    .exactOptional(),
})

export type GetConnectivityInfoResponse = z.infer<typeof GetConnectivityInfoResponseSchema>

export const CoreDeviceThingNameSchema = z.string().min(1).max(128)

export type CoreDeviceThingName = z.infer<typeof CoreDeviceThingNameSchema>

export const GGCVersionSchema = z.string().min(1).max(255)

export type GGCVersion = z.infer<typeof GGCVersionSchema>

export const CoreDevicePlatformStringSchema = z.string().min(1).max(255)

export type CoreDevicePlatformString = z.infer<typeof CoreDevicePlatformStringSchema>

export const CoreDeviceArchitectureStringSchema = z.string().min(1).max(255)

export type CoreDeviceArchitectureString = z.infer<typeof CoreDeviceArchitectureStringSchema>

export const CoreDeviceStatusSchema = z.enum(['HEALTHY', 'UNHEALTHY'])

export type CoreDeviceStatus = z.infer<typeof CoreDeviceStatusSchema>

export const GetCoreDeviceResponseSchema = z.object({
  coreDeviceThingName: z
    .intersection(
      CoreDeviceThingNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the core device. This is also the name of the IoT thing.',
        }),
    )
    .exactOptional(),
  coreVersion: z
    .intersection(
      GGCVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the IoT Greengrass Core software that the core device runs. This version is equivalent to the version of the Greengrass nucleus component that runs on the core device. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
  platform: z
    .intersection(
      CoreDevicePlatformStringSchema,
      z.any().meta({ description: 'The operating system platform that the core device runs.' }),
    )
    .exactOptional(),
  architecture: z
    .intersection(
      CoreDeviceArchitectureStringSchema,
      z.any().meta({ description: 'The computer architecture of the core device.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      CoreDeviceStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of the core device. The core device status can be:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  lastStatusUpdateTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            "The time at which the core device's status last updated, expressed in ISO 8601 format.",
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type GetCoreDeviceResponse = z.infer<typeof GetCoreDeviceResponseSchema>

export const TargetARNSchema = z.string().regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)

export type TargetARN = z.infer<typeof TargetARNSchema>

export const NullableStringSchema = z.string()

export type NullableString = z.infer<typeof NullableStringSchema>

export const DeploymentStatusSchema = z.enum([
  'ACTIVE',
  'COMPLETED',
  'CANCELED',
  'FAILED',
  'INACTIVE',
])

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const ComponentDeploymentSpecificationsSchema = z.record(
  z.string(),
  ComponentDeploymentSpecificationSchema,
)

export type ComponentDeploymentSpecifications = z.infer<
  typeof ComponentDeploymentSpecificationsSchema
>

export const DeploymentPoliciesSchema = z
  .object({
    failureHandlingPolicy: z
      .intersection(
        DeploymentFailureHandlingPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
          }),
      )
      .exactOptional(),
    componentUpdatePolicy: z
      .intersection(
        DeploymentComponentUpdatePolicySchema,
        z
          .any()
          .meta({
            description:
              "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
          }),
      )
      .exactOptional(),
    configurationValidationPolicy: z
      .intersection(
        DeploymentConfigurationValidationPolicySchema,
        z
          .any()
          .meta({
            description:
              'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about policies that define how a deployment updates components and handles failure.',
  })

export type DeploymentPolicies = z.infer<typeof DeploymentPoliciesSchema>

export const DeploymentIoTJobConfigurationSchema = z
  .object({
    jobExecutionsRolloutConfig: z
      .intersection(
        IoTJobExecutionsRolloutConfigSchema,
        z
          .any()
          .meta({
            description:
              'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
          }),
      )
      .exactOptional(),
    abortConfig: z
      .intersection(
        IoTJobAbortConfigSchema,
        z
          .any()
          .meta({
            description:
              'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
          }),
      )
      .exactOptional(),
    timeoutConfig: z
      .intersection(
        IoTJobTimeoutConfigSchema,
        z
          .any()
          .meta({
            description:
              'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an IoT job configuration.' })

export type DeploymentIoTJobConfiguration = z.infer<typeof DeploymentIoTJobConfigurationSchema>

export const IsLatestForTargetSchema = z.boolean()

export type IsLatestForTarget = z.infer<typeof IsLatestForTargetSchema>

export const ThingGroupARNSchema = z.string().regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)

export type ThingGroupARN = z.infer<typeof ThingGroupARNSchema>

export const GetDeploymentResponseSchema = z.object({
  targetArn: z
    .intersection(
      TargetARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
        }),
    )
    .exactOptional(),
  revisionId: z
    .intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The revision number of the deployment.' }),
    )
    .exactOptional(),
  deploymentId: z
    .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The ID of the deployment.' }))
    .exactOptional(),
  deploymentName: z
    .intersection(
      NullableStringSchema,
      z.any().meta({ description: 'The name of the deployment.' }),
    )
    .exactOptional(),
  deploymentStatus: z
    .intersection(
      DeploymentStatusSchema,
      z.any().meta({ description: 'The status of the deployment.' }),
    )
    .exactOptional(),
  iotJobId: z
    .intersection(
      NullableStringSchema,
      z
        .any()
        .meta({
          description: 'The ID of the IoT job that applies the deployment to target devices.',
        }),
    )
    .exactOptional(),
  iotJobArn: z
    .intersection(
      IoTJobARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        }),
    )
    .exactOptional(),
  components: z
    .intersection(
      ComponentDeploymentSpecificationsSchema,
      z
        .any()
        .meta({
          description:
            "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        }),
    )
    .exactOptional(),
  deploymentPolicies: z
    .intersection(
      DeploymentPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
        }),
    )
    .exactOptional(),
  iotJobConfiguration: z
    .intersection(
      DeploymentIoTJobConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
        }),
    )
    .exactOptional(),
  creationTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time at which the deployment was created, expressed in ISO 8601 format.',
        }),
    )
    .exactOptional(),
  isLatestForTarget: z
    .intersection(
      IsLatestForTargetSchema,
      z
        .any()
        .meta({
          description: 'Whether or not the deployment is the latest revision for its target.',
        }),
    )
    .exactOptional(),
  parentTargetArn: z
    .intersection(
      ThingGroupARNSchema,
      z
        .any()
        .meta({
          description:
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type GetDeploymentResponse = z.infer<typeof GetDeploymentResponseSchema>

export const GetServiceRoleForAccountResponseSchema = z.object({
  associatedAt: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
  roleArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the service role that is associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
})

export type GetServiceRoleForAccountResponse = z.infer<
  typeof GetServiceRoleForAccountResponseSchema
>

export const AssociatedClientDeviceSchema = z
  .object({
    thingName: z
      .intersection(
        IoTThingNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the IoT thing that represents the associated client device.',
          }),
      )
      .exactOptional(),
    associationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that the client device was associated, expressed in ISO 8601 format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a client device that is associated to a core device for cloud discovery.',
  })

export type AssociatedClientDevice = z.infer<typeof AssociatedClientDeviceSchema>

export const AssociatedClientDeviceListSchema = z
  .array(AssociatedClientDeviceSchema)
  .min(1)
  .max(100)

export type AssociatedClientDeviceList = z.infer<typeof AssociatedClientDeviceListSchema>

export const NextTokenStringSchema = z.string()

export type NextTokenString = z.infer<typeof NextTokenStringSchema>

export const ListClientDevicesAssociatedWithCoreDeviceResponseSchema = z.object({
  associatedClientDevices: z
    .intersection(
      AssociatedClientDeviceListSchema,
      z
        .any()
        .meta({
          description:
            'A list that describes the client devices that are associated with the core device.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListClientDevicesAssociatedWithCoreDeviceResponse = z.infer<
  typeof ListClientDevicesAssociatedWithCoreDeviceResponseSchema
>

export const ComponentVersionListItemSchema = z
  .object({
    componentName: z
      .intersection(
        ComponentNameStringSchema,
        z.any().meta({ description: 'The name of the component.' }),
      )
      .exactOptional(),
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a component version in a list.' })

export type ComponentVersionListItem = z.infer<typeof ComponentVersionListItemSchema>

export const ComponentVersionListSchema = z.array(ComponentVersionListItemSchema)

export type ComponentVersionList = z.infer<typeof ComponentVersionListSchema>

export const ListComponentVersionsResponseSchema = z.object({
  componentVersions: z
    .intersection(
      ComponentVersionListSchema,
      z.any().meta({ description: 'A list of versions that exist for the component.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListComponentVersionsResponse = z.infer<typeof ListComponentVersionsResponseSchema>

export const ComponentARNSchema = z
  .string()
  .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/)

export type ComponentARN = z.infer<typeof ComponentARNSchema>

export const ComponentLatestVersionSchema = z
  .object({
    arn: z
      .intersection(
        ComponentVersionARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          }),
      )
      .exactOptional(),
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    creationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the component was created, expressed in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The description of the component version.' }),
      )
      .exactOptional(),
    publisher: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The publisher of the component version.' }),
      )
      .exactOptional(),
    platforms: z
      .intersection(
        ComponentPlatformListSchema,
        z.any().meta({ description: 'The platforms that the component version supports.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the latest version of a component.' })

export type ComponentLatestVersion = z.infer<typeof ComponentLatestVersionSchema>

export const ComponentSchema = z
  .object({
    arn: z
      .intersection(
        ComponentARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          }),
      )
      .exactOptional(),
    componentName: z
      .intersection(
        ComponentNameStringSchema,
        z.any().meta({ description: 'The name of the component.' }),
      )
      .exactOptional(),
    latestVersion: z
      .intersection(
        ComponentLatestVersionSchema,
        z.any().meta({ description: 'The latest version of the component and its details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a component.' })

export type Component = z.infer<typeof ComponentSchema>

export const ComponentListSchema = z.array(ComponentSchema)

export type ComponentList = z.infer<typeof ComponentListSchema>

export const ListComponentsResponseSchema = z.object({
  components: z
    .intersection(
      ComponentListSchema,
      z.any().meta({ description: 'A list that summarizes each component.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListComponentsResponse = z.infer<typeof ListComponentsResponseSchema>

export const CoreDeviceSchema = z
  .object({
    coreDeviceThingName: z
      .intersection(
        CoreDeviceThingNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the core device. This is also the name of the IoT thing.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        CoreDeviceStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the core device. Core devices can have the following statuses:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    lastStatusUpdateTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The time at which the core device's status last updated, expressed in ISO 8601 format.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a Greengrass core device, which is an IoT thing that runs the IoT Greengrass Core software.',
  })

export type CoreDevice = z.infer<typeof CoreDeviceSchema>

export const CoreDevicesListSchema = z.array(CoreDeviceSchema)

export type CoreDevicesList = z.infer<typeof CoreDevicesListSchema>

export const ListCoreDevicesResponseSchema = z.object({
  coreDevices: z
    .intersection(
      CoreDevicesListSchema,
      z.any().meta({ description: 'A list that summarizes each core device.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListCoreDevicesResponse = z.infer<typeof ListCoreDevicesResponseSchema>

export const DeploymentSchema = z
  .object({
    targetArn: z
      .intersection(
        TargetARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
          }),
      )
      .exactOptional(),
    revisionId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The revision number of the deployment.' }),
      )
      .exactOptional(),
    deploymentId: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The ID of the deployment.' }),
      )
      .exactOptional(),
    deploymentName: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The name of the deployment.' }),
      )
      .exactOptional(),
    creationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the deployment was created, expressed in ISO 8601 format.',
          }),
      )
      .exactOptional(),
    deploymentStatus: z
      .intersection(
        DeploymentStatusSchema,
        z.any().meta({ description: 'The status of the deployment.' }),
      )
      .exactOptional(),
    isLatestForTarget: z
      .intersection(
        IsLatestForTargetSchema,
        z
          .any()
          .meta({
            description: 'Whether or not the deployment is the latest revision for its target.',
          }),
      )
      .exactOptional(),
    parentTargetArn: z
      .intersection(
        ThingGroupARNSchema,
        z
          .any()
          .meta({
            description:
              'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a deployment.' })

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentListSchema = z.array(DeploymentSchema)

export type DeploymentList = z.infer<typeof DeploymentListSchema>

export const ListDeploymentsResponseSchema = z.object({
  deployments: z
    .intersection(
      DeploymentListSchema,
      z.any().meta({ description: 'A list that summarizes each deployment.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListDeploymentsResponse = z.infer<typeof ListDeploymentsResponseSchema>

export const DeploymentIDSchema = z.string()

export type DeploymentID = z.infer<typeof DeploymentIDSchema>

export const DeploymentNameSchema = z.string()

export type DeploymentName = z.infer<typeof DeploymentNameSchema>

export const IoTJobIdSchema = z.string().min(1).max(255)

export type IoTJobId = z.infer<typeof IoTJobIdSchema>

export const DescriptionSchema = z.string().min(1).max(500)

export type Description = z.infer<typeof DescriptionSchema>

export const EffectiveDeploymentExecutionStatusSchema = z.enum([
  'IN_PROGRESS',
  'QUEUED',
  'FAILED',
  'COMPLETED',
  'TIMED_OUT',
  'CANCELED',
  'REJECTED',
  'SUCCEEDED',
])

export type EffectiveDeploymentExecutionStatus = z.infer<
  typeof EffectiveDeploymentExecutionStatusSchema
>

export const ReasonSchema = z.string()

export type Reason = z.infer<typeof ReasonSchema>

export const EffectiveDeploymentErrorCodeSchema = z.string().min(1).max(255)

export type EffectiveDeploymentErrorCode = z.infer<typeof EffectiveDeploymentErrorCodeSchema>

export const EffectiveDeploymentErrorStackSchema = z.array(EffectiveDeploymentErrorCodeSchema)

export type EffectiveDeploymentErrorStack = z.infer<typeof EffectiveDeploymentErrorStackSchema>

export const EffectiveDeploymentErrorTypeSchema = z.string().min(1).max(255)

export type EffectiveDeploymentErrorType = z.infer<typeof EffectiveDeploymentErrorTypeSchema>

export const EffectiveDeploymentErrorTypeListSchema = z.array(EffectiveDeploymentErrorTypeSchema)

export type EffectiveDeploymentErrorTypeList = z.infer<
  typeof EffectiveDeploymentErrorTypeListSchema
>

export const EffectiveDeploymentStatusDetailsSchema = z
  .object({
    errorStack: z
      .intersection(
        EffectiveDeploymentErrorStackSchema,
        z
          .any()
          .meta({
            description:
              'Contains an ordered list of short error codes that range from the most generic error to the most specific one. The error codes describe the reason for failure whenever the <code>coreDeviceExecutionStatus</code> is in a failed state. The response will be an empty list if there is no error.',
          }),
      )
      .exactOptional(),
    errorTypes: z
      .intersection(
        EffectiveDeploymentErrorTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Contains tags which describe the error. You can use the error types to classify errors to assist with remediating the failure. The response will be an empty list if there is no error.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains all error-related information for the deployment record. The status details will be null if the deployment is in a success state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>errorStack</code> and <code>errorTypes</code> response. This field will not be returned for earlier Greengrass nucleus versions.</p> </note>',
  })

export type EffectiveDeploymentStatusDetails = z.infer<
  typeof EffectiveDeploymentStatusDetailsSchema
>

export const EffectiveDeploymentSchema = z
  .object({
    deploymentId: z.intersection(
      DeploymentIDSchema,
      z.any().meta({ description: 'The ID of the deployment.' }),
    ),
    deploymentName: z.intersection(
      DeploymentNameSchema,
      z.any().meta({ description: 'The name of the deployment.' }),
    ),
    iotJobId: z
      .intersection(
        IoTJobIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the IoT job that applies the deployment to target devices.',
          }),
      )
      .exactOptional(),
    iotJobArn: z
      .intersection(
        IoTJobARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the deployment job.' }),
      )
      .exactOptional(),
    targetArn: z.intersection(
      TargetARNSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
        }),
    ),
    coreDeviceExecutionStatus: z.intersection(
      EffectiveDeploymentExecutionStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the deployment job on the Greengrass core device.</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The deployment job is running.</p> </li> <li> <p> <code>QUEUED</code> – The deployment job is in the job queue and waiting to run.</p> </li> <li> <p> <code>FAILED</code> – The deployment failed. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>COMPLETED</code> – The deployment to an IoT thing was completed successfully.</p> </li> <li> <p> <code>TIMED_OUT</code> – The deployment didn't complete in the allotted time. </p> </li> <li> <p> <code>CANCELED</code> – The deployment was canceled by the user.</p> </li> <li> <p> <code>REJECTED</code> – The deployment was rejected. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>SUCCEEDED</code> – The deployment to an IoT thing group was completed successfully.</p> </li> </ul>",
        }),
    ),
    reason: z
      .intersection(
        ReasonSchema,
        z.any().meta({ description: 'The reason code for the update, if the job was updated.' }),
      )
      .exactOptional(),
    creationTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time at which the deployment was created, expressed in ISO 8601 format.',
        }),
    ),
    modifiedTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time at which the deployment job was last modified, expressed in ISO 8601 format.',
        }),
    ),
    statusDetails: z
      .intersection(
        EffectiveDeploymentStatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The status details that explain why a deployment has an error. This response will be null if the deployment is in a success state.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a deployment job that IoT Greengrass sends to a Greengrass core device.',
  })

export type EffectiveDeployment = z.infer<typeof EffectiveDeploymentSchema>

export const EffectiveDeploymentsListSchema = z.array(EffectiveDeploymentSchema)

export type EffectiveDeploymentsList = z.infer<typeof EffectiveDeploymentsListSchema>

export const ListEffectiveDeploymentsResponseSchema = z.object({
  effectiveDeployments: z
    .intersection(
      EffectiveDeploymentsListSchema,
      z.any().meta({ description: 'A list that summarizes each deployment on the core device.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListEffectiveDeploymentsResponse = z.infer<
  typeof ListEffectiveDeploymentsResponseSchema
>

export const InstalledComponentLifecycleStateSchema = z.enum([
  'NEW',
  'INSTALLED',
  'STARTING',
  'RUNNING',
  'STOPPING',
  'ERRORED',
  'BROKEN',
  'FINISHED',
])

export type InstalledComponentLifecycleState = z.infer<
  typeof InstalledComponentLifecycleStateSchema
>

export const LifecycleStateDetailsSchema = z.string().min(1).max(1000)

export type LifecycleStateDetails = z.infer<typeof LifecycleStateDetailsSchema>

export const IsRootSchema = z.boolean()

export type IsRoot = z.infer<typeof IsRootSchema>

export const InstalledComponentLifecycleStatusCodeSchema = z.string().min(1).max(255)

export type InstalledComponentLifecycleStatusCode = z.infer<
  typeof InstalledComponentLifecycleStatusCodeSchema
>

export const InstalledComponentLifecycleStatusCodeListSchema = z.array(
  InstalledComponentLifecycleStatusCodeSchema,
)

export type InstalledComponentLifecycleStatusCodeList = z.infer<
  typeof InstalledComponentLifecycleStatusCodeListSchema
>

export const InstalledComponentSchema = z
  .object({
    componentName: z
      .intersection(
        ComponentNameStringSchema,
        z.any().meta({ description: 'The name of the component.' }),
      )
      .exactOptional(),
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    lifecycleState: z
      .intersection(
        InstalledComponentLifecycleStateSchema,
        z.any().meta({ description: 'The lifecycle state of the component.' }),
      )
      .exactOptional(),
    lifecycleStateDetails: z
      .intersection(
        LifecycleStateDetailsSchema,
        z
          .any()
          .meta({
            description:
              'A detailed response about the lifecycle state of the component that explains the reason why a component has an error or is broken.',
          }),
      )
      .exactOptional(),
    isRoot: z
      .intersection(
        IsRootSchema,
        z.any().meta({ description: 'Whether or not the component is a root component.' }),
      )
      .exactOptional(),
    lastStatusChangeTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of how current the data is.</p> <p>This response is based off of component state changes. The status reflects component disruptions and deployments. If a component only sees a configuration update during a deployment, it might not undergo a state change and this status would not be updated.</p>',
          }),
      )
      .exactOptional(),
    lastReportedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The last time the Greengrass core device sent a message containing a component's state to the Amazon Web Services Cloud.</p> <p>A component does not need to see a state change for this field to update.</p>",
          }),
      )
      .exactOptional(),
    lastInstallationSource: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The most recent deployment source that brought the component to the Greengrass core device. For a thing group deployment or thing deployment, the source will be the The ID of the deployment. and for local deployments it will be <code>LOCAL</code>.</p> <note> <p>Any deployment will attempt to reinstall currently broken components on the device, which will update the last installation source.</p> </note>',
          }),
      )
      .exactOptional(),
    lifecycleStatusCodes: z
      .intersection(
        InstalledComponentLifecycleStatusCodeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status codes that indicate the reason for failure whenever the <code>lifecycleState</code> has an error or is in a broken state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lifecycleStatusCodes</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a component on a Greengrass core device.' })

export type InstalledComponent = z.infer<typeof InstalledComponentSchema>

export const InstalledComponentListSchema = z.array(InstalledComponentSchema)

export type InstalledComponentList = z.infer<typeof InstalledComponentListSchema>

export const ListInstalledComponentsResponseSchema = z.object({
  installedComponents: z
    .intersection(
      InstalledComponentListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list that summarizes each component on the core device.</p> <note> <p>Greengrass nucleus v2.7.0 or later is required to get an accurate <code>lastStatusChangeTimestamp</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lastInstallationSource</code> and <code>lastReportedTimestamp</code> response. This response can be inaccurate or null in earlier Greengrass nucleus versions.</p> </note>',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
    )
    .exactOptional(),
})

export type ListInstalledComponentsResponse = z.infer<typeof ListInstalledComponentsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResolvedComponentVersionSchema = z
  .object({
    arn: z
      .intersection(
        ComponentVersionARNSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          }),
      )
      .exactOptional(),
    componentName: z
      .intersection(
        ComponentNameStringSchema,
        z.any().meta({ description: 'The name of the component.' }),
      )
      .exactOptional(),
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    recipe: z
      .intersection(
        RecipeBlobSchema,
        z.any().meta({ description: 'The recipe of the component version.' }),
      )
      .exactOptional(),
    vendorGuidance: z
      .intersection(
        VendorGuidanceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a component version that is compatible to run on a Greengrass core device.',
  })

export type ResolvedComponentVersion = z.infer<typeof ResolvedComponentVersionSchema>

export const ResolvedComponentVersionsListSchema = z.array(ResolvedComponentVersionSchema)

export type ResolvedComponentVersionsList = z.infer<typeof ResolvedComponentVersionsListSchema>

export const ResolveComponentCandidatesResponseSchema = z.object({
  resolvedComponentVersions: z
    .intersection(
      ResolvedComponentVersionsListSchema,
      z
        .any()
        .meta({
          description:
            "A list of components that meet the requirements that you specify in the request. This list includes each component's recipe that you can use to install the component.",
        }),
    )
    .exactOptional(),
})

export type ResolveComponentCandidatesResponse = z.infer<
  typeof ResolveComponentCandidatesResponseSchema
>

export const ComponentVersionRequirementMapSchema = z.record(z.string(), NonEmptyStringSchema)

export type ComponentVersionRequirementMap = z.infer<typeof ComponentVersionRequirementMapSchema>

export const ComponentCandidateSchema = z
  .object({
    componentName: z
      .intersection(
        ComponentNameStringSchema,
        z.any().meta({ description: 'The name of the component.' }),
      )
      .exactOptional(),
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z.any().meta({ description: 'The version of the component.' }),
      )
      .exactOptional(),
    versionRequirements: z
      .intersection(
        ComponentVersionRequirementMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version requirements for the component\'s dependencies. Greengrass core devices get the version requirements from component recipes.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a component that is a candidate to deploy to a Greengrass core device.',
  })

export type ComponentCandidate = z.infer<typeof ComponentCandidateSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateConnectivityInfoResponseSchema = z.object({
  version: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The new version of the connectivity information for the core device.',
        }),
    )
    .exactOptional(),
  message: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A message about the connectivity information update request.' }),
    )
    .exactOptional(),
})

export type UpdateConnectivityInfoResponse = z.infer<typeof UpdateConnectivityInfoResponseSchema>

export const AssociateClientDeviceWithCoreDeviceEntryListSchema = z
  .array(AssociateClientDeviceWithCoreDeviceEntrySchema)
  .min(1)
  .max(100)

export type AssociateClientDeviceWithCoreDeviceEntryList = z.infer<
  typeof AssociateClientDeviceWithCoreDeviceEntryListSchema
>

export const AssociateServiceRoleToAccountRequestSchema = z.object({
  roleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
      }),
  ),
})

export type AssociateServiceRoleToAccountRequest = z.infer<
  typeof AssociateServiceRoleToAccountRequestSchema
>

export const BatchAssociateClientDeviceWithCoreDeviceRequestSchema = z.object({
  entries: z
    .intersection(
      AssociateClientDeviceWithCoreDeviceEntryListSchema,
      z.any().meta({ description: 'The list of client devices to associate.' }),
    )
    .exactOptional(),
})

export type BatchAssociateClientDeviceWithCoreDeviceRequest = z.infer<
  typeof BatchAssociateClientDeviceWithCoreDeviceRequestSchema
>

export const DisassociateClientDeviceFromCoreDeviceEntryListSchema = z
  .array(DisassociateClientDeviceFromCoreDeviceEntrySchema)
  .min(1)
  .max(100)

export type DisassociateClientDeviceFromCoreDeviceEntryList = z.infer<
  typeof DisassociateClientDeviceFromCoreDeviceEntryListSchema
>

export const BatchDisassociateClientDeviceFromCoreDeviceRequestSchema = z.object({
  entries: z
    .intersection(
      DisassociateClientDeviceFromCoreDeviceEntryListSchema,
      z.any().meta({ description: 'The list of client devices to disassociate.' }),
    )
    .exactOptional(),
})

export type BatchDisassociateClientDeviceFromCoreDeviceRequest = z.infer<
  typeof BatchDisassociateClientDeviceFromCoreDeviceRequestSchema
>

export const CancelDeploymentRequestSchema = z.object({})

export type CancelDeploymentRequest = z.infer<typeof CancelDeploymentRequestSchema>

export const ClientTokenStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)

export type ClientTokenString = z.infer<typeof ClientTokenStringSchema>

export const ComponentCandidateListSchema = z.array(ComponentCandidateSchema)

export type ComponentCandidateList = z.infer<typeof ComponentCandidateListSchema>

export const ComponentVisibilityScopeSchema = z.enum(['PRIVATE', 'PUBLIC'])

export type ComponentVisibilityScope = z.infer<typeof ComponentVisibilityScopeSchema>

export const LambdaFunctionRecipeSourceSchema = z
  .object({
    lambdaArn: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
        }),
    ),
    componentName: z
      .intersection(
        ComponentNameStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
          }),
      )
      .exactOptional(),
    componentVersion: z
      .intersection(
        ComponentVersionStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
          }),
      )
      .exactOptional(),
    componentPlatforms: z
      .intersection(
        ComponentPlatformListSchema,
        z.any().meta({ description: 'The platforms that the component version supports.' }),
      )
      .exactOptional(),
    componentDependencies: z
      .intersection(
        ComponentDependencyMapSchema,
        z
          .any()
          .meta({
            description: 'The component versions on which this Lambda function component depends.',
          }),
      )
      .exactOptional(),
    componentLambdaParameters: z
      .intersection(
        LambdaExecutionParametersSchema,
        z
          .any()
          .meta({
            description:
              'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about an Lambda function to import to create a component.',
  })

export type LambdaFunctionRecipeSource = z.infer<typeof LambdaFunctionRecipeSourceSchema>

export const CreateComponentVersionRequestSchema = z.object({
  inlineRecipe: z
    .intersection(
      RecipeBlobSchema,
      z
        .any()
        .meta({
          description:
            "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
        }),
    )
    .exactOptional(),
  lambdaFunction: z
    .intersection(
      LambdaFunctionRecipeSourceSchema,
      z
        .any()
        .meta({
          description:
            '<p>The parameters to create a component from a Lambda function.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        }),
    )
    .exactOptional(),
})

export type CreateComponentVersionRequest = z.infer<typeof CreateComponentVersionRequestSchema>

export const DeploymentNameStringSchema = z.string().min(1).max(256)

export type DeploymentNameString = z.infer<typeof DeploymentNameStringSchema>

export const CreateDeploymentRequestSchema = z.object({
  targetArn: z.intersection(
    TargetARNSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
      }),
  ),
  deploymentName: z
    .intersection(
      DeploymentNameStringSchema,
      z.any().meta({ description: 'The name of the deployment.' }),
    )
    .exactOptional(),
  components: z
    .intersection(
      ComponentDeploymentSpecificationsSchema,
      z
        .any()
        .meta({
          description:
            "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        }),
    )
    .exactOptional(),
  iotJobConfiguration: z
    .intersection(
      DeploymentIoTJobConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
        }),
    )
    .exactOptional(),
  deploymentPolicies: z
    .intersection(
      DeploymentPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
        }),
    )
    .exactOptional(),
  parentTargetArn: z
    .intersection(
      ThingGroupARNSchema,
      z
        .any()
        .meta({
          description:
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        }),
    )
    .exactOptional(),
})

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const DefaultMaxResultsSchema = z.int().min(1).max(100)

export type DefaultMaxResults = z.infer<typeof DefaultMaxResultsSchema>

export const DeleteComponentRequestSchema = z.object({})

export type DeleteComponentRequest = z.infer<typeof DeleteComponentRequestSchema>

export const DeleteCoreDeviceRequestSchema = z.object({})

export type DeleteCoreDeviceRequest = z.infer<typeof DeleteCoreDeviceRequestSchema>

export const DeleteDeploymentRequestSchema = z.object({})

export type DeleteDeploymentRequest = z.infer<typeof DeleteDeploymentRequestSchema>

export const DeploymentHistoryFilterSchema = z.enum(['ALL', 'LATEST_ONLY'])

export type DeploymentHistoryFilter = z.infer<typeof DeploymentHistoryFilterSchema>

export const DescribeComponentRequestSchema = z.object({})

export type DescribeComponentRequest = z.infer<typeof DescribeComponentRequestSchema>

export const DisassociateServiceRoleFromAccountRequestSchema = z.object({})

export type DisassociateServiceRoleFromAccountRequest = z.infer<
  typeof DisassociateServiceRoleFromAccountRequestSchema
>

export const GenericV2ARNSchema = z
  .string()
  .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/)

export type GenericV2ARN = z.infer<typeof GenericV2ARNSchema>

export const GetComponentRequestSchema = z.object({})

export type GetComponentRequest = z.infer<typeof GetComponentRequestSchema>

export const GetComponentVersionArtifactRequestSchema = z.object({})

export type GetComponentVersionArtifactRequest = z.infer<
  typeof GetComponentVersionArtifactRequestSchema
>

export const GetConnectivityInfoRequestSchema = z.object({})

export type GetConnectivityInfoRequest = z.infer<typeof GetConnectivityInfoRequestSchema>

export const GetCoreDeviceRequestSchema = z.object({})

export type GetCoreDeviceRequest = z.infer<typeof GetCoreDeviceRequestSchema>

export const GetDeploymentRequestSchema = z.object({})

export type GetDeploymentRequest = z.infer<typeof GetDeploymentRequestSchema>

export const GetServiceRoleForAccountRequestSchema = z.object({})

export type GetServiceRoleForAccountRequest = z.infer<typeof GetServiceRoleForAccountRequestSchema>

export const InstalledComponentTopologyFilterSchema = z.enum(['ALL', 'ROOT'])

export type InstalledComponentTopologyFilter = z.infer<
  typeof InstalledComponentTopologyFilterSchema
>

export const ListClientDevicesAssociatedWithCoreDeviceRequestSchema = z.object({})

export type ListClientDevicesAssociatedWithCoreDeviceRequest = z.infer<
  typeof ListClientDevicesAssociatedWithCoreDeviceRequestSchema
>

export const ListComponentVersionsRequestSchema = z.object({})

export type ListComponentVersionsRequest = z.infer<typeof ListComponentVersionsRequestSchema>

export const ListComponentsRequestSchema = z.object({})

export type ListComponentsRequest = z.infer<typeof ListComponentsRequestSchema>

export const ListCoreDevicesRequestSchema = z.object({})

export type ListCoreDevicesRequest = z.infer<typeof ListCoreDevicesRequestSchema>

export const ListDeploymentsRequestSchema = z.object({})

export type ListDeploymentsRequest = z.infer<typeof ListDeploymentsRequestSchema>

export const ListEffectiveDeploymentsRequestSchema = z.object({})

export type ListEffectiveDeploymentsRequest = z.infer<typeof ListEffectiveDeploymentsRequestSchema>

export const ListInstalledComponentsRequestSchema = z.object({})

export type ListInstalledComponentsRequest = z.infer<typeof ListInstalledComponentsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ResolveComponentCandidatesRequestSchema = z.object({
  platform: z
    .intersection(
      ComponentPlatformSchema,
      z.any().meta({ description: 'The platform to use to resolve compatible components.' }),
    )
    .exactOptional(),
  componentCandidates: z
    .intersection(
      ComponentCandidateListSchema,
      z.any().meta({ description: 'The list of components to resolve.' }),
    )
    .exactOptional(),
})

export type ResolveComponentCandidatesRequest = z.infer<
  typeof ResolveComponentCandidatesRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateConnectivityInfoRequestSchema = z.object({
  connectivityInfo: z.intersection(
    ConnectivityInfoListSchema,
    z.any().meta({ description: 'The connectivity information for the core device.' }),
  ),
})

export type UpdateConnectivityInfoRequest = z.infer<typeof UpdateConnectivityInfoRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getGreengrassServiceroleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetServiceRoleForAccountResponseSchema,
})

export const putGreengrassServiceroleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    RoleArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
      }),
  }),
  response: AssociateServiceRoleToAccountResponseSchema,
})

export const deleteGreengrassServiceroleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DisassociateServiceRoleFromAccountResponseSchema,
})

export const postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesHandler =
  defineHandler({
    param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      entries: z
        .array(AssociateClientDeviceWithCoreDeviceEntrySchema)
        .min(1)
        .max(100)
        .meta({ description: 'The list of client devices to associate.' })
        .exactOptional(),
    }),
    response: BatchAssociateClientDeviceWithCoreDeviceResponseSchema,
  })

export const postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesHandler =
  defineHandler({
    param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      entries: z
        .array(DisassociateClientDeviceFromCoreDeviceEntrySchema)
        .min(1)
        .max(100)
        .meta({ description: 'The list of client devices to disassociate.' })
        .exactOptional(),
    }),
    response: BatchDisassociateClientDeviceFromCoreDeviceResponseSchema,
  })

export const postGreengrassV2DeploymentsDeploymentIdCancelHandler = defineHandler({
  param: z.object({ deploymentId: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelDeploymentResponseSchema,
})

export const postGreengrassV2CreateComponentVersionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    inlineRecipe: z
      .string()
      .meta({
        description:
          "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
      })
      .exactOptional(),
    lambdaFunction: z
      .object({
        lambdaArn: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
              }),
          )
          .exactOptional(),
        componentName: z
          .intersection(
            ComponentNameStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
              }),
          )
          .exactOptional(),
        componentVersion: z
          .intersection(
            ComponentVersionStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
              }),
          )
          .exactOptional(),
        componentPlatforms: z
          .intersection(
            ComponentPlatformListSchema,
            z.any().meta({ description: 'The platforms that the component version supports.' }),
          )
          .exactOptional(),
        componentDependencies: z
          .intersection(
            ComponentDependencyMapSchema,
            z
              .any()
              .meta({
                description:
                  'The component versions on which this Lambda function component depends.',
              }),
          )
          .exactOptional(),
        componentLambdaParameters: z
          .intersection(
            LambdaExecutionParametersSchema,
            z
              .any()
              .meta({
                description:
                  'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information about an Lambda function to import to create a component.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
      })
      .exactOptional(),
  }),
  response: CreateComponentVersionResponseSchema,
})

export const getGreengrassV2DeploymentsHandler = defineHandler({
  query: z.object({
    targetArn: z
      .string()
      .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)
      .exactOptional(),
    historyFilter: z.enum(['ALL', 'LATEST_ONLY']).exactOptional(),
    parentTargetArn: z
      .string()
      .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDeploymentsResponseSchema,
})

export const postGreengrassV2DeploymentsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    targetArn: z
      .string()
      .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
      }),
    deploymentName: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The name of the deployment.' })
      .exactOptional(),
    components: z
      .record(z.string(), ComponentDeploymentSpecificationSchema)
      .meta({
        description:
          "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
      })
      .exactOptional(),
    iotJobConfiguration: z
      .object({
        jobExecutionsRolloutConfig: z
          .intersection(
            IoTJobExecutionsRolloutConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
              }),
          )
          .exactOptional(),
        abortConfig: z
          .intersection(
            IoTJobAbortConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
              }),
          )
          .exactOptional(),
        timeoutConfig: z
          .intersection(
            IoTJobTimeoutConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains information about an IoT job configuration.' })
      .exactOptional(),
    deploymentPolicies: z
      .object({
        failureHandlingPolicy: z
          .intersection(
            DeploymentFailureHandlingPolicySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
              }),
          )
          .exactOptional(),
        componentUpdatePolicy: z
          .intersection(
            DeploymentComponentUpdatePolicySchema,
            z
              .any()
              .meta({
                description:
                  "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
              }),
          )
          .exactOptional(),
        configurationValidationPolicy: z
          .intersection(
            DeploymentConfigurationValidationPolicySchema,
            z
              .any()
              .meta({
                description:
                  'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Contains information about policies that define how a deployment updates components and handles failure.',
      })
      .exactOptional(),
    parentTargetArn: z
      .string()
      .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
      .meta({
        description:
          'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/^[a-zA-Z0-9-]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
      })
      .exactOptional(),
  }),
  response: CreateDeploymentResponseSchema,
})

export const getGreengrassV2ComponentsArnHandler = defineHandler({
  param: z.object({
    arn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
  }),
  query: z.object({ recipeOutputFormat: z.enum(['JSON', 'YAML']).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetComponentResponseSchema,
})

export const deleteGreengrassV2ComponentsArnHandler = defineHandler({
  param: z.object({
    arn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameHandler = defineHandler({
  param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCoreDeviceResponseSchema,
})

export const deleteGreengrassV2CoreDevicesCoreDeviceThingNameHandler = defineHandler({
  param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getGreengrassV2DeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ deploymentId: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDeploymentResponseSchema,
})

export const deleteGreengrassV2DeploymentsDeploymentIdHandler = defineHandler({
  param: z.object({ deploymentId: z.string().min(1) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getGreengrassV2ComponentsArnMetadataHandler = defineHandler({
  param: z.object({
    arn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeComponentResponseSchema,
})

export const getGreengrassV2ComponentsArnArtifactsArtifactNameHandler = defineHandler({
  param: z.object({
    arn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
    artifactName: z.string().min(1),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetComponentVersionArtifactResponseSchema,
})

export const getGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: z.object({ thingName: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectivityInfoResponseSchema,
})

export const putGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: z.object({ thingName: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ConnectivityInfo: z
      .array(ConnectivityInfoSchema)
      .meta({ description: 'The connectivity information for the core device.' }),
  }),
  response: UpdateConnectivityInfoResponseSchema,
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesHandler =
  defineHandler({
    param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
    query: z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListClientDevicesAssociatedWithCoreDeviceResponseSchema,
  })

export const getGreengrassV2ComponentsArnVersionsHandler = defineHandler({
  param: z.object({
    arn: z.string().regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListComponentVersionsResponseSchema,
})

export const getGreengrassV2ComponentsHandler = defineHandler({
  query: z.object({
    scope: z.enum(['PRIVATE', 'PUBLIC']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListComponentsResponseSchema,
})

export const getGreengrassV2CoreDevicesHandler = defineHandler({
  query: z.object({
    thingGroupArn: z
      .string()
      .regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
      .exactOptional(),
    status: z.enum(['HEALTHY', 'UNHEALTHY']).exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListCoreDevicesResponseSchema,
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsHandler =
  defineHandler({
    param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
    query: z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListEffectiveDeploymentsResponseSchema,
  })

export const getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsHandler =
  defineHandler({
    param: z.object({ coreDeviceThingName: z.string().min(1).max(128) }),
    query: z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      topologyFilter: z.enum(['ALL', 'ROOT']).exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListInstalledComponentsResponseSchema,
  })

export const postGreengrassV2ResolveComponentCandidatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    platform: z
      .object({
        name: z
          .intersection(
            NonEmptyStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
              }),
          )
          .exactOptional(),
        attributes: z
          .intersection(
            PlatformAttributesMapSchema,
            z
              .any()
              .meta({
                description:
                  'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Contains information about a platform that a component supports.' })
      .exactOptional(),
    componentCandidates: z
      .array(ComponentCandidateSchema)
      .meta({ description: 'The list of components to resolve.' })
      .exactOptional(),
  }),
  response: ResolveComponentCandidatesResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(200),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
