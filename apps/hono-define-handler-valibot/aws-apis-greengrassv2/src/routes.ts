import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AssociateServiceRoleToAccountResponseSchema = v.partial(
  v.object({
    associatedAt: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        ),
      ),
    ]),
  }),
)

export type AssociateServiceRoleToAccountResponse = v.InferOutput<
  typeof AssociateServiceRoleToAccountResponseSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const IoTThingNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type IoTThingName = v.InferOutput<typeof IoTThingNameSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const AssociateClientDeviceWithCoreDeviceErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      thingName: v.intersect([
        IoTThingNameSchema,
        v.pipe(v.any(), v.description('The name of the IoT thing whose associate request failed.')),
      ]),
      code: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The error code for the request.')),
      ]),
      message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('A message that provides additional information about the error.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an error that occurs from a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  ),
)

export type AssociateClientDeviceWithCoreDeviceErrorEntry = v.InferOutput<
  typeof AssociateClientDeviceWithCoreDeviceErrorEntrySchema
>

export const AssociateClientDeviceWithCoreDeviceErrorListSchema = v.pipe(
  v.array(AssociateClientDeviceWithCoreDeviceErrorEntrySchema),
  v.maxLength(100),
)

export type AssociateClientDeviceWithCoreDeviceErrorList = v.InferOutput<
  typeof AssociateClientDeviceWithCoreDeviceErrorListSchema
>

export const BatchAssociateClientDeviceWithCoreDeviceResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      AssociateClientDeviceWithCoreDeviceErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to associate.',
        ),
      ),
    ]),
  }),
)

export type BatchAssociateClientDeviceWithCoreDeviceResponse = v.InferOutput<
  typeof BatchAssociateClientDeviceWithCoreDeviceResponseSchema
>

export const AssociateClientDeviceWithCoreDeviceEntrySchema = v.pipe(
  v.object({
    thingName: v.intersect([
      IoTThingNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IoT thing that represents the client device to associate.'),
      ),
    ]),
  }),
  v.description(
    'Contains a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  ),
)

export type AssociateClientDeviceWithCoreDeviceEntry = v.InferOutput<
  typeof AssociateClientDeviceWithCoreDeviceEntrySchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const DisassociateClientDeviceFromCoreDeviceErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      thingName: v.intersect([
        IoTThingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the IoT thing whose disassociate request failed.'),
        ),
      ]),
      code: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The error code for the request.')),
      ]),
      message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('A message that provides additional information about the error.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an error that occurs from a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  ),
)

export type DisassociateClientDeviceFromCoreDeviceErrorEntry = v.InferOutput<
  typeof DisassociateClientDeviceFromCoreDeviceErrorEntrySchema
>

export const DisassociateClientDeviceFromCoreDeviceErrorListSchema = v.pipe(
  v.array(DisassociateClientDeviceFromCoreDeviceErrorEntrySchema),
  v.maxLength(100),
)

export type DisassociateClientDeviceFromCoreDeviceErrorList = v.InferOutput<
  typeof DisassociateClientDeviceFromCoreDeviceErrorListSchema
>

export const BatchDisassociateClientDeviceFromCoreDeviceResponseSchema = v.partial(
  v.object({
    errorEntries: v.intersect([
      DisassociateClientDeviceFromCoreDeviceErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to disassociate.',
        ),
      ),
    ]),
  }),
)

export type BatchDisassociateClientDeviceFromCoreDeviceResponse = v.InferOutput<
  typeof BatchDisassociateClientDeviceFromCoreDeviceResponseSchema
>

export const DisassociateClientDeviceFromCoreDeviceEntrySchema = v.pipe(
  v.object({
    thingName: v.intersect([
      IoTThingNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IoT thing that represents the client device to disassociate.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  ),
)

export type DisassociateClientDeviceFromCoreDeviceEntry = v.InferOutput<
  typeof DisassociateClientDeviceFromCoreDeviceEntrySchema
>

export const CancelDeploymentResponseSchema = v.partial(
  v.object({
    message: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('A message that communicates if the cancel was successful.')),
    ]),
  }),
)

export type CancelDeploymentResponse = v.InferOutput<typeof CancelDeploymentResponseSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ComponentVersionARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
)

export type ComponentVersionARN = v.InferOutput<typeof ComponentVersionARNSchema>

export const ComponentNameStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ComponentNameString = v.InferOutput<typeof ComponentNameStringSchema>

export const ComponentVersionStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ComponentVersionString = v.InferOutput<typeof ComponentVersionStringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CloudComponentStateSchema = v.picklist([
  'REQUESTED',
  'INITIATED',
  'DEPLOYABLE',
  'FAILED',
  'DEPRECATED',
])

export type CloudComponentState = v.InferOutput<typeof CloudComponentStateSchema>

export const StringMapSchema = v.record(v.string(), NonEmptyStringSchema)

export type StringMap = v.InferOutput<typeof StringMapSchema>

export const VendorGuidanceSchema = v.picklist(['ACTIVE', 'DISCONTINUED', 'DELETED'])

export type VendorGuidance = v.InferOutput<typeof VendorGuidanceSchema>

export const CloudComponentStatusSchema = v.pipe(
  v.partial(
    v.object({
      componentState: v.intersect([
        CloudComponentStateSchema,
        v.pipe(v.any(), v.description('The state of the component version.')),
      ]),
      message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message that communicates details, such as errors, about the status of the component version.',
          ),
        ),
      ]),
      errors: v.intersect([
        StringMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "A dictionary of errors that communicate why the component version is in an error state. For example, if IoT Greengrass can't access an artifact for the component version, then <code>errors</code> contains the artifact's URI as a key, and the error message as the value for that key.",
          ),
        ),
      ]),
      vendorGuidance: v.intersect([
        VendorGuidanceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
          ),
        ),
      ]),
      vendorGuidanceMessage: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the status of a component version in the IoT Greengrass service.'),
)

export type CloudComponentStatus = v.InferOutput<typeof CloudComponentStatusSchema>

export const CreateComponentVersionResponseSchema = v.object({
  arn: v.optional(
    v.intersect([
      ComponentVersionARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        ),
      ),
    ]),
  ),
  componentName: v.intersect([
    ComponentNameStringSchema,
    v.pipe(v.any(), v.description('The name of the component.')),
  ]),
  componentVersion: v.intersect([
    ComponentVersionStringSchema,
    v.pipe(v.any(), v.description('The version of the component.')),
  ]),
  creationTimestamp: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The time at which the component was created, expressed in ISO 8601 format.'),
    ),
  ]),
  status: v.intersect([
    CloudComponentStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
      ),
    ),
  ]),
})

export type CreateComponentVersionResponse = v.InferOutput<
  typeof CreateComponentVersionResponseSchema
>

export const PlatformAttributesMapSchema = v.record(v.string(), NonEmptyStringSchema)

export type PlatformAttributesMap = v.InferOutput<typeof PlatformAttributesMapSchema>

export const ComponentPlatformSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
          ),
        ),
      ]),
      attributes: v.intersect([
        PlatformAttributesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a platform that a component supports.'),
)

export type ComponentPlatform = v.InferOutput<typeof ComponentPlatformSchema>

export const ComponentPlatformListSchema = v.array(ComponentPlatformSchema)

export type ComponentPlatformList = v.InferOutput<typeof ComponentPlatformListSchema>

export const ComponentDependencyTypeSchema = v.picklist(['HARD', 'SOFT'])

export type ComponentDependencyType = v.InferOutput<typeof ComponentDependencyTypeSchema>

export const ComponentDependencyRequirementSchema = v.pipe(
  v.partial(
    v.object({
      versionRequirement: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The component version requirement for the component dependency.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
          ),
        ),
      ]),
      dependencyType: v.intersect([
        ComponentDependencyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of this dependency. Choose from the following options:</p> <ul> <li> <p> <code>SOFT</code> – The component doesn't restart if the dependency changes state.</p> </li> <li> <p> <code>HARD</code> – The component restarts if the dependency changes state.</p> </li> </ul> <p>Default: <code>HARD</code> </p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a component dependency for a Lambda function component.',
  ),
)

export type ComponentDependencyRequirement = v.InferOutput<
  typeof ComponentDependencyRequirementSchema
>

export const ComponentDependencyMapSchema = v.record(
  v.string(),
  ComponentDependencyRequirementSchema,
)

export type ComponentDependencyMap = v.InferOutput<typeof ComponentDependencyMapSchema>

export const TopicStringSchema = v.string()

export type TopicString = v.InferOutput<typeof TopicStringSchema>

export const LambdaEventSourceTypeSchema = v.picklist(['PUB_SUB', 'IOT_CORE'])

export type LambdaEventSourceType = v.InferOutput<typeof LambdaEventSourceTypeSchema>

export const LambdaEventSourceSchema = v.pipe(
  v.object({
    topic: v.intersect([
      TopicStringSchema,
      v.pipe(v.any(), v.description('The topic to which to subscribe to receive event messages.')),
    ]),
    type: v.intersect([
      LambdaEventSourceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of event source. Choose from the following options:</p> <ul> <li> <p> <code>PUB_SUB</code> – Subscribe to local publish/subscribe messages. This event source type doesn't support MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> <li> <p> <code>IOT_CORE</code> – Subscribe to Amazon Web Services IoT Core MQTT messages. This event source type supports MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description(
    'Contains information about an event source for an Lambda function. The event source defines the topics on which this Lambda function subscribes to receive messages that run the function.',
  ),
)

export type LambdaEventSource = v.InferOutput<typeof LambdaEventSourceSchema>

export const LambdaEventSourceListSchema = v.array(LambdaEventSourceSchema)

export type LambdaEventSourceList = v.InferOutput<typeof LambdaEventSourceListSchema>

export const OptionalIntegerSchema = v.pipe(v.number(), v.integer())

export type OptionalInteger = v.InferOutput<typeof OptionalIntegerSchema>

export const OptionalBooleanSchema = v.boolean()

export type OptionalBoolean = v.InferOutput<typeof OptionalBooleanSchema>

export const LambdaInputPayloadEncodingTypeSchema = v.picklist(['json', 'binary'])

export type LambdaInputPayloadEncodingType = v.InferOutput<
  typeof LambdaInputPayloadEncodingTypeSchema
>

export const LambdaExecArgSchema = v.string()

export type LambdaExecArg = v.InferOutput<typeof LambdaExecArgSchema>

export const LambdaExecArgsListSchema = v.array(LambdaExecArgSchema)

export type LambdaExecArgsList = v.InferOutput<typeof LambdaExecArgsListSchema>

export const LambdaEnvironmentVariablesSchema = v.record(v.string(), StringSchema)

export type LambdaEnvironmentVariables = v.InferOutput<typeof LambdaEnvironmentVariablesSchema>

export const LambdaIsolationModeSchema = v.picklist(['GreengrassContainer', 'NoContainer'])

export type LambdaIsolationMode = v.InferOutput<typeof LambdaIsolationModeSchema>

export const FileSystemPathSchema = v.string()

export type FileSystemPath = v.InferOutput<typeof FileSystemPathSchema>

export const LambdaFilesystemPermissionSchema = v.picklist(['ro', 'rw'])

export type LambdaFilesystemPermission = v.InferOutput<typeof LambdaFilesystemPermissionSchema>

export const LambdaVolumeMountSchema = v.pipe(
  v.object({
    sourcePath: v.intersect([
      FileSystemPathSchema,
      v.pipe(v.any(), v.description('The path to the physical volume in the file system.')),
    ]),
    destinationPath: v.intersect([
      FileSystemPathSchema,
      v.pipe(v.any(), v.description('The path to the logical volume in the file system.')),
    ]),
    permission: v.optional(
      v.intersect([
        LambdaFilesystemPermissionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The permission to access the volume: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
          ),
        ),
      ]),
    ),
    addGroupOwner: v.optional(
      v.intersect([
        OptionalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether or not to add the IoT Greengrass user group as an owner of the volume.</p> <p>Default: <code>false</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information about a volume that Linux processes in a container can access. When you define a volume, the IoT Greengrass Core software mounts the source files to the destination inside the container.',
  ),
)

export type LambdaVolumeMount = v.InferOutput<typeof LambdaVolumeMountSchema>

export const LambdaVolumeListSchema = v.array(LambdaVolumeMountSchema)

export type LambdaVolumeList = v.InferOutput<typeof LambdaVolumeListSchema>

export const LambdaDeviceMountSchema = v.pipe(
  v.object({
    path: v.intersect([
      FileSystemPathSchema,
      v.pipe(v.any(), v.description('The mount path for the device in the file system.')),
    ]),
    permission: v.optional(
      v.intersect([
        LambdaFilesystemPermissionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The permission to access the device: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
          ),
        ),
      ]),
    ),
    addGroupOwner: v.optional(
      v.intersect([
        OptionalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Whether or not to add the component's system user as an owner of the device.</p> <p>Default: <code>false</code> </p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information about a device that Linux processes in a container can access.',
  ),
)

export type LambdaDeviceMount = v.InferOutput<typeof LambdaDeviceMountSchema>

export const LambdaDeviceListSchema = v.array(LambdaDeviceMountSchema)

export type LambdaDeviceList = v.InferOutput<typeof LambdaDeviceListSchema>

export const LambdaContainerParamsSchema = v.pipe(
  v.partial(
    v.object({
      memorySizeInKB: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The memory size of the container, expressed in kilobytes.</p> <p>Default: <code>16384</code> (16 MB)</p>',
          ),
        ),
      ]),
      mountROSysfs: v.intersect([
        OptionalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Whether or not the container can read information from the device's <code>/sys</code> folder.</p> <p>Default: <code>false</code> </p>",
          ),
        ),
      ]),
      volumes: v.intersect([
        LambdaVolumeListSchema,
        v.pipe(v.any(), v.description('The list of volumes that the container can access.')),
      ]),
      devices: v.intersect([
        LambdaDeviceListSchema,
        v.pipe(v.any(), v.description('The list of system devices that the container can access.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about a container in which Lambda functions run on Greengrass core devices.',
  ),
)

export type LambdaContainerParams = v.InferOutput<typeof LambdaContainerParamsSchema>

export const LambdaLinuxProcessParamsSchema = v.pipe(
  v.partial(
    v.object({
      isolationMode: v.intersect([
        LambdaIsolationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The isolation mode for the process that contains the Lambda function. The process can run in an isolated runtime environment inside the IoT Greengrass container, or as a regular process outside any container.</p> <p>Default: <code>GreengrassContainer</code> </p>',
          ),
        ),
      ]),
      containerParams: v.intersect([
        LambdaContainerParamsSchema,
        v.pipe(
          v.any(),
          v.description('The parameters for the container in which the Lambda function runs.'),
        ),
      ]),
    }),
  ),
  v.description('Contains parameters for a Linux process that contains an Lambda function.'),
)

export type LambdaLinuxProcessParams = v.InferOutput<typeof LambdaLinuxProcessParamsSchema>

export const LambdaExecutionParametersSchema = v.pipe(
  v.partial(
    v.object({
      eventSources: v.intersect([
        LambdaEventSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of event sources to which to subscribe to receive work messages. The Lambda function runs when it receives a message from an event source. You can subscribe this function to local publish/subscribe messages and Amazon Web Services IoT Core MQTT messages.',
          ),
        ),
      ]),
      maxQueueSize: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size of the message queue for the Lambda function component. The IoT Greengrass core stores messages in a FIFO (first-in-first-out) queue until it can run the Lambda function to consume each message.',
          ),
        ),
      ]),
      maxInstancesCount: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of instances that a non-pinned Lambda function can run at the same time.',
          ),
        ),
      ]),
      maxIdleTimeInSeconds: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of time in seconds that a non-pinned Lambda function can idle before the IoT Greengrass Core software stops its process.',
          ),
        ),
      ]),
      timeoutInSeconds: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of time in seconds that the Lambda function can process a work item.',
          ),
        ),
      ]),
      statusTimeoutInSeconds: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interval in seconds at which a pinned (also known as long-lived) Lambda function component sends status updates to the Lambda manager component.',
          ),
        ),
      ]),
      pinned: v.intersect([
        OptionalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether or not the Lambda function is pinned, or long-lived.</p> <ul> <li> <p>A pinned Lambda function starts when IoT Greengrass starts and keeps running in its own container.</p> </li> <li> <p>A non-pinned Lambda function starts only when it receives a work item and exists after it idles for <code>maxIdleTimeInSeconds</code>. If the function has multiple work items, the IoT Greengrass Core software creates multiple instances of the function.</p> </li> </ul> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
      inputPayloadEncodingType: v.intersect([
        LambdaInputPayloadEncodingTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encoding type that the Lambda function supports.</p> <p>Default: <code>json</code> </p>',
          ),
        ),
      ]),
      execArgs: v.intersect([
        LambdaExecArgsListSchema,
        v.pipe(
          v.any(),
          v.description('The list of arguments to pass to the Lambda function when it runs.'),
        ),
      ]),
      environmentVariables: v.intersect([
        LambdaEnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The map of environment variables that are available to the Lambda function when it runs.',
          ),
        ),
      ]),
      linuxProcessParams: v.intersect([
        LambdaLinuxProcessParamsSchema,
        v.pipe(
          v.any(),
          v.description('The parameters for the Linux process that contains the Lambda function.'),
        ),
      ]),
    }),
  ),
  v.description('Contains parameters for a Lambda function that runs on IoT Greengrass.'),
)

export type LambdaExecutionParameters = v.InferOutput<typeof LambdaExecutionParametersSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const RequestAlreadyInProgressExceptionSchema = v.any()

export type RequestAlreadyInProgressException = v.InferOutput<
  typeof RequestAlreadyInProgressExceptionSchema
>

export const IoTJobARNSchema = v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]+:[0-9]+:job\/.+/))

export type IoTJobARN = v.InferOutput<typeof IoTJobARNSchema>

export const CreateDeploymentResponseSchema = v.partial(
  v.object({
    deploymentId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The ID of the deployment.')),
    ]),
    iotJobId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the IoT job that applies the deployment to target devices.'),
      ),
    ]),
    iotJobArn: v.intersect([
      IoTJobARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        ),
      ),
    ]),
  }),
)

export type CreateDeploymentResponse = v.InferOutput<typeof CreateDeploymentResponseSchema>

export const ComponentConfigurationStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(10485760),
)

export type ComponentConfigurationString = v.InferOutput<typeof ComponentConfigurationStringSchema>

export const ComponentConfigurationPathSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type ComponentConfigurationPath = v.InferOutput<typeof ComponentConfigurationPathSchema>

export const ComponentConfigurationPathListSchema = v.array(ComponentConfigurationPathSchema)

export type ComponentConfigurationPathList = v.InferOutput<
  typeof ComponentConfigurationPathListSchema
>

export const ComponentConfigurationUpdateSchema = v.pipe(
  v.partial(
    v.object({
      merge: v.intersect([
        ComponentConfigurationStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A serialized JSON string that contains the configuration object to merge to target devices. The core device merges this configuration with the component's existing configuration. If this is the first time a component deploys on a device, the core device merges this configuration with the component's default configuration. This means that the core device keeps it's existing configuration for keys and values that you don't specify in this object. For more information, see <a href=\"https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#merge-configuration-update\">Merge configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.",
          ),
        ),
      ]),
      reset: v.intersect([
        ComponentConfigurationPathListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of configuration nodes to reset to default values on target devices. Use JSON pointers to specify each node to reset. JSON pointers start with a forward slash (<code>/</code>) and use forward slashes to separate the key for each level in the object. For more information, see the <a href="https://tools.ietf.org/html/rfc6901">JSON pointer specification</a> and <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#reset-configuration-update">Reset configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a deployment\'s update to a component\'s configuration on Greengrass core devices. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  ),
)

export type ComponentConfigurationUpdate = v.InferOutput<typeof ComponentConfigurationUpdateSchema>

export const MemorySchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(9223372036854772000),
)

export type Memory = v.InferOutput<typeof MemorySchema>

export const CPUSchema = v.pipe(v.number(), v.minValue(0))

export type CPU = v.InferOutput<typeof CPUSchema>

export const SystemResourceLimitsSchema = v.pipe(
  v.partial(
    v.object({
      memory: v.intersect([
        MemorySchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum amount of RAM, expressed in kilobytes, that a component's processes can use on the core device.",
          ),
        ),
      ]),
      cpus: v.intersect([
        CPUSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum amount of CPU time that a component's processes can use on the core device. A core device's total CPU time is equivalent to the device's number of CPU cores. For example, on a core device with 4 CPU cores, you can set this value to <code>2</code> to limit the component's processes to 50 percent usage of each CPU core. On a device with 1 CPU core, you can set this value to <code>0.25</code> to limit the component's processes to 25 percent usage of the CPU. If you set this value to a number greater than the number of CPU cores, the IoT Greengrass Core software doesn't limit the component's CPU usage.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about system resource limits that the IoT Greengrass Core software applies to a component\'s processes. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.',
  ),
)

export type SystemResourceLimits = v.InferOutput<typeof SystemResourceLimitsSchema>

export const ComponentRunWithSchema = v.pipe(
  v.partial(
    v.object({
      posixUser: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The POSIX system user and, optionally, group to use to run this component on Linux core devices. The user, and group if specified, must exist on each Linux core device. Specify the user and group separated by a colon (<code>:</code>) in the following format: <code>user:group</code>. The group is optional. If you don\'t specify a group, the IoT Greengrass Core software uses the primary user for the group.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system user and group that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
          ),
        ),
      ]),
      systemResourceLimits: v.intersect([
        SystemResourceLimitsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The system resource limits to apply to this component\'s process on the core device. IoT Greengrass currently supports this feature on only Linux core devices.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system resource limits that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.</p>',
          ),
        ),
      ]),
      windowsUser: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Windows user to use to run this component on Windows core devices. The user must exist on each Windows core device, and its name and password must be in the LocalSystem account\'s Credentials Manager instance.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default Windows user that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information system user and group that the IoT Greengrass Core software uses to run component processes on the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  ),
)

export type ComponentRunWith = v.InferOutput<typeof ComponentRunWithSchema>

export const ComponentDeploymentSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      componentVersion: v.intersect([
        ComponentVersionStringSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      configurationUpdate: v.intersect([
        ComponentConfigurationUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration updates to deploy for the component. You can define <i>reset</i> updates and <i>merge</i> updates. A reset updates the keys that you specify to the default configuration for the component. A merge updates the core device\'s component configuration with the keys and values that you specify. The IoT Greengrass Core software applies reset updates before it applies merge updates. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          ),
        ),
      ]),
      runWith: v.intersect([
        ComponentRunWithSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system user and group that the IoT Greengrass Core software uses to run component processes on the core device. If you omit this parameter, the IoT Greengrass Core software uses the system user and group that you configure for the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a component to deploy.'),
)

export type ComponentDeploymentSpecification = v.InferOutput<
  typeof ComponentDeploymentSpecificationSchema
>

export const IoTJobRolloutBaseRatePerMinuteSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type IoTJobRolloutBaseRatePerMinute = v.InferOutput<
  typeof IoTJobRolloutBaseRatePerMinuteSchema
>

export const IoTJobRolloutIncrementFactorSchema = v.pipe(v.number(), v.minValue(1), v.maxValue(5))

export type IoTJobRolloutIncrementFactor = v.InferOutput<typeof IoTJobRolloutIncrementFactorSchema>

export const IoTJobNumberOfThingsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type IoTJobNumberOfThings = v.InferOutput<typeof IoTJobNumberOfThingsSchema>

export const IoTJobRateIncreaseCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      numberOfNotifiedThings: v.intersect([
        IoTJobNumberOfThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of devices to receive the job notification before the rollout rate increases.',
          ),
        ),
      ]),
      numberOfSucceededThings: v.intersect([
        IoTJobNumberOfThingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of devices to successfully run the configuration job before the rollout rate increases.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about criteria to meet before a job increases its rollout rate. Specify either <code>numberOfNotifiedThings</code> or <code>numberOfSucceededThings</code>.',
  ),
)

export type IoTJobRateIncreaseCriteria = v.InferOutput<typeof IoTJobRateIncreaseCriteriaSchema>

export const IoTJobExponentialRolloutRateSchema = v.pipe(
  v.object({
    baseRatePerMinute: v.intersect([
      IoTJobRolloutBaseRatePerMinuteSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of devices that receive a pending job notification, per minute, when the job starts. This parameter defines the initial rollout rate of the job.',
        ),
      ),
    ]),
    incrementFactor: v.intersect([
      IoTJobRolloutIncrementFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The exponential factor to increase the rollout rate for the job.</p> <p>This parameter supports up to one digit after the decimal (for example, you can specify <code>1.5</code>, but not <code>1.55</code>).</p>',
        ),
      ),
    ]),
    rateIncreaseCriteria: v.intersect([
      IoTJobRateIncreaseCriteriaSchema,
      v.pipe(v.any(), v.description('The criteria to increase the rollout rate for the job.')),
    ]),
  }),
  v.description(
    'Contains information about an exponential rollout rate for a configuration deployment job.',
  ),
)

export type IoTJobExponentialRolloutRate = v.InferOutput<typeof IoTJobExponentialRolloutRateSchema>

export const IoTJobMaxExecutionsPerMinSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type IoTJobMaxExecutionsPerMin = v.InferOutput<typeof IoTJobMaxExecutionsPerMinSchema>

export const IoTJobExecutionsRolloutConfigSchema = v.pipe(
  v.partial(
    v.object({
      exponentialRate: v.intersect([
        IoTJobExponentialRolloutRateSchema,
        v.pipe(v.any(), v.description('The exponential rate to increase the job rollout rate.')),
      ]),
      maximumPerMinute: v.intersect([
        IoTJobMaxExecutionsPerMinSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of devices that receive a pending job notification, per minute.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the rollout configuration for a job. This configuration defines the rate at which the job deploys a configuration to a fleet of target devices.',
  ),
)

export type IoTJobExecutionsRolloutConfig = v.InferOutput<
  typeof IoTJobExecutionsRolloutConfigSchema
>

export const IoTJobExecutionFailureTypeSchema = v.picklist([
  'FAILED',
  'REJECTED',
  'TIMED_OUT',
  'ALL',
])

export type IoTJobExecutionFailureType = v.InferOutput<typeof IoTJobExecutionFailureTypeSchema>

export const IoTJobAbortActionSchema = v.literal('CANCEL')

export type IoTJobAbortAction = v.InferOutput<typeof IoTJobAbortActionSchema>

export const IoTJobAbortThresholdPercentageSchema = v.pipe(v.number(), v.maxValue(100))

export type IoTJobAbortThresholdPercentage = v.InferOutput<
  typeof IoTJobAbortThresholdPercentageSchema
>

export const IoTJobMinimumNumberOfExecutedThingsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
)

export type IoTJobMinimumNumberOfExecutedThings = v.InferOutput<
  typeof IoTJobMinimumNumberOfExecutedThingsSchema
>

export const IoTJobAbortCriteriaSchema = v.pipe(
  v.object({
    failureType: v.intersect([
      IoTJobExecutionFailureTypeSchema,
      v.pipe(v.any(), v.description('The type of job deployment failure that can cancel a job.')),
    ]),
    action: v.intersect([
      IoTJobAbortActionSchema,
      v.pipe(v.any(), v.description('The action to perform when the criteria are met.')),
    ]),
    thresholdPercentage: v.intersect([
      IoTJobAbortThresholdPercentageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The minimum percentage of <code>failureType</code> failures that occur before the job can cancel.</p> <p>This parameter supports up to two digits after the decimal (for example, you can specify <code>10.9</code> or <code>10.99</code>, but not <code>10.999</code>).</p>',
        ),
      ),
    ]),
    minNumberOfExecutedThings: v.intersect([
      IoTJobMinimumNumberOfExecutedThingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of things that receive the configuration before the job can cancel.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Contains criteria that define when and how to cancel a job.</p> <p>The deployment stops if the following conditions are true:</p> <ol> <li> <p>The number of things that receive the deployment exceeds the <code>minNumberOfExecutedThings</code>.</p> </li> <li> <p>The percentage of failures with type <code>failureType</code> exceeds the <code>thresholdPercentage</code>.</p> </li> </ol>',
  ),
)

export type IoTJobAbortCriteria = v.InferOutput<typeof IoTJobAbortCriteriaSchema>

export const IoTJobAbortCriteriaListSchema = v.pipe(
  v.array(IoTJobAbortCriteriaSchema),
  v.minLength(1),
)

export type IoTJobAbortCriteriaList = v.InferOutput<typeof IoTJobAbortCriteriaListSchema>

export const IoTJobAbortConfigSchema = v.pipe(
  v.object({
    criteriaList: v.intersect([
      IoTJobAbortCriteriaListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of criteria that define when and how to cancel the configuration deployment.',
        ),
      ),
    ]),
  }),
  v.description(
    'Contains a list of criteria that define when and how to cancel a configuration deployment.',
  ),
)

export type IoTJobAbortConfig = v.InferOutput<typeof IoTJobAbortConfigSchema>

export const IoTJobInProgressTimeoutInMinutesSchema = v.pipe(v.number(), v.integer())

export type IoTJobInProgressTimeoutInMinutes = v.InferOutput<
  typeof IoTJobInProgressTimeoutInMinutesSchema
>

export const IoTJobTimeoutConfigSchema = v.pipe(
  v.partial(
    v.object({
      inProgressTimeoutInMinutes: v.intersect([
        IoTJobInProgressTimeoutInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of time, in minutes, that devices have to complete the job. The timer starts when the job status is set to <code>IN_PROGRESS</code>. If the job status doesn't change to a terminal state before the time expires, then the job status is set to <code>TIMED_OUT</code>.</p> <p>The timeout interval must be between 1 minute and 7 days (10080 minutes).</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the timeout configuration for a job.'),
)

export type IoTJobTimeoutConfig = v.InferOutput<typeof IoTJobTimeoutConfigSchema>

export const DeploymentFailureHandlingPolicySchema = v.picklist(['ROLLBACK', 'DO_NOTHING'])

export type DeploymentFailureHandlingPolicy = v.InferOutput<
  typeof DeploymentFailureHandlingPolicySchema
>

export const DeploymentComponentUpdatePolicyActionSchema = v.picklist([
  'NOTIFY_COMPONENTS',
  'SKIP_NOTIFY_COMPONENTS',
])

export type DeploymentComponentUpdatePolicyAction = v.InferOutput<
  typeof DeploymentComponentUpdatePolicyActionSchema
>

export const DeploymentComponentUpdatePolicySchema = v.pipe(
  v.partial(
    v.object({
      timeoutInSeconds: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of time in seconds that each component on a device has to report that it's safe to update. If the component waits for longer than this timeout, then the deployment proceeds on the device.</p> <p>Default: <code>60</code> </p>",
          ),
        ),
      ]),
      action: v.intersect([
        DeploymentComponentUpdatePolicyActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether or not to notify components and wait for components to become safe to update. Choose from the following options:</p> <ul> <li> <p> <code>NOTIFY_COMPONENTS</code> – The deployment notifies each component before it stops and updates that component. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetocomponentupdates">SubscribeToComponentUpdates</a> IPC operation to receive these notifications. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-defercomponentupdate">DeferComponentUpdate</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> </li> <li> <p> <code>SKIP_NOTIFY_COMPONENTS</code> – The deployment doesn\'t notify components or wait for them to be safe to update.</p> </li> </ul> <p>Default: <code>NOTIFY_COMPONENTS</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Contains information about a deployment's policy that defines when components are safe to update.</p> <p>Each component on a device can report whether or not it's ready to update. After a component and its dependencies are ready, they can apply the update in the deployment. You can configure whether or not the deployment notifies components of an update and waits for a response. You specify the amount of time each component has to respond to the update notification.</p>",
  ),
)

export type DeploymentComponentUpdatePolicy = v.InferOutput<
  typeof DeploymentComponentUpdatePolicySchema
>

export const DeploymentConfigurationValidationPolicySchema = v.pipe(
  v.partial(
    v.object({
      timeoutInSeconds: v.intersect([
        OptionalIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time in seconds that a component can validate its configuration updates. If the validation time exceeds this timeout, then the deployment proceeds for the device.</p> <p>Default: <code>30</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about how long a component on a core device can validate its configuration updates before it times out. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetovalidateconfigurationupdates">SubscribeToValidateConfigurationUpdates</a> IPC operation to receive notifications when a deployment specifies a configuration update. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-sendconfigurationvalidityreport">SendConfigurationValidityReport</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  ),
)

export type DeploymentConfigurationValidationPolicy = v.InferOutput<
  typeof DeploymentConfigurationValidationPolicySchema
>

export const PublisherStringSchema = v.string()

export type PublisherString = v.InferOutput<typeof PublisherStringSchema>

export const DescriptionStringSchema = v.string()

export type DescriptionString = v.InferOutput<typeof DescriptionStringSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeComponentResponseSchema = v.partial(
  v.object({
    arn: v.intersect([
      ComponentVersionARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        ),
      ),
    ]),
    componentName: v.intersect([
      ComponentNameStringSchema,
      v.pipe(v.any(), v.description('The name of the component.')),
    ]),
    componentVersion: v.intersect([
      ComponentVersionStringSchema,
      v.pipe(v.any(), v.description('The version of the component.')),
    ]),
    creationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time at which the component was created, expressed in ISO 8601 format.'),
      ),
    ]),
    publisher: v.intersect([
      PublisherStringSchema,
      v.pipe(v.any(), v.description('The publisher of the component version.')),
    ]),
    description: v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The description of the component version.')),
    ]),
    status: v.intersect([
      CloudComponentStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
        ),
      ),
    ]),
    platforms: v.intersect([
      ComponentPlatformListSchema,
      v.pipe(v.any(), v.description('The platforms that the component version supports.')),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type DescribeComponentResponse = v.InferOutput<typeof DescribeComponentResponseSchema>

export const DisassociateServiceRoleFromAccountResponseSchema = v.partial(
  v.object({
    disassociatedAt: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time when the service role was disassociated from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        ),
      ),
    ]),
  }),
)

export type DisassociateServiceRoleFromAccountResponse = v.InferOutput<
  typeof DisassociateServiceRoleFromAccountResponseSchema
>

export const RecipeOutputFormatSchema = v.picklist(['JSON', 'YAML'])

export type RecipeOutputFormat = v.InferOutput<typeof RecipeOutputFormatSchema>

export const RecipeBlobSchema = v.string()

export type RecipeBlob = v.InferOutput<typeof RecipeBlobSchema>

export const GetComponentResponseSchema = v.object({
  recipeOutputFormat: v.intersect([
    RecipeOutputFormatSchema,
    v.pipe(v.any(), v.description('The format of the recipe.')),
  ]),
  recipe: v.intersect([
    RecipeBlobSchema,
    v.pipe(v.any(), v.description('The recipe of the component version.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
  ),
})

export type GetComponentResponse = v.InferOutput<typeof GetComponentResponseSchema>

export const GetComponentVersionArtifactResponseSchema = v.object({
  preSignedUrl: v.intersect([
    NonEmptyStringSchema,
    v.pipe(v.any(), v.description('The URL of the artifact.')),
  ]),
})

export type GetComponentVersionArtifactResponse = v.InferOutput<
  typeof GetComponentVersionArtifactResponseSchema
>

export const PortNumberIntSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type PortNumberInt = v.InferOutput<typeof PortNumberIntSchema>

export const ConnectivityInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('An ID for the connectivity information.')),
      ]),
      hostAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address or DNS address where client devices can connect to an MQTT broker on the Greengrass core device.',
          ),
        ),
      ]),
      portNumber: v.intersect([
        PortNumberIntSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port where the MQTT broker operates on the core device. This port is typically 8883, which is the default port for the MQTT broker component that runs on core devices.',
          ),
        ),
      ]),
      metadata: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional metadata to provide to client devices that connect to this core device.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about an endpoint and port where client devices can connect to an MQTT broker on a Greengrass core device.',
  ),
)

export type ConnectivityInfo = v.InferOutput<typeof ConnectivityInfoSchema>

export const ConnectivityInfoListSchema = v.array(ConnectivityInfoSchema)

export type ConnectivityInfoList = v.InferOutput<typeof ConnectivityInfoListSchema>

export const GetConnectivityInfoResponseSchema = v.partial(
  v.object({
    connectivityInfo: v.intersect([
      ConnectivityInfoListSchema,
      v.pipe(v.any(), v.description('The connectivity information for the core device.')),
    ]),
    message: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A message about the connectivity information request.')),
    ]),
  }),
)

export type GetConnectivityInfoResponse = v.InferOutput<typeof GetConnectivityInfoResponseSchema>

export const CoreDeviceThingNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CoreDeviceThingName = v.InferOutput<typeof CoreDeviceThingNameSchema>

export const GGCVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type GGCVersion = v.InferOutput<typeof GGCVersionSchema>

export const CoreDevicePlatformStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type CoreDevicePlatformString = v.InferOutput<typeof CoreDevicePlatformStringSchema>

export const CoreDeviceArchitectureStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type CoreDeviceArchitectureString = v.InferOutput<typeof CoreDeviceArchitectureStringSchema>

export const CoreDeviceStatusSchema = v.picklist(['HEALTHY', 'UNHEALTHY'])

export type CoreDeviceStatus = v.InferOutput<typeof CoreDeviceStatusSchema>

export const GetCoreDeviceResponseSchema = v.partial(
  v.object({
    coreDeviceThingName: v.intersect([
      CoreDeviceThingNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the core device. This is also the name of the IoT thing.'),
      ),
    ]),
    coreVersion: v.intersect([
      GGCVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the IoT Greengrass Core software that the core device runs. This version is equivalent to the version of the Greengrass nucleus component that runs on the core device. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
    platform: v.intersect([
      CoreDevicePlatformStringSchema,
      v.pipe(v.any(), v.description('The operating system platform that the core device runs.')),
    ]),
    architecture: v.intersect([
      CoreDeviceArchitectureStringSchema,
      v.pipe(v.any(), v.description('The computer architecture of the core device.')),
    ]),
    status: v.intersect([
      CoreDeviceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of the core device. The core device status can be:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
        ),
      ),
    ]),
    lastStatusUpdateTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time at which the core device's status last updated, expressed in ISO 8601 format.",
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type GetCoreDeviceResponse = v.InferOutput<typeof GetCoreDeviceResponseSchema>

export const TargetARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/),
)

export type TargetARN = v.InferOutput<typeof TargetARNSchema>

export const NullableStringSchema = v.string()

export type NullableString = v.InferOutput<typeof NullableStringSchema>

export const DeploymentStatusSchema = v.picklist([
  'ACTIVE',
  'COMPLETED',
  'CANCELED',
  'FAILED',
  'INACTIVE',
])

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const ComponentDeploymentSpecificationsSchema = v.record(
  v.string(),
  ComponentDeploymentSpecificationSchema,
)

export type ComponentDeploymentSpecifications = v.InferOutput<
  typeof ComponentDeploymentSpecificationsSchema
>

export const DeploymentPoliciesSchema = v.pipe(
  v.partial(
    v.object({
      failureHandlingPolicy: v.intersect([
        DeploymentFailureHandlingPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
          ),
        ),
      ]),
      componentUpdatePolicy: v.intersect([
        DeploymentComponentUpdatePolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
          ),
        ),
      ]),
      configurationValidationPolicy: v.intersect([
        DeploymentConfigurationValidationPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about policies that define how a deployment updates components and handles failure.',
  ),
)

export type DeploymentPolicies = v.InferOutput<typeof DeploymentPoliciesSchema>

export const DeploymentIoTJobConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      jobExecutionsRolloutConfig: v.intersect([
        IoTJobExecutionsRolloutConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
          ),
        ),
      ]),
      abortConfig: v.intersect([
        IoTJobAbortConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
          ),
        ),
      ]),
      timeoutConfig: v.intersect([
        IoTJobTimeoutConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an IoT job configuration.'),
)

export type DeploymentIoTJobConfiguration = v.InferOutput<
  typeof DeploymentIoTJobConfigurationSchema
>

export const IsLatestForTargetSchema = v.boolean()

export type IsLatestForTarget = v.InferOutput<typeof IsLatestForTargetSchema>

export const ThingGroupARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/),
)

export type ThingGroupARN = v.InferOutput<typeof ThingGroupARNSchema>

export const GetDeploymentResponseSchema = v.partial(
  v.object({
    targetArn: v.intersect([
      TargetARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The revision number of the deployment.')),
    ]),
    deploymentId: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The ID of the deployment.')),
    ]),
    deploymentName: v.intersect([
      NullableStringSchema,
      v.pipe(v.any(), v.description('The name of the deployment.')),
    ]),
    deploymentStatus: v.intersect([
      DeploymentStatusSchema,
      v.pipe(v.any(), v.description('The status of the deployment.')),
    ]),
    iotJobId: v.intersect([
      NullableStringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the IoT job that applies the deployment to target devices.'),
      ),
    ]),
    iotJobArn: v.intersect([
      IoTJobARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        ),
      ),
    ]),
    components: v.intersect([
      ComponentDeploymentSpecificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        ),
      ),
    ]),
    deploymentPolicies: v.intersect([
      DeploymentPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
        ),
      ),
    ]),
    iotJobConfiguration: v.intersect([
      DeploymentIoTJobConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
        ),
      ),
    ]),
    creationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time at which the deployment was created, expressed in ISO 8601 format.',
        ),
      ),
    ]),
    isLatestForTarget: v.intersect([
      IsLatestForTargetSchema,
      v.pipe(
        v.any(),
        v.description('Whether or not the deployment is the latest revision for its target.'),
      ),
    ]),
    parentTargetArn: v.intersect([
      ThingGroupARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type GetDeploymentResponse = v.InferOutput<typeof GetDeploymentResponseSchema>

export const GetServiceRoleForAccountResponseSchema = v.partial(
  v.object({
    associatedAt: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the service role that is associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        ),
      ),
    ]),
  }),
)

export type GetServiceRoleForAccountResponse = v.InferOutput<
  typeof GetServiceRoleForAccountResponseSchema
>

export const AssociatedClientDeviceSchema = v.pipe(
  v.partial(
    v.object({
      thingName: v.intersect([
        IoTThingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the IoT thing that represents the associated client device.'),
        ),
      ]),
      associationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the client device was associated, expressed in ISO 8601 format.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a client device that is associated to a core device for cloud discovery.',
  ),
)

export type AssociatedClientDevice = v.InferOutput<typeof AssociatedClientDeviceSchema>

export const AssociatedClientDeviceListSchema = v.pipe(
  v.array(AssociatedClientDeviceSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type AssociatedClientDeviceList = v.InferOutput<typeof AssociatedClientDeviceListSchema>

export const NextTokenStringSchema = v.string()

export type NextTokenString = v.InferOutput<typeof NextTokenStringSchema>

export const ListClientDevicesAssociatedWithCoreDeviceResponseSchema = v.partial(
  v.object({
    associatedClientDevices: v.intersect([
      AssociatedClientDeviceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that describes the client devices that are associated with the core device.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListClientDevicesAssociatedWithCoreDeviceResponse = v.InferOutput<
  typeof ListClientDevicesAssociatedWithCoreDeviceResponseSchema
>

export const ComponentVersionListItemSchema = v.pipe(
  v.partial(
    v.object({
      componentName: v.intersect([
        ComponentNameStringSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      componentVersion: v.intersect([
        ComponentVersionStringSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      arn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a component version in a list.'),
)

export type ComponentVersionListItem = v.InferOutput<typeof ComponentVersionListItemSchema>

export const ComponentVersionListSchema = v.array(ComponentVersionListItemSchema)

export type ComponentVersionList = v.InferOutput<typeof ComponentVersionListSchema>

export const ListComponentVersionsResponseSchema = v.partial(
  v.object({
    componentVersions: v.intersect([
      ComponentVersionListSchema,
      v.pipe(v.any(), v.description('A list of versions that exist for the component.')),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListComponentVersionsResponse = v.InferOutput<
  typeof ListComponentVersionsResponseSchema
>

export const ComponentARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
)

export type ComponentARN = v.InferOutput<typeof ComponentARNSchema>

export const ComponentLatestVersionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ComponentVersionARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          ),
        ),
      ]),
      componentVersion: v.intersect([
        ComponentVersionStringSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      creationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the component was created, expressed in ISO 8601 format.',
          ),
        ),
      ]),
      description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the component version.')),
      ]),
      publisher: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The publisher of the component version.')),
      ]),
      platforms: v.intersect([
        ComponentPlatformListSchema,
        v.pipe(v.any(), v.description('The platforms that the component version supports.')),
      ]),
    }),
  ),
  v.description('Contains information about the latest version of a component.'),
)

export type ComponentLatestVersion = v.InferOutput<typeof ComponentLatestVersionSchema>

export const ComponentSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ComponentARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          ),
        ),
      ]),
      componentName: v.intersect([
        ComponentNameStringSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      latestVersion: v.intersect([
        ComponentLatestVersionSchema,
        v.pipe(v.any(), v.description('The latest version of the component and its details.')),
      ]),
    }),
  ),
  v.description('Contains information about a component.'),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const ComponentListSchema = v.array(ComponentSchema)

export type ComponentList = v.InferOutput<typeof ComponentListSchema>

export const ListComponentsResponseSchema = v.partial(
  v.object({
    components: v.intersect([
      ComponentListSchema,
      v.pipe(v.any(), v.description('A list that summarizes each component.')),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListComponentsResponse = v.InferOutput<typeof ListComponentsResponseSchema>

export const CoreDeviceSchema = v.pipe(
  v.partial(
    v.object({
      coreDeviceThingName: v.intersect([
        CoreDeviceThingNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the core device. This is also the name of the IoT thing.'),
        ),
      ]),
      status: v.intersect([
        CoreDeviceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the core device. Core devices can have the following statuses:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
          ),
        ),
      ]),
      lastStatusUpdateTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The time at which the core device's status last updated, expressed in ISO 8601 format.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a Greengrass core device, which is an IoT thing that runs the IoT Greengrass Core software.',
  ),
)

export type CoreDevice = v.InferOutput<typeof CoreDeviceSchema>

export const CoreDevicesListSchema = v.array(CoreDeviceSchema)

export type CoreDevicesList = v.InferOutput<typeof CoreDevicesListSchema>

export const ListCoreDevicesResponseSchema = v.partial(
  v.object({
    coreDevices: v.intersect([
      CoreDevicesListSchema,
      v.pipe(v.any(), v.description('A list that summarizes each core device.')),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListCoreDevicesResponse = v.InferOutput<typeof ListCoreDevicesResponseSchema>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      targetArn: v.intersect([
        TargetARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The revision number of the deployment.')),
      ]),
      deploymentId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The ID of the deployment.')),
      ]),
      deploymentName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the deployment.')),
      ]),
      creationTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the deployment was created, expressed in ISO 8601 format.',
          ),
        ),
      ]),
      deploymentStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(v.any(), v.description('The status of the deployment.')),
      ]),
      isLatestForTarget: v.intersect([
        IsLatestForTargetSchema,
        v.pipe(
          v.any(),
          v.description('Whether or not the deployment is the latest revision for its target.'),
        ),
      ]),
      parentTargetArn: v.intersect([
        ThingGroupARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a deployment.'),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentListSchema = v.array(DeploymentSchema)

export type DeploymentList = v.InferOutput<typeof DeploymentListSchema>

export const ListDeploymentsResponseSchema = v.partial(
  v.object({
    deployments: v.intersect([
      DeploymentListSchema,
      v.pipe(v.any(), v.description('A list that summarizes each deployment.')),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListDeploymentsResponse = v.InferOutput<typeof ListDeploymentsResponseSchema>

export const DeploymentIDSchema = v.string()

export type DeploymentID = v.InferOutput<typeof DeploymentIDSchema>

export const DeploymentNameSchema = v.string()

export type DeploymentName = v.InferOutput<typeof DeploymentNameSchema>

export const IoTJobIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type IoTJobId = v.InferOutput<typeof IoTJobIdSchema>

export const DescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const EffectiveDeploymentExecutionStatusSchema = v.picklist([
  'IN_PROGRESS',
  'QUEUED',
  'FAILED',
  'COMPLETED',
  'TIMED_OUT',
  'CANCELED',
  'REJECTED',
  'SUCCEEDED',
])

export type EffectiveDeploymentExecutionStatus = v.InferOutput<
  typeof EffectiveDeploymentExecutionStatusSchema
>

export const ReasonSchema = v.string()

export type Reason = v.InferOutput<typeof ReasonSchema>

export const EffectiveDeploymentErrorCodeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EffectiveDeploymentErrorCode = v.InferOutput<typeof EffectiveDeploymentErrorCodeSchema>

export const EffectiveDeploymentErrorStackSchema = v.array(EffectiveDeploymentErrorCodeSchema)

export type EffectiveDeploymentErrorStack = v.InferOutput<
  typeof EffectiveDeploymentErrorStackSchema
>

export const EffectiveDeploymentErrorTypeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type EffectiveDeploymentErrorType = v.InferOutput<typeof EffectiveDeploymentErrorTypeSchema>

export const EffectiveDeploymentErrorTypeListSchema = v.array(EffectiveDeploymentErrorTypeSchema)

export type EffectiveDeploymentErrorTypeList = v.InferOutput<
  typeof EffectiveDeploymentErrorTypeListSchema
>

export const EffectiveDeploymentStatusDetailsSchema = v.pipe(
  v.partial(
    v.object({
      errorStack: v.intersect([
        EffectiveDeploymentErrorStackSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains an ordered list of short error codes that range from the most generic error to the most specific one. The error codes describe the reason for failure whenever the <code>coreDeviceExecutionStatus</code> is in a failed state. The response will be an empty list if there is no error.',
          ),
        ),
      ]),
      errorTypes: v.intersect([
        EffectiveDeploymentErrorTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains tags which describe the error. You can use the error types to classify errors to assist with remediating the failure. The response will be an empty list if there is no error.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains all error-related information for the deployment record. The status details will be null if the deployment is in a success state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>errorStack</code> and <code>errorTypes</code> response. This field will not be returned for earlier Greengrass nucleus versions.</p> </note>',
  ),
)

export type EffectiveDeploymentStatusDetails = v.InferOutput<
  typeof EffectiveDeploymentStatusDetailsSchema
>

export const EffectiveDeploymentSchema = v.pipe(
  v.object({
    deploymentId: v.intersect([
      DeploymentIDSchema,
      v.pipe(v.any(), v.description('The ID of the deployment.')),
    ]),
    deploymentName: v.intersect([
      DeploymentNameSchema,
      v.pipe(v.any(), v.description('The name of the deployment.')),
    ]),
    iotJobId: v.optional(
      v.intersect([
        IoTJobIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the IoT job that applies the deployment to target devices.'),
        ),
      ]),
    ),
    iotJobArn: v.optional(
      v.intersect([
        IoTJobARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
          ),
        ),
      ]),
    ),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the deployment job.')),
      ]),
    ),
    targetArn: v.intersect([
      TargetARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
        ),
      ),
    ]),
    coreDeviceExecutionStatus: v.intersect([
      EffectiveDeploymentExecutionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the deployment job on the Greengrass core device.</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The deployment job is running.</p> </li> <li> <p> <code>QUEUED</code> – The deployment job is in the job queue and waiting to run.</p> </li> <li> <p> <code>FAILED</code> – The deployment failed. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>COMPLETED</code> – The deployment to an IoT thing was completed successfully.</p> </li> <li> <p> <code>TIMED_OUT</code> – The deployment didn't complete in the allotted time. </p> </li> <li> <p> <code>CANCELED</code> – The deployment was canceled by the user.</p> </li> <li> <p> <code>REJECTED</code> – The deployment was rejected. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>SUCCEEDED</code> – The deployment to an IoT thing group was completed successfully.</p> </li> </ul>",
        ),
      ),
    ]),
    reason: v.optional(
      v.intersect([
        ReasonSchema,
        v.pipe(v.any(), v.description('The reason code for the update, if the job was updated.')),
      ]),
    ),
    creationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time at which the deployment was created, expressed in ISO 8601 format.',
        ),
      ),
    ]),
    modifiedTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time at which the deployment job was last modified, expressed in ISO 8601 format.',
        ),
      ),
    ]),
    statusDetails: v.optional(
      v.intersect([
        EffectiveDeploymentStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status details that explain why a deployment has an error. This response will be null if the deployment is in a success state.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains information about a deployment job that IoT Greengrass sends to a Greengrass core device.',
  ),
)

export type EffectiveDeployment = v.InferOutput<typeof EffectiveDeploymentSchema>

export const EffectiveDeploymentsListSchema = v.array(EffectiveDeploymentSchema)

export type EffectiveDeploymentsList = v.InferOutput<typeof EffectiveDeploymentsListSchema>

export const ListEffectiveDeploymentsResponseSchema = v.partial(
  v.object({
    effectiveDeployments: v.intersect([
      EffectiveDeploymentsListSchema,
      v.pipe(v.any(), v.description('A list that summarizes each deployment on the core device.')),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListEffectiveDeploymentsResponse = v.InferOutput<
  typeof ListEffectiveDeploymentsResponseSchema
>

export const InstalledComponentLifecycleStateSchema = v.picklist([
  'NEW',
  'INSTALLED',
  'STARTING',
  'RUNNING',
  'STOPPING',
  'ERRORED',
  'BROKEN',
  'FINISHED',
])

export type InstalledComponentLifecycleState = v.InferOutput<
  typeof InstalledComponentLifecycleStateSchema
>

export const LifecycleStateDetailsSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type LifecycleStateDetails = v.InferOutput<typeof LifecycleStateDetailsSchema>

export const IsRootSchema = v.boolean()

export type IsRoot = v.InferOutput<typeof IsRootSchema>

export const InstalledComponentLifecycleStatusCodeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type InstalledComponentLifecycleStatusCode = v.InferOutput<
  typeof InstalledComponentLifecycleStatusCodeSchema
>

export const InstalledComponentLifecycleStatusCodeListSchema = v.array(
  InstalledComponentLifecycleStatusCodeSchema,
)

export type InstalledComponentLifecycleStatusCodeList = v.InferOutput<
  typeof InstalledComponentLifecycleStatusCodeListSchema
>

export const InstalledComponentSchema = v.pipe(
  v.partial(
    v.object({
      componentName: v.intersect([
        ComponentNameStringSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      componentVersion: v.intersect([
        ComponentVersionStringSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      lifecycleState: v.intersect([
        InstalledComponentLifecycleStateSchema,
        v.pipe(v.any(), v.description('The lifecycle state of the component.')),
      ]),
      lifecycleStateDetails: v.intersect([
        LifecycleStateDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A detailed response about the lifecycle state of the component that explains the reason why a component has an error or is broken.',
          ),
        ),
      ]),
      isRoot: v.intersect([
        IsRootSchema,
        v.pipe(v.any(), v.description('Whether or not the component is a root component.')),
      ]),
      lastStatusChangeTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of how current the data is.</p> <p>This response is based off of component state changes. The status reflects component disruptions and deployments. If a component only sees a configuration update during a deployment, it might not undergo a state change and this status would not be updated.</p>',
          ),
        ),
      ]),
      lastReportedTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The last time the Greengrass core device sent a message containing a component's state to the Amazon Web Services Cloud.</p> <p>A component does not need to see a state change for this field to update.</p>",
          ),
        ),
      ]),
      lastInstallationSource: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The most recent deployment source that brought the component to the Greengrass core device. For a thing group deployment or thing deployment, the source will be the The ID of the deployment. and for local deployments it will be <code>LOCAL</code>.</p> <note> <p>Any deployment will attempt to reinstall currently broken components on the device, which will update the last installation source.</p> </note>',
          ),
        ),
      ]),
      lifecycleStatusCodes: v.intersect([
        InstalledComponentLifecycleStatusCodeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status codes that indicate the reason for failure whenever the <code>lifecycleState</code> has an error or is in a broken state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lifecycleStatusCodes</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a component on a Greengrass core device.'),
)

export type InstalledComponent = v.InferOutput<typeof InstalledComponentSchema>

export const InstalledComponentListSchema = v.array(InstalledComponentSchema)

export type InstalledComponentList = v.InferOutput<typeof InstalledComponentListSchema>

export const ListInstalledComponentsResponseSchema = v.partial(
  v.object({
    installedComponents: v.intersect([
      InstalledComponentListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list that summarizes each component on the core device.</p> <note> <p>Greengrass nucleus v2.7.0 or later is required to get an accurate <code>lastStatusChangeTimestamp</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lastInstallationSource</code> and <code>lastReportedTimestamp</code> response. This response can be inaccurate or null in earlier Greengrass nucleus versions.</p> </note>',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results.',
        ),
      ),
    ]),
  }),
)

export type ListInstalledComponentsResponse = v.InferOutput<
  typeof ListInstalledComponentsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResolvedComponentVersionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        ComponentVersionARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
          ),
        ),
      ]),
      componentName: v.intersect([
        ComponentNameStringSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      componentVersion: v.intersect([
        ComponentVersionStringSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      recipe: v.intersect([
        RecipeBlobSchema,
        v.pipe(v.any(), v.description('The recipe of the component version.')),
      ]),
      vendorGuidance: v.intersect([
        VendorGuidanceSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
          ),
        ),
      ]),
      message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a component version that is compatible to run on a Greengrass core device.',
  ),
)

export type ResolvedComponentVersion = v.InferOutput<typeof ResolvedComponentVersionSchema>

export const ResolvedComponentVersionsListSchema = v.array(ResolvedComponentVersionSchema)

export type ResolvedComponentVersionsList = v.InferOutput<
  typeof ResolvedComponentVersionsListSchema
>

export const ResolveComponentCandidatesResponseSchema = v.partial(
  v.object({
    resolvedComponentVersions: v.intersect([
      ResolvedComponentVersionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of components that meet the requirements that you specify in the request. This list includes each component's recipe that you can use to install the component.",
        ),
      ),
    ]),
  }),
)

export type ResolveComponentCandidatesResponse = v.InferOutput<
  typeof ResolveComponentCandidatesResponseSchema
>

export const ComponentVersionRequirementMapSchema = v.record(v.string(), NonEmptyStringSchema)

export type ComponentVersionRequirementMap = v.InferOutput<
  typeof ComponentVersionRequirementMapSchema
>

export const ComponentCandidateSchema = v.pipe(
  v.partial(
    v.object({
      componentName: v.intersect([
        ComponentNameStringSchema,
        v.pipe(v.any(), v.description('The name of the component.')),
      ]),
      componentVersion: v.intersect([
        ComponentVersionStringSchema,
        v.pipe(v.any(), v.description('The version of the component.')),
      ]),
      versionRequirements: v.intersect([
        ComponentVersionRequirementMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version requirements for the component\'s dependencies. Greengrass core devices get the version requirements from component recipes.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about a component that is a candidate to deploy to a Greengrass core device.',
  ),
)

export type ComponentCandidate = v.InferOutput<typeof ComponentCandidateSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateConnectivityInfoResponseSchema = v.partial(
  v.object({
    version: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The new version of the connectivity information for the core device.'),
      ),
    ]),
    message: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A message about the connectivity information update request.'),
      ),
    ]),
  }),
)

export type UpdateConnectivityInfoResponse = v.InferOutput<
  typeof UpdateConnectivityInfoResponseSchema
>

export const AssociateClientDeviceWithCoreDeviceEntryListSchema = v.pipe(
  v.array(AssociateClientDeviceWithCoreDeviceEntrySchema),
  v.minLength(1),
  v.maxLength(100),
)

export type AssociateClientDeviceWithCoreDeviceEntryList = v.InferOutput<
  typeof AssociateClientDeviceWithCoreDeviceEntryListSchema
>

export const AssociateServiceRoleToAccountRequestSchema = v.object({
  roleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
      ),
    ),
  ]),
})

export type AssociateServiceRoleToAccountRequest = v.InferOutput<
  typeof AssociateServiceRoleToAccountRequestSchema
>

export const BatchAssociateClientDeviceWithCoreDeviceRequestSchema = v.partial(
  v.object({
    entries: v.intersect([
      AssociateClientDeviceWithCoreDeviceEntryListSchema,
      v.pipe(v.any(), v.description('The list of client devices to associate.')),
    ]),
  }),
)

export type BatchAssociateClientDeviceWithCoreDeviceRequest = v.InferOutput<
  typeof BatchAssociateClientDeviceWithCoreDeviceRequestSchema
>

export const DisassociateClientDeviceFromCoreDeviceEntryListSchema = v.pipe(
  v.array(DisassociateClientDeviceFromCoreDeviceEntrySchema),
  v.minLength(1),
  v.maxLength(100),
)

export type DisassociateClientDeviceFromCoreDeviceEntryList = v.InferOutput<
  typeof DisassociateClientDeviceFromCoreDeviceEntryListSchema
>

export const BatchDisassociateClientDeviceFromCoreDeviceRequestSchema = v.partial(
  v.object({
    entries: v.intersect([
      DisassociateClientDeviceFromCoreDeviceEntryListSchema,
      v.pipe(v.any(), v.description('The list of client devices to disassociate.')),
    ]),
  }),
)

export type BatchDisassociateClientDeviceFromCoreDeviceRequest = v.InferOutput<
  typeof BatchDisassociateClientDeviceFromCoreDeviceRequestSchema
>

export const CancelDeploymentRequestSchema = v.partial(v.object({}))

export type CancelDeploymentRequest = v.InferOutput<typeof CancelDeploymentRequestSchema>

export const ClientTokenStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientTokenString = v.InferOutput<typeof ClientTokenStringSchema>

export const ComponentCandidateListSchema = v.array(ComponentCandidateSchema)

export type ComponentCandidateList = v.InferOutput<typeof ComponentCandidateListSchema>

export const ComponentVisibilityScopeSchema = v.picklist(['PRIVATE', 'PUBLIC'])

export type ComponentVisibilityScope = v.InferOutput<typeof ComponentVisibilityScopeSchema>

export const LambdaFunctionRecipeSourceSchema = v.pipe(
  v.object({
    lambdaArn: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
        ),
      ),
    ]),
    componentName: v.optional(
      v.intersect([
        ComponentNameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
          ),
        ),
      ]),
    ),
    componentVersion: v.optional(
      v.intersect([
        ComponentVersionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
          ),
        ),
      ]),
    ),
    componentPlatforms: v.optional(
      v.intersect([
        ComponentPlatformListSchema,
        v.pipe(v.any(), v.description('The platforms that the component version supports.')),
      ]),
    ),
    componentDependencies: v.optional(
      v.intersect([
        ComponentDependencyMapSchema,
        v.pipe(
          v.any(),
          v.description('The component versions on which this Lambda function component depends.'),
        ),
      ]),
    ),
    componentLambdaParameters: v.optional(
      v.intersect([
        LambdaExecutionParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information about an Lambda function to import to create a component.'),
)

export type LambdaFunctionRecipeSource = v.InferOutput<typeof LambdaFunctionRecipeSourceSchema>

export const CreateComponentVersionRequestSchema = v.partial(
  v.object({
    inlineRecipe: v.intersect([
      RecipeBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
        ),
      ),
    ]),
    lambdaFunction: v.intersect([
      LambdaFunctionRecipeSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameters to create a component from a Lambda function.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>',
        ),
      ),
    ]),
    tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
    clientToken: v.intersect([
      ClientTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        ),
      ),
    ]),
  }),
)

export type CreateComponentVersionRequest = v.InferOutput<
  typeof CreateComponentVersionRequestSchema
>

export const DeploymentNameStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeploymentNameString = v.InferOutput<typeof DeploymentNameStringSchema>

export const CreateDeploymentRequestSchema = v.object({
  targetArn: v.intersect([
    TargetARNSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
      ),
    ),
  ]),
  deploymentName: v.optional(
    v.intersect([
      DeploymentNameStringSchema,
      v.pipe(v.any(), v.description('The name of the deployment.')),
    ]),
  ),
  components: v.optional(
    v.intersect([
      ComponentDeploymentSpecificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        ),
      ),
    ]),
  ),
  iotJobConfiguration: v.optional(
    v.intersect([
      DeploymentIoTJobConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
        ),
      ),
    ]),
  ),
  deploymentPolicies: v.optional(
    v.intersect([
      DeploymentPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
        ),
      ),
    ]),
  ),
  parentTargetArn: v.optional(
    v.intersect([
      ThingGroupARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        ),
      ),
    ]),
  ),
})

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const DefaultMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type DefaultMaxResults = v.InferOutput<typeof DefaultMaxResultsSchema>

export const DeleteComponentRequestSchema = v.partial(v.object({}))

export type DeleteComponentRequest = v.InferOutput<typeof DeleteComponentRequestSchema>

export const DeleteCoreDeviceRequestSchema = v.partial(v.object({}))

export type DeleteCoreDeviceRequest = v.InferOutput<typeof DeleteCoreDeviceRequestSchema>

export const DeleteDeploymentRequestSchema = v.partial(v.object({}))

export type DeleteDeploymentRequest = v.InferOutput<typeof DeleteDeploymentRequestSchema>

export const DeploymentHistoryFilterSchema = v.picklist(['ALL', 'LATEST_ONLY'])

export type DeploymentHistoryFilter = v.InferOutput<typeof DeploymentHistoryFilterSchema>

export const DescribeComponentRequestSchema = v.partial(v.object({}))

export type DescribeComponentRequest = v.InferOutput<typeof DescribeComponentRequestSchema>

export const DisassociateServiceRoleFromAccountRequestSchema = v.partial(v.object({}))

export type DisassociateServiceRoleFromAccountRequest = v.InferOutput<
  typeof DisassociateServiceRoleFromAccountRequestSchema
>

export const GenericV2ARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
)

export type GenericV2ARN = v.InferOutput<typeof GenericV2ARNSchema>

export const GetComponentRequestSchema = v.partial(v.object({}))

export type GetComponentRequest = v.InferOutput<typeof GetComponentRequestSchema>

export const GetComponentVersionArtifactRequestSchema = v.partial(v.object({}))

export type GetComponentVersionArtifactRequest = v.InferOutput<
  typeof GetComponentVersionArtifactRequestSchema
>

export const GetConnectivityInfoRequestSchema = v.partial(v.object({}))

export type GetConnectivityInfoRequest = v.InferOutput<typeof GetConnectivityInfoRequestSchema>

export const GetCoreDeviceRequestSchema = v.partial(v.object({}))

export type GetCoreDeviceRequest = v.InferOutput<typeof GetCoreDeviceRequestSchema>

export const GetDeploymentRequestSchema = v.partial(v.object({}))

export type GetDeploymentRequest = v.InferOutput<typeof GetDeploymentRequestSchema>

export const GetServiceRoleForAccountRequestSchema = v.partial(v.object({}))

export type GetServiceRoleForAccountRequest = v.InferOutput<
  typeof GetServiceRoleForAccountRequestSchema
>

export const InstalledComponentTopologyFilterSchema = v.picklist(['ALL', 'ROOT'])

export type InstalledComponentTopologyFilter = v.InferOutput<
  typeof InstalledComponentTopologyFilterSchema
>

export const ListClientDevicesAssociatedWithCoreDeviceRequestSchema = v.partial(v.object({}))

export type ListClientDevicesAssociatedWithCoreDeviceRequest = v.InferOutput<
  typeof ListClientDevicesAssociatedWithCoreDeviceRequestSchema
>

export const ListComponentVersionsRequestSchema = v.partial(v.object({}))

export type ListComponentVersionsRequest = v.InferOutput<typeof ListComponentVersionsRequestSchema>

export const ListComponentsRequestSchema = v.partial(v.object({}))

export type ListComponentsRequest = v.InferOutput<typeof ListComponentsRequestSchema>

export const ListCoreDevicesRequestSchema = v.partial(v.object({}))

export type ListCoreDevicesRequest = v.InferOutput<typeof ListCoreDevicesRequestSchema>

export const ListDeploymentsRequestSchema = v.partial(v.object({}))

export type ListDeploymentsRequest = v.InferOutput<typeof ListDeploymentsRequestSchema>

export const ListEffectiveDeploymentsRequestSchema = v.partial(v.object({}))

export type ListEffectiveDeploymentsRequest = v.InferOutput<
  typeof ListEffectiveDeploymentsRequestSchema
>

export const ListInstalledComponentsRequestSchema = v.partial(v.object({}))

export type ListInstalledComponentsRequest = v.InferOutput<
  typeof ListInstalledComponentsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ResolveComponentCandidatesRequestSchema = v.partial(
  v.object({
    platform: v.intersect([
      ComponentPlatformSchema,
      v.pipe(v.any(), v.description('The platform to use to resolve compatible components.')),
    ]),
    componentCandidates: v.intersect([
      ComponentCandidateListSchema,
      v.pipe(v.any(), v.description('The list of components to resolve.')),
    ]),
  }),
)

export type ResolveComponentCandidatesRequest = v.InferOutput<
  typeof ResolveComponentCandidatesRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateConnectivityInfoRequestSchema = v.object({
  connectivityInfo: v.intersect([
    ConnectivityInfoListSchema,
    v.pipe(v.any(), v.description('The connectivity information for the core device.')),
  ]),
})

export type UpdateConnectivityInfoRequest = v.InferOutput<
  typeof UpdateConnectivityInfoRequestSchema
>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getGreengrassServiceroleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetServiceRoleForAccountResponseSchema,
})

export const putGreengrassServiceroleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    RoleArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
      ),
    ),
  }),
  response: AssociateServiceRoleToAccountResponseSchema,
})

export const deleteGreengrassServiceroleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DisassociateServiceRoleFromAccountResponseSchema,
})

export const postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesHandler =
  defineHandler({
    param: v.object({
      coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.partial(
      v.object({
        entries: v.pipe(
          v.pipe(
            v.array(AssociateClientDeviceWithCoreDeviceEntrySchema),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description('The list of client devices to associate.'),
        ),
      }),
    ),
    response: BatchAssociateClientDeviceWithCoreDeviceResponseSchema,
  })

export const postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesHandler =
  defineHandler({
    param: v.object({
      coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    json: v.partial(
      v.object({
        entries: v.pipe(
          v.pipe(
            v.array(DisassociateClientDeviceFromCoreDeviceEntrySchema),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description('The list of client devices to disassociate.'),
        ),
      }),
    ),
    response: BatchDisassociateClientDeviceFromCoreDeviceResponseSchema,
  })

export const postGreengrassV2DeploymentsDeploymentIdCancelHandler = defineHandler({
  param: v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: CancelDeploymentResponseSchema,
})

export const postGreengrassV2CreateComponentVersionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      inlineRecipe: v.pipe(
        v.string(),
        v.description(
          "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
        ),
      ),
      lambdaFunction: v.pipe(
        v.partial(
          v.object({
            lambdaArn: v.intersect([
              NonEmptyStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
                ),
              ),
            ]),
            componentName: v.intersect([
              ComponentNameStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
                ),
              ),
            ]),
            componentVersion: v.intersect([
              ComponentVersionStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
                ),
              ),
            ]),
            componentPlatforms: v.intersect([
              ComponentPlatformListSchema,
              v.pipe(v.any(), v.description('The platforms that the component version supports.')),
            ]),
            componentDependencies: v.intersect([
              ComponentDependencyMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The component versions on which this Lambda function component depends.',
                ),
              ),
            ]),
            componentLambdaParameters: v.intersect([
              LambdaExecutionParametersSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains information about an Lambda function to import to create a component.',
        ),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        ),
      ),
    }),
  ),
  response: CreateComponentVersionResponseSchema,
})

export const getGreengrassV2DeploymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      targetArn: v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)),
      historyFilter: v.picklist(['ALL', 'LATEST_ONLY']),
      parentTargetArn: v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListDeploymentsResponseSchema,
})

export const postGreengrassV2DeploymentsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    targetArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)),
      v.description(
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
      ),
    ),
    deploymentName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The name of the deployment.'),
      ),
    ),
    components: v.optional(
      v.pipe(
        v.record(v.string(), ComponentDeploymentSpecificationSchema),
        v.description(
          "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        ),
      ),
    ),
    iotJobConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            jobExecutionsRolloutConfig: v.intersect([
              IoTJobExecutionsRolloutConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
                ),
              ),
            ]),
            abortConfig: v.intersect([
              IoTJobAbortConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
                ),
              ),
            ]),
            timeoutConfig: v.intersect([
              IoTJobTimeoutConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Contains information about an IoT job configuration.'),
      ),
    ),
    deploymentPolicies: v.optional(
      v.pipe(
        v.partial(
          v.object({
            failureHandlingPolicy: v.intersect([
              DeploymentFailureHandlingPolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
                ),
              ),
            ]),
            componentUpdatePolicy: v.intersect([
              DeploymentComponentUpdatePolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
                ),
              ),
            ]),
            configurationValidationPolicy: v.intersect([
              DeploymentConfigurationValidationPolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Contains information about policies that define how a deployment updates components and handles failure.',
        ),
      ),
    ),
    parentTargetArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
        v.description(
          'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        ),
      ),
    ),
  }),
  response: CreateDeploymentResponseSchema,
})

export const getGreengrassV2ComponentsArnHandler = defineHandler({
  param: v.object({
    arn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
    ),
  }),
  query: v.partial(v.object({ recipeOutputFormat: v.picklist(['JSON', 'YAML']) })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetComponentResponseSchema,
})

export const deleteGreengrassV2ComponentsArnHandler = defineHandler({
  param: v.object({
    arn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameHandler = defineHandler({
  param: v.object({
    coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetCoreDeviceResponseSchema,
})

export const deleteGreengrassV2CoreDevicesCoreDeviceThingNameHandler = defineHandler({
  param: v.object({
    coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getGreengrassV2DeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetDeploymentResponseSchema,
})

export const deleteGreengrassV2DeploymentsDeploymentIdHandler = defineHandler({
  param: v.object({ deploymentId: v.pipe(v.string(), v.minCodePoints(1)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getGreengrassV2ComponentsArnMetadataHandler = defineHandler({
  param: v.object({
    arn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeComponentResponseSchema,
})

export const getGreengrassV2ComponentsArnArtifactsArtifactNameHandler = defineHandler({
  param: v.object({
    arn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/),
    ),
    artifactName: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetComponentVersionArtifactResponseSchema,
})

export const getGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: v.object({ thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetConnectivityInfoResponseSchema,
})

export const putGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: v.object({ thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ConnectivityInfo: v.pipe(
      v.array(ConnectivityInfoSchema),
      v.description('The connectivity information for the core device.'),
    ),
  }),
  response: UpdateConnectivityInfoResponseSchema,
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesHandler =
  defineHandler({
    param: v.object({
      coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    }),
    query: v.partial(
      v.object({
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        nextToken: v.string(),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ListClientDevicesAssociatedWithCoreDeviceResponseSchema,
  })

export const getGreengrassV2ComponentsArnVersionsHandler = defineHandler({
  param: v.object({
    arn: v.pipe(v.string(), v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/)),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListComponentVersionsResponseSchema,
})

export const getGreengrassV2ComponentsHandler = defineHandler({
  query: v.partial(
    v.object({
      scope: v.picklist(['PRIVATE', 'PUBLIC']),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListComponentsResponseSchema,
})

export const getGreengrassV2CoreDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      thingGroupArn: v.pipe(v.string(), v.regex(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)),
      status: v.picklist(['HEALTHY', 'UNHEALTHY']),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListCoreDevicesResponseSchema,
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsHandler =
  defineHandler({
    param: v.object({
      coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    }),
    query: v.partial(
      v.object({
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        nextToken: v.string(),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ListEffectiveDeploymentsResponseSchema,
  })

export const getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsHandler =
  defineHandler({
    param: v.object({
      coreDeviceThingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    }),
    query: v.partial(
      v.object({
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        nextToken: v.string(),
        topologyFilter: v.picklist(['ALL', 'ROOT']),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ListInstalledComponentsResponseSchema,
  })

export const postGreengrassV2ResolveComponentCandidatesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      platform: v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              NonEmptyStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
                ),
              ),
            ]),
            attributes: v.intersect([
              PlatformAttributesMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Contains information about a platform that a component supports.'),
      ),
      componentCandidates: v.pipe(
        v.array(ComponentCandidateSchema),
        v.description('The list of components to resolve.'),
      ),
    }),
  ),
  response: ResolveComponentCandidatesResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(200),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
