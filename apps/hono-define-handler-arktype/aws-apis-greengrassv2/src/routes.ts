import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AssociateServiceRoleToAccountResponseSchema = type({
  'associatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
    ),
  ),
})

export type AssociateServiceRoleToAccountResponse =
  typeof AssociateServiceRoleToAccountResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const IoTThingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IoTThingName = typeof IoTThingNameSchema.infer

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const AssociateClientDeviceWithCoreDeviceErrorEntrySchema = type({
  'thingName?': type(IoTThingNameSchema).and(
    type('unknown').describe('The name of the IoT thing whose associate request failed.'),
  ),
  'code?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The error code for the request.'),
  ),
  'message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A message that provides additional information about the error.'),
  ),
}).describe(
  'Contains an error that occurs from a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
)

export type AssociateClientDeviceWithCoreDeviceErrorEntry =
  typeof AssociateClientDeviceWithCoreDeviceErrorEntrySchema.infer

export const AssociateClientDeviceWithCoreDeviceErrorListSchema = type(
  type(AssociateClientDeviceWithCoreDeviceErrorEntrySchema).array(),
).and(type('unknown[] <= 100'))

export type AssociateClientDeviceWithCoreDeviceErrorList =
  typeof AssociateClientDeviceWithCoreDeviceErrorListSchema.infer

export const BatchAssociateClientDeviceWithCoreDeviceResponseSchema = type({
  'errorEntries?': type(AssociateClientDeviceWithCoreDeviceErrorListSchema).and(
    type('unknown').describe(
      'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to associate.',
    ),
  ),
})

export type BatchAssociateClientDeviceWithCoreDeviceResponse =
  typeof BatchAssociateClientDeviceWithCoreDeviceResponseSchema.infer

export const AssociateClientDeviceWithCoreDeviceEntrySchema = type({
  thingName: type(IoTThingNameSchema).and(
    type('unknown').describe(
      'The name of the IoT thing that represents the client device to associate.',
    ),
  ),
}).describe(
  'Contains a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
)

export type AssociateClientDeviceWithCoreDeviceEntry =
  typeof AssociateClientDeviceWithCoreDeviceEntrySchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const DisassociateClientDeviceFromCoreDeviceErrorEntrySchema = type({
  'thingName?': type(IoTThingNameSchema).and(
    type('unknown').describe('The name of the IoT thing whose disassociate request failed.'),
  ),
  'code?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The error code for the request.'),
  ),
  'message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A message that provides additional information about the error.'),
  ),
}).describe(
  'Contains an error that occurs from a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
)

export type DisassociateClientDeviceFromCoreDeviceErrorEntry =
  typeof DisassociateClientDeviceFromCoreDeviceErrorEntrySchema.infer

export const DisassociateClientDeviceFromCoreDeviceErrorListSchema = type(
  type(DisassociateClientDeviceFromCoreDeviceErrorEntrySchema).array(),
).and(type('unknown[] <= 100'))

export type DisassociateClientDeviceFromCoreDeviceErrorList =
  typeof DisassociateClientDeviceFromCoreDeviceErrorListSchema.infer

export const BatchDisassociateClientDeviceFromCoreDeviceResponseSchema = type({
  'errorEntries?': type(DisassociateClientDeviceFromCoreDeviceErrorListSchema).and(
    type('unknown').describe(
      'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to disassociate.',
    ),
  ),
})

export type BatchDisassociateClientDeviceFromCoreDeviceResponse =
  typeof BatchDisassociateClientDeviceFromCoreDeviceResponseSchema.infer

export const DisassociateClientDeviceFromCoreDeviceEntrySchema = type({
  thingName: type(IoTThingNameSchema).and(
    type('unknown').describe(
      'The name of the IoT thing that represents the client device to disassociate.',
    ),
  ),
}).describe(
  'Contains a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
)

export type DisassociateClientDeviceFromCoreDeviceEntry =
  typeof DisassociateClientDeviceFromCoreDeviceEntrySchema.infer

export const CancelDeploymentResponseSchema = type({
  'message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('A message that communicates if the cancel was successful.'),
  ),
})

export type CancelDeploymentResponse = typeof CancelDeploymentResponseSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ComponentVersionARNSchema = type('string').and(
  /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
)

export type ComponentVersionARN = typeof ComponentVersionARNSchema.infer

export const ComponentNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ComponentNameString = typeof ComponentNameStringSchema.infer

export const ComponentVersionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ComponentVersionString = typeof ComponentVersionStringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const CloudComponentStateSchema = type(
  "'REQUESTED' | 'INITIATED' | 'DEPLOYABLE' | 'FAILED' | 'DEPRECATED'",
)

export type CloudComponentState = typeof CloudComponentStateSchema.infer

export const StringMapSchema = type({ '[string]': NonEmptyStringSchema })

export type StringMap = typeof StringMapSchema.infer

export const VendorGuidanceSchema = type("'ACTIVE' | 'DISCONTINUED' | 'DELETED'")

export type VendorGuidance = typeof VendorGuidanceSchema.infer

export const CloudComponentStatusSchema = type({
  'componentState?': type(CloudComponentStateSchema).and(
    type('unknown').describe('The state of the component version.'),
  ),
  'message?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A message that communicates details, such as errors, about the status of the component version.',
    ),
  ),
  'errors?': type(StringMapSchema).and(
    type('unknown').describe(
      "A dictionary of errors that communicate why the component version is in an error state. For example, if IoT Greengrass can't access an artifact for the component version, then <code>errors</code> contains the artifact's URI as a key, and the error message as the value for that key.",
    ),
  ),
  'vendorGuidance?': type(VendorGuidanceSchema).and(
    type('unknown').describe(
      "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
    ),
  ),
  'vendorGuidanceMessage?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
    ),
  ),
}).describe('Contains the status of a component version in the IoT Greengrass service.')

export type CloudComponentStatus = typeof CloudComponentStatusSchema.infer

export const CreateComponentVersionResponseSchema = type({
  'arn?': type(ComponentVersionARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
    ),
  ),
  componentName: type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  componentVersion: type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  creationTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the component was created, expressed in ISO 8601 format.',
    ),
  ),
  status: type(CloudComponentStatusSchema).and(
    type('unknown').describe(
      'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
    ),
  ),
})

export type CreateComponentVersionResponse = typeof CreateComponentVersionResponseSchema.infer

export const PlatformAttributesMapSchema = type({ '[string]': NonEmptyStringSchema })

export type PlatformAttributesMap = typeof PlatformAttributesMapSchema.infer

export const ComponentPlatformSchema = type({
  'name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
    ),
  ),
  'attributes?': type(PlatformAttributesMapSchema).and(
    type('unknown').describe(
      'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
}).describe('Contains information about a platform that a component supports.')

export type ComponentPlatform = typeof ComponentPlatformSchema.infer

export const ComponentPlatformListSchema = type(ComponentPlatformSchema).array()

export type ComponentPlatformList = typeof ComponentPlatformListSchema.infer

export const ComponentDependencyTypeSchema = type("'HARD' | 'SOFT'")

export type ComponentDependencyType = typeof ComponentDependencyTypeSchema.infer

export const ComponentDependencyRequirementSchema = type({
  'versionRequirement?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The component version requirement for the component dependency.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
    ),
  ),
  'dependencyType?': type(ComponentDependencyTypeSchema).and(
    type('unknown').describe(
      "<p>The type of this dependency. Choose from the following options:</p> <ul> <li> <p> <code>SOFT</code> – The component doesn't restart if the dependency changes state.</p> </li> <li> <p> <code>HARD</code> – The component restarts if the dependency changes state.</p> </li> </ul> <p>Default: <code>HARD</code> </p>",
    ),
  ),
}).describe('Contains information about a component dependency for a Lambda function component.')

export type ComponentDependencyRequirement = typeof ComponentDependencyRequirementSchema.infer

export const ComponentDependencyMapSchema = type({
  '[string]': ComponentDependencyRequirementSchema,
})

export type ComponentDependencyMap = typeof ComponentDependencyMapSchema.infer

export const TopicStringSchema = type('string')

export type TopicString = typeof TopicStringSchema.infer

export const LambdaEventSourceTypeSchema = type("'PUB_SUB' | 'IOT_CORE'")

export type LambdaEventSourceType = typeof LambdaEventSourceTypeSchema.infer

export const LambdaEventSourceSchema = type({
  topic: type(TopicStringSchema).and(
    type('unknown').describe('The topic to which to subscribe to receive event messages.'),
  ),
  type: type(LambdaEventSourceTypeSchema).and(
    type('unknown').describe(
      "<p>The type of event source. Choose from the following options:</p> <ul> <li> <p> <code>PUB_SUB</code> – Subscribe to local publish/subscribe messages. This event source type doesn't support MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> <li> <p> <code>IOT_CORE</code> – Subscribe to Amazon Web Services IoT Core MQTT messages. This event source type supports MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> </ul>",
    ),
  ),
}).describe(
  'Contains information about an event source for an Lambda function. The event source defines the topics on which this Lambda function subscribes to receive messages that run the function.',
)

export type LambdaEventSource = typeof LambdaEventSourceSchema.infer

export const LambdaEventSourceListSchema = type(LambdaEventSourceSchema).array()

export type LambdaEventSourceList = typeof LambdaEventSourceListSchema.infer

export const OptionalIntegerSchema = type('number.integer')

export type OptionalInteger = typeof OptionalIntegerSchema.infer

export const OptionalBooleanSchema = type('boolean')

export type OptionalBoolean = typeof OptionalBooleanSchema.infer

export const LambdaInputPayloadEncodingTypeSchema = type("'json' | 'binary'")

export type LambdaInputPayloadEncodingType = typeof LambdaInputPayloadEncodingTypeSchema.infer

export const LambdaExecArgSchema = type('string')

export type LambdaExecArg = typeof LambdaExecArgSchema.infer

export const LambdaExecArgsListSchema = type(LambdaExecArgSchema).array()

export type LambdaExecArgsList = typeof LambdaExecArgsListSchema.infer

export const LambdaEnvironmentVariablesSchema = type({ '[string]': StringSchema })

export type LambdaEnvironmentVariables = typeof LambdaEnvironmentVariablesSchema.infer

export const LambdaIsolationModeSchema = type("'GreengrassContainer' | 'NoContainer'")

export type LambdaIsolationMode = typeof LambdaIsolationModeSchema.infer

export const FileSystemPathSchema = type('string')

export type FileSystemPath = typeof FileSystemPathSchema.infer

export const LambdaFilesystemPermissionSchema = type("'ro' | 'rw'")

export type LambdaFilesystemPermission = typeof LambdaFilesystemPermissionSchema.infer

export const LambdaVolumeMountSchema = type({
  sourcePath: type(FileSystemPathSchema).and(
    type('unknown').describe('The path to the physical volume in the file system.'),
  ),
  destinationPath: type(FileSystemPathSchema).and(
    type('unknown').describe('The path to the logical volume in the file system.'),
  ),
  'permission?': type(LambdaFilesystemPermissionSchema).and(
    type('unknown').describe(
      '<p>The permission to access the volume: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
    ),
  ),
  'addGroupOwner?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      '<p>Whether or not to add the IoT Greengrass user group as an owner of the volume.</p> <p>Default: <code>false</code> </p>',
    ),
  ),
}).describe(
  'Contains information about a volume that Linux processes in a container can access. When you define a volume, the IoT Greengrass Core software mounts the source files to the destination inside the container.',
)

export type LambdaVolumeMount = typeof LambdaVolumeMountSchema.infer

export const LambdaVolumeListSchema = type(LambdaVolumeMountSchema).array()

export type LambdaVolumeList = typeof LambdaVolumeListSchema.infer

export const LambdaDeviceMountSchema = type({
  path: type(FileSystemPathSchema).and(
    type('unknown').describe('The mount path for the device in the file system.'),
  ),
  'permission?': type(LambdaFilesystemPermissionSchema).and(
    type('unknown').describe(
      '<p>The permission to access the device: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
    ),
  ),
  'addGroupOwner?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      "<p>Whether or not to add the component's system user as an owner of the device.</p> <p>Default: <code>false</code> </p>",
    ),
  ),
}).describe('Contains information about a device that Linux processes in a container can access.')

export type LambdaDeviceMount = typeof LambdaDeviceMountSchema.infer

export const LambdaDeviceListSchema = type(LambdaDeviceMountSchema).array()

export type LambdaDeviceList = typeof LambdaDeviceListSchema.infer

export const LambdaContainerParamsSchema = type({
  'memorySizeInKB?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      '<p>The memory size of the container, expressed in kilobytes.</p> <p>Default: <code>16384</code> (16 MB)</p>',
    ),
  ),
  'mountROSysfs?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      "<p>Whether or not the container can read information from the device's <code>/sys</code> folder.</p> <p>Default: <code>false</code> </p>",
    ),
  ),
  'volumes?': type(LambdaVolumeListSchema).and(
    type('unknown').describe('The list of volumes that the container can access.'),
  ),
  'devices?': type(LambdaDeviceListSchema).and(
    type('unknown').describe('The list of system devices that the container can access.'),
  ),
}).describe(
  'Contains information about a container in which Lambda functions run on Greengrass core devices.',
)

export type LambdaContainerParams = typeof LambdaContainerParamsSchema.infer

export const LambdaLinuxProcessParamsSchema = type({
  'isolationMode?': type(LambdaIsolationModeSchema).and(
    type('unknown').describe(
      '<p>The isolation mode for the process that contains the Lambda function. The process can run in an isolated runtime environment inside the IoT Greengrass container, or as a regular process outside any container.</p> <p>Default: <code>GreengrassContainer</code> </p>',
    ),
  ),
  'containerParams?': type(LambdaContainerParamsSchema).and(
    type('unknown').describe('The parameters for the container in which the Lambda function runs.'),
  ),
}).describe('Contains parameters for a Linux process that contains an Lambda function.')

export type LambdaLinuxProcessParams = typeof LambdaLinuxProcessParamsSchema.infer

export const LambdaExecutionParametersSchema = type({
  'eventSources?': type(LambdaEventSourceListSchema).and(
    type('unknown').describe(
      'The list of event sources to which to subscribe to receive work messages. The Lambda function runs when it receives a message from an event source. You can subscribe this function to local publish/subscribe messages and Amazon Web Services IoT Core MQTT messages.',
    ),
  ),
  'maxQueueSize?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      'The maximum size of the message queue for the Lambda function component. The IoT Greengrass core stores messages in a FIFO (first-in-first-out) queue until it can run the Lambda function to consume each message.',
    ),
  ),
  'maxInstancesCount?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of instances that a non-pinned Lambda function can run at the same time.',
    ),
  ),
  'maxIdleTimeInSeconds?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      'The maximum amount of time in seconds that a non-pinned Lambda function can idle before the IoT Greengrass Core software stops its process.',
    ),
  ),
  'timeoutInSeconds?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      'The maximum amount of time in seconds that the Lambda function can process a work item.',
    ),
  ),
  'statusTimeoutInSeconds?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      'The interval in seconds at which a pinned (also known as long-lived) Lambda function component sends status updates to the Lambda manager component.',
    ),
  ),
  'pinned?': type(OptionalBooleanSchema).and(
    type('unknown').describe(
      '<p>Whether or not the Lambda function is pinned, or long-lived.</p> <ul> <li> <p>A pinned Lambda function starts when IoT Greengrass starts and keeps running in its own container.</p> </li> <li> <p>A non-pinned Lambda function starts only when it receives a work item and exists after it idles for <code>maxIdleTimeInSeconds</code>. If the function has multiple work items, the IoT Greengrass Core software creates multiple instances of the function.</p> </li> </ul> <p>Default: <code>true</code> </p>',
    ),
  ),
  'inputPayloadEncodingType?': type(LambdaInputPayloadEncodingTypeSchema).and(
    type('unknown').describe(
      '<p>The encoding type that the Lambda function supports.</p> <p>Default: <code>json</code> </p>',
    ),
  ),
  'execArgs?': type(LambdaExecArgsListSchema).and(
    type('unknown').describe('The list of arguments to pass to the Lambda function when it runs.'),
  ),
  'environmentVariables?': type(LambdaEnvironmentVariablesSchema).and(
    type('unknown').describe(
      'The map of environment variables that are available to the Lambda function when it runs.',
    ),
  ),
  'linuxProcessParams?': type(LambdaLinuxProcessParamsSchema).and(
    type('unknown').describe(
      'The parameters for the Linux process that contains the Lambda function.',
    ),
  ),
}).describe('Contains parameters for a Lambda function that runs on IoT Greengrass.')

export type LambdaExecutionParameters = typeof LambdaExecutionParametersSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const RequestAlreadyInProgressExceptionSchema = type('unknown')

export type RequestAlreadyInProgressException = typeof RequestAlreadyInProgressExceptionSchema.infer

export const IoTJobARNSchema = type('string').and(/arn:[^:]*:iot:[^:]+:[0-9]+:job\/.+/)

export type IoTJobARN = typeof IoTJobARNSchema.infer

export const CreateDeploymentResponseSchema = type({
  'deploymentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the deployment.'),
  ),
  'iotJobId?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The ID of the IoT job that applies the deployment to target devices.',
    ),
  ),
  'iotJobArn?': type(IoTJobARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
    ),
  ),
})

export type CreateDeploymentResponse = typeof CreateDeploymentResponseSchema.infer

export const ComponentConfigurationStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10485760 || ctx.mustBe('at most 10485760 characters'))

export type ComponentConfigurationString = typeof ComponentConfigurationStringSchema.infer

export const ComponentConfigurationPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ComponentConfigurationPath = typeof ComponentConfigurationPathSchema.infer

export const ComponentConfigurationPathListSchema = type(ComponentConfigurationPathSchema).array()

export type ComponentConfigurationPathList = typeof ComponentConfigurationPathListSchema.infer

export const ComponentConfigurationUpdateSchema = type({
  'merge?': type(ComponentConfigurationStringSchema).and(
    type('unknown').describe(
      "A serialized JSON string that contains the configuration object to merge to target devices. The core device merges this configuration with the component's existing configuration. If this is the first time a component deploys on a device, the core device merges this configuration with the component's default configuration. This means that the core device keeps it's existing configuration for keys and values that you don't specify in this object. For more information, see <a href=\"https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#merge-configuration-update\">Merge configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.",
    ),
  ),
  'reset?': type(ComponentConfigurationPathListSchema).and(
    type('unknown').describe(
      'The list of configuration nodes to reset to default values on target devices. Use JSON pointers to specify each node to reset. JSON pointers start with a forward slash (<code>/</code>) and use forward slashes to separate the key for each level in the object. For more information, see the <a href="https://tools.ietf.org/html/rfc6901">JSON pointer specification</a> and <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#reset-configuration-update">Reset configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
}).describe(
  'Contains information about a deployment\'s update to a component\'s configuration on Greengrass core devices. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
)

export type ComponentConfigurationUpdate = typeof ComponentConfigurationUpdateSchema.infer

export const MemorySchema = type('number.integer >= 0 & number.integer <= 9223372036854772000')

export type Memory = typeof MemorySchema.infer

export const CPUSchema = type('number >= 0')

export type CPU = typeof CPUSchema.infer

export const SystemResourceLimitsSchema = type({
  'memory?': type(MemorySchema).and(
    type('unknown').describe(
      "The maximum amount of RAM, expressed in kilobytes, that a component's processes can use on the core device.",
    ),
  ),
  'cpus?': type(CPUSchema).and(
    type('unknown').describe(
      "The maximum amount of CPU time that a component's processes can use on the core device. A core device's total CPU time is equivalent to the device's number of CPU cores. For example, on a core device with 4 CPU cores, you can set this value to <code>2</code> to limit the component's processes to 50 percent usage of each CPU core. On a device with 1 CPU core, you can set this value to <code>0.25</code> to limit the component's processes to 25 percent usage of the CPU. If you set this value to a number greater than the number of CPU cores, the IoT Greengrass Core software doesn't limit the component's CPU usage.",
    ),
  ),
}).describe(
  'Contains information about system resource limits that the IoT Greengrass Core software applies to a component\'s processes. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.',
)

export type SystemResourceLimits = typeof SystemResourceLimitsSchema.infer

export const ComponentRunWithSchema = type({
  'posixUser?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The POSIX system user and, optionally, group to use to run this component on Linux core devices. The user, and group if specified, must exist on each Linux core device. Specify the user and group separated by a colon (<code>:</code>) in the following format: <code>user:group</code>. The group is optional. If you don\'t specify a group, the IoT Greengrass Core software uses the primary user for the group.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system user and group that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
    ),
  ),
  'systemResourceLimits?': type(SystemResourceLimitsSchema).and(
    type('unknown').describe(
      '<p>The system resource limits to apply to this component\'s process on the core device. IoT Greengrass currently supports this feature on only Linux core devices.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system resource limits that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.</p>',
    ),
  ),
  'windowsUser?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The Windows user to use to run this component on Windows core devices. The user must exist on each Windows core device, and its name and password must be in the LocalSystem account\'s Credentials Manager instance.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default Windows user that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
    ),
  ),
}).describe(
  'Contains information system user and group that the IoT Greengrass Core software uses to run component processes on the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
)

export type ComponentRunWith = typeof ComponentRunWithSchema.infer

export const ComponentDeploymentSpecificationSchema = type({
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'configurationUpdate?': type(ComponentConfigurationUpdateSchema).and(
    type('unknown').describe(
      'The configuration updates to deploy for the component. You can define <i>reset</i> updates and <i>merge</i> updates. A reset updates the keys that you specify to the default configuration for the component. A merge updates the core device\'s component configuration with the keys and values that you specify. The IoT Greengrass Core software applies reset updates before it applies merge updates. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
  'runWith?': type(ComponentRunWithSchema).and(
    type('unknown').describe(
      'The system user and group that the IoT Greengrass Core software uses to run component processes on the core device. If you omit this parameter, the IoT Greengrass Core software uses the system user and group that you configure for the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
}).describe('Contains information about a component to deploy.')

export type ComponentDeploymentSpecification = typeof ComponentDeploymentSpecificationSchema.infer

export const IoTJobRolloutBaseRatePerMinuteSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type IoTJobRolloutBaseRatePerMinute = typeof IoTJobRolloutBaseRatePerMinuteSchema.infer

export const IoTJobRolloutIncrementFactorSchema = type('number >= 1 & number <= 5')

export type IoTJobRolloutIncrementFactor = typeof IoTJobRolloutIncrementFactorSchema.infer

export const IoTJobNumberOfThingsSchema = type('number.integer >= 1')

export type IoTJobNumberOfThings = typeof IoTJobNumberOfThingsSchema.infer

export const IoTJobRateIncreaseCriteriaSchema = type({
  'numberOfNotifiedThings?': type(IoTJobNumberOfThingsSchema).and(
    type('unknown').describe(
      'The number of devices to receive the job notification before the rollout rate increases.',
    ),
  ),
  'numberOfSucceededThings?': type(IoTJobNumberOfThingsSchema).and(
    type('unknown').describe(
      'The number of devices to successfully run the configuration job before the rollout rate increases.',
    ),
  ),
}).describe(
  'Contains information about criteria to meet before a job increases its rollout rate. Specify either <code>numberOfNotifiedThings</code> or <code>numberOfSucceededThings</code>.',
)

export type IoTJobRateIncreaseCriteria = typeof IoTJobRateIncreaseCriteriaSchema.infer

export const IoTJobExponentialRolloutRateSchema = type({
  baseRatePerMinute: type(IoTJobRolloutBaseRatePerMinuteSchema).and(
    type('unknown').describe(
      'The minimum number of devices that receive a pending job notification, per minute, when the job starts. This parameter defines the initial rollout rate of the job.',
    ),
  ),
  incrementFactor: type(IoTJobRolloutIncrementFactorSchema).and(
    type('unknown').describe(
      '<p>The exponential factor to increase the rollout rate for the job.</p> <p>This parameter supports up to one digit after the decimal (for example, you can specify <code>1.5</code>, but not <code>1.55</code>).</p>',
    ),
  ),
  rateIncreaseCriteria: type(IoTJobRateIncreaseCriteriaSchema).and(
    type('unknown').describe('The criteria to increase the rollout rate for the job.'),
  ),
}).describe(
  'Contains information about an exponential rollout rate for a configuration deployment job.',
)

export type IoTJobExponentialRolloutRate = typeof IoTJobExponentialRolloutRateSchema.infer

export const IoTJobMaxExecutionsPerMinSchema = type('number.integer >= 1 & number.integer <= 1000')

export type IoTJobMaxExecutionsPerMin = typeof IoTJobMaxExecutionsPerMinSchema.infer

export const IoTJobExecutionsRolloutConfigSchema = type({
  'exponentialRate?': type(IoTJobExponentialRolloutRateSchema).and(
    type('unknown').describe('The exponential rate to increase the job rollout rate.'),
  ),
  'maximumPerMinute?': type(IoTJobMaxExecutionsPerMinSchema).and(
    type('unknown').describe(
      'The maximum number of devices that receive a pending job notification, per minute.',
    ),
  ),
}).describe(
  'Contains information about the rollout configuration for a job. This configuration defines the rate at which the job deploys a configuration to a fleet of target devices.',
)

export type IoTJobExecutionsRolloutConfig = typeof IoTJobExecutionsRolloutConfigSchema.infer

export const IoTJobExecutionFailureTypeSchema = type("'FAILED' | 'REJECTED' | 'TIMED_OUT' | 'ALL'")

export type IoTJobExecutionFailureType = typeof IoTJobExecutionFailureTypeSchema.infer

export const IoTJobAbortActionSchema = type("'CANCEL'")

export type IoTJobAbortAction = typeof IoTJobAbortActionSchema.infer

export const IoTJobAbortThresholdPercentageSchema = type('number <= 100')

export type IoTJobAbortThresholdPercentage = typeof IoTJobAbortThresholdPercentageSchema.infer

export const IoTJobMinimumNumberOfExecutedThingsSchema = type('number.integer >= 1')

export type IoTJobMinimumNumberOfExecutedThings =
  typeof IoTJobMinimumNumberOfExecutedThingsSchema.infer

export const IoTJobAbortCriteriaSchema = type({
  failureType: type(IoTJobExecutionFailureTypeSchema).and(
    type('unknown').describe('The type of job deployment failure that can cancel a job.'),
  ),
  action: type(IoTJobAbortActionSchema).and(
    type('unknown').describe('The action to perform when the criteria are met.'),
  ),
  thresholdPercentage: type(IoTJobAbortThresholdPercentageSchema).and(
    type('unknown').describe(
      '<p>The minimum percentage of <code>failureType</code> failures that occur before the job can cancel.</p> <p>This parameter supports up to two digits after the decimal (for example, you can specify <code>10.9</code> or <code>10.99</code>, but not <code>10.999</code>).</p>',
    ),
  ),
  minNumberOfExecutedThings: type(IoTJobMinimumNumberOfExecutedThingsSchema).and(
    type('unknown').describe(
      'The minimum number of things that receive the configuration before the job can cancel.',
    ),
  ),
}).describe(
  '<p>Contains criteria that define when and how to cancel a job.</p> <p>The deployment stops if the following conditions are true:</p> <ol> <li> <p>The number of things that receive the deployment exceeds the <code>minNumberOfExecutedThings</code>.</p> </li> <li> <p>The percentage of failures with type <code>failureType</code> exceeds the <code>thresholdPercentage</code>.</p> </li> </ol>',
)

export type IoTJobAbortCriteria = typeof IoTJobAbortCriteriaSchema.infer

export const IoTJobAbortCriteriaListSchema = type(type(IoTJobAbortCriteriaSchema).array()).and(
  type('unknown[] >= 1'),
)

export type IoTJobAbortCriteriaList = typeof IoTJobAbortCriteriaListSchema.infer

export const IoTJobAbortConfigSchema = type({
  criteriaList: type(IoTJobAbortCriteriaListSchema).and(
    type('unknown').describe(
      'The list of criteria that define when and how to cancel the configuration deployment.',
    ),
  ),
}).describe(
  'Contains a list of criteria that define when and how to cancel a configuration deployment.',
)

export type IoTJobAbortConfig = typeof IoTJobAbortConfigSchema.infer

export const IoTJobInProgressTimeoutInMinutesSchema = type('number.integer')

export type IoTJobInProgressTimeoutInMinutes = typeof IoTJobInProgressTimeoutInMinutesSchema.infer

export const IoTJobTimeoutConfigSchema = type({
  'inProgressTimeoutInMinutes?': type(IoTJobInProgressTimeoutInMinutesSchema).and(
    type('unknown').describe(
      "<p>The amount of time, in minutes, that devices have to complete the job. The timer starts when the job status is set to <code>IN_PROGRESS</code>. If the job status doesn't change to a terminal state before the time expires, then the job status is set to <code>TIMED_OUT</code>.</p> <p>The timeout interval must be between 1 minute and 7 days (10080 minutes).</p>",
    ),
  ),
}).describe('Contains information about the timeout configuration for a job.')

export type IoTJobTimeoutConfig = typeof IoTJobTimeoutConfigSchema.infer

export const DeploymentFailureHandlingPolicySchema = type("'ROLLBACK' | 'DO_NOTHING'")

export type DeploymentFailureHandlingPolicy = typeof DeploymentFailureHandlingPolicySchema.infer

export const DeploymentComponentUpdatePolicyActionSchema = type(
  "'NOTIFY_COMPONENTS' | 'SKIP_NOTIFY_COMPONENTS'",
)

export type DeploymentComponentUpdatePolicyAction =
  typeof DeploymentComponentUpdatePolicyActionSchema.infer

export const DeploymentComponentUpdatePolicySchema = type({
  'timeoutInSeconds?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of time in seconds that each component on a device has to report that it's safe to update. If the component waits for longer than this timeout, then the deployment proceeds on the device.</p> <p>Default: <code>60</code> </p>",
    ),
  ),
  'action?': type(DeploymentComponentUpdatePolicyActionSchema).and(
    type('unknown').describe(
      '<p>Whether or not to notify components and wait for components to become safe to update. Choose from the following options:</p> <ul> <li> <p> <code>NOTIFY_COMPONENTS</code> – The deployment notifies each component before it stops and updates that component. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetocomponentupdates">SubscribeToComponentUpdates</a> IPC operation to receive these notifications. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-defercomponentupdate">DeferComponentUpdate</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> </li> <li> <p> <code>SKIP_NOTIFY_COMPONENTS</code> – The deployment doesn\'t notify components or wait for them to be safe to update.</p> </li> </ul> <p>Default: <code>NOTIFY_COMPONENTS</code> </p>',
    ),
  ),
}).describe(
  "<p>Contains information about a deployment's policy that defines when components are safe to update.</p> <p>Each component on a device can report whether or not it's ready to update. After a component and its dependencies are ready, they can apply the update in the deployment. You can configure whether or not the deployment notifies components of an update and waits for a response. You specify the amount of time each component has to respond to the update notification.</p>",
)

export type DeploymentComponentUpdatePolicy = typeof DeploymentComponentUpdatePolicySchema.infer

export const DeploymentConfigurationValidationPolicySchema = type({
  'timeoutInSeconds?': type(OptionalIntegerSchema).and(
    type('unknown').describe(
      '<p>The amount of time in seconds that a component can validate its configuration updates. If the validation time exceeds this timeout, then the deployment proceeds for the device.</p> <p>Default: <code>30</code> </p>',
    ),
  ),
}).describe(
  'Contains information about how long a component on a core device can validate its configuration updates before it times out. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetovalidateconfigurationupdates">SubscribeToValidateConfigurationUpdates</a> IPC operation to receive notifications when a deployment specifies a configuration update. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-sendconfigurationvalidityreport">SendConfigurationValidityReport</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
)

export type DeploymentConfigurationValidationPolicy =
  typeof DeploymentConfigurationValidationPolicySchema.infer

export const PublisherStringSchema = type('string')

export type PublisherString = typeof PublisherStringSchema.infer

export const DescriptionStringSchema = type('string')

export type DescriptionString = typeof DescriptionStringSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const DescribeComponentResponseSchema = type({
  'arn?': type(ComponentVersionARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
    ),
  ),
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'creationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the component was created, expressed in ISO 8601 format.',
    ),
  ),
  'publisher?': type(PublisherStringSchema).and(
    type('unknown').describe('The publisher of the component version.'),
  ),
  'description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the component version.'),
  ),
  'status?': type(CloudComponentStatusSchema).and(
    type('unknown').describe(
      'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
    ),
  ),
  'platforms?': type(ComponentPlatformListSchema).and(
    type('unknown').describe('The platforms that the component version supports.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
})

export type DescribeComponentResponse = typeof DescribeComponentResponseSchema.infer

export const DisassociateServiceRoleFromAccountResponseSchema = type({
  'disassociatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time when the service role was disassociated from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
    ),
  ),
})

export type DisassociateServiceRoleFromAccountResponse =
  typeof DisassociateServiceRoleFromAccountResponseSchema.infer

export const RecipeOutputFormatSchema = type("'JSON' | 'YAML'")

export type RecipeOutputFormat = typeof RecipeOutputFormatSchema.infer

export const RecipeBlobSchema = type('string')

export type RecipeBlob = typeof RecipeBlobSchema.infer

export const GetComponentResponseSchema = type({
  recipeOutputFormat: type(RecipeOutputFormatSchema).and(
    type('unknown').describe('The format of the recipe.'),
  ),
  recipe: type(RecipeBlobSchema).and(
    type('unknown').describe('The recipe of the component version.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
})

export type GetComponentResponse = typeof GetComponentResponseSchema.infer

export const GetComponentVersionArtifactResponseSchema = type({
  preSignedUrl: type(NonEmptyStringSchema).and(
    type('unknown').describe('The URL of the artifact.'),
  ),
})

export type GetComponentVersionArtifactResponse =
  typeof GetComponentVersionArtifactResponseSchema.infer

export const PortNumberIntSchema = type('number.integer >= 0 & number.integer <= 65535')

export type PortNumberInt = typeof PortNumberIntSchema.infer

export const ConnectivityInfoSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('An ID for the connectivity information.'),
  ),
  'hostAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The IP address or DNS address where client devices can connect to an MQTT broker on the Greengrass core device.',
    ),
  ),
  'portNumber?': type(PortNumberIntSchema).and(
    type('unknown').describe(
      'The port where the MQTT broker operates on the core device. This port is typically 8883, which is the default port for the MQTT broker component that runs on core devices.',
    ),
  ),
  'metadata?': type(StringSchema).and(
    type('unknown').describe(
      'Additional metadata to provide to client devices that connect to this core device.',
    ),
  ),
}).describe(
  'Contains information about an endpoint and port where client devices can connect to an MQTT broker on a Greengrass core device.',
)

export type ConnectivityInfo = typeof ConnectivityInfoSchema.infer

export const ConnectivityInfoListSchema = type(ConnectivityInfoSchema).array()

export type ConnectivityInfoList = typeof ConnectivityInfoListSchema.infer

export const GetConnectivityInfoResponseSchema = type({
  'connectivityInfo?': type(ConnectivityInfoListSchema).and(
    type('unknown').describe('The connectivity information for the core device.'),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('A message about the connectivity information request.'),
  ),
})

export type GetConnectivityInfoResponse = typeof GetConnectivityInfoResponseSchema.infer

export const CoreDeviceThingNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CoreDeviceThingName = typeof CoreDeviceThingNameSchema.infer

export const GGCVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type GGCVersion = typeof GGCVersionSchema.infer

export const CoreDevicePlatformStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CoreDevicePlatformString = typeof CoreDevicePlatformStringSchema.infer

export const CoreDeviceArchitectureStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CoreDeviceArchitectureString = typeof CoreDeviceArchitectureStringSchema.infer

export const CoreDeviceStatusSchema = type("'HEALTHY' | 'UNHEALTHY'")

export type CoreDeviceStatus = typeof CoreDeviceStatusSchema.infer

export const GetCoreDeviceResponseSchema = type({
  'coreDeviceThingName?': type(CoreDeviceThingNameSchema).and(
    type('unknown').describe(
      'The name of the core device. This is also the name of the IoT thing.',
    ),
  ),
  'coreVersion?': type(GGCVersionSchema).and(
    type('unknown').describe(
      'The version of the IoT Greengrass Core software that the core device runs. This version is equivalent to the version of the Greengrass nucleus component that runs on the core device. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
  'platform?': type(CoreDevicePlatformStringSchema).and(
    type('unknown').describe('The operating system platform that the core device runs.'),
  ),
  'architecture?': type(CoreDeviceArchitectureStringSchema).and(
    type('unknown').describe('The computer architecture of the core device.'),
  ),
  'status?': type(CoreDeviceStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the core device. The core device status can be:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
    ),
  ),
  'lastStatusUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time at which the core device's status last updated, expressed in ISO 8601 format.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
})

export type GetCoreDeviceResponse = typeof GetCoreDeviceResponseSchema.infer

export const TargetARNSchema = type('string').and(
  /arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/,
)

export type TargetARN = typeof TargetARNSchema.infer

export const NullableStringSchema = type('string')

export type NullableString = typeof NullableStringSchema.infer

export const DeploymentStatusSchema = type(
  "'ACTIVE' | 'COMPLETED' | 'CANCELED' | 'FAILED' | 'INACTIVE'",
)

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const ComponentDeploymentSpecificationsSchema = type({
  '[string]': ComponentDeploymentSpecificationSchema,
})

export type ComponentDeploymentSpecifications = typeof ComponentDeploymentSpecificationsSchema.infer

export const DeploymentPoliciesSchema = type({
  'failureHandlingPolicy?': type(DeploymentFailureHandlingPolicySchema).and(
    type('unknown').describe(
      '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
    ),
  ),
  'componentUpdatePolicy?': type(DeploymentComponentUpdatePolicySchema).and(
    type('unknown').describe(
      "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
    ),
  ),
  'configurationValidationPolicy?': type(DeploymentConfigurationValidationPolicySchema).and(
    type('unknown').describe(
      'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
    ),
  ),
}).describe(
  'Contains information about policies that define how a deployment updates components and handles failure.',
)

export type DeploymentPolicies = typeof DeploymentPoliciesSchema.infer

export const DeploymentIoTJobConfigurationSchema = type({
  'jobExecutionsRolloutConfig?': type(IoTJobExecutionsRolloutConfigSchema).and(
    type('unknown').describe(
      'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
    ),
  ),
  'abortConfig?': type(IoTJobAbortConfigSchema).and(
    type('unknown').describe(
      'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
    ),
  ),
  'timeoutConfig?': type(IoTJobTimeoutConfigSchema).and(
    type('unknown').describe(
      'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
    ),
  ),
}).describe('Contains information about an IoT job configuration.')

export type DeploymentIoTJobConfiguration = typeof DeploymentIoTJobConfigurationSchema.infer

export const IsLatestForTargetSchema = type('boolean')

export type IsLatestForTarget = typeof IsLatestForTargetSchema.infer

export const ThingGroupARNSchema = type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)

export type ThingGroupARN = typeof ThingGroupARNSchema.infer

export const GetDeploymentResponseSchema = type({
  'targetArn?': type(TargetARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
    ),
  ),
  'revisionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The revision number of the deployment.'),
  ),
  'deploymentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the deployment.'),
  ),
  'deploymentName?': type(NullableStringSchema).and(
    type('unknown').describe('The name of the deployment.'),
  ),
  'deploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment.'),
  ),
  'iotJobId?': type(NullableStringSchema).and(
    type('unknown').describe(
      'The ID of the IoT job that applies the deployment to target devices.',
    ),
  ),
  'iotJobArn?': type(IoTJobARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
    ),
  ),
  'components?': type(ComponentDeploymentSpecificationsSchema).and(
    type('unknown').describe(
      "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
    ),
  ),
  'deploymentPolicies?': type(DeploymentPoliciesSchema).and(
    type('unknown').describe(
      'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
    ),
  ),
  'iotJobConfiguration?': type(DeploymentIoTJobConfigurationSchema).and(
    type('unknown').describe(
      'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
    ),
  ),
  'creationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the deployment was created, expressed in ISO 8601 format.',
    ),
  ),
  'isLatestForTarget?': type(IsLatestForTargetSchema).and(
    type('unknown').describe(
      'Whether or not the deployment is the latest revision for its target.',
    ),
  ),
  'parentTargetArn?': type(ThingGroupARNSchema).and(
    type('unknown').describe(
      'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
})

export type GetDeploymentResponse = typeof GetDeploymentResponseSchema.infer

export const GetServiceRoleForAccountResponseSchema = type({
  'associatedAt?': type(StringSchema).and(
    type('unknown').describe(
      'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
    ),
  ),
  'roleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the service role that is associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
    ),
  ),
})

export type GetServiceRoleForAccountResponse = typeof GetServiceRoleForAccountResponseSchema.infer

export const AssociatedClientDeviceSchema = type({
  'thingName?': type(IoTThingNameSchema).and(
    type('unknown').describe(
      'The name of the IoT thing that represents the associated client device.',
    ),
  ),
  'associationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the client device was associated, expressed in ISO 8601 format.',
    ),
  ),
}).describe(
  'Contains information about a client device that is associated to a core device for cloud discovery.',
)

export type AssociatedClientDevice = typeof AssociatedClientDeviceSchema.infer

export const AssociatedClientDeviceListSchema = type(
  type(AssociatedClientDeviceSchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type AssociatedClientDeviceList = typeof AssociatedClientDeviceListSchema.infer

export const NextTokenStringSchema = type('string')

export type NextTokenString = typeof NextTokenStringSchema.infer

export const ListClientDevicesAssociatedWithCoreDeviceResponseSchema = type({
  'associatedClientDevices?': type(AssociatedClientDeviceListSchema).and(
    type('unknown').describe(
      'A list that describes the client devices that are associated with the core device.',
    ),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListClientDevicesAssociatedWithCoreDeviceResponse =
  typeof ListClientDevicesAssociatedWithCoreDeviceResponseSchema.infer

export const ComponentVersionListItemSchema = type({
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'arn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
    ),
  ),
}).describe('Contains information about a component version in a list.')

export type ComponentVersionListItem = typeof ComponentVersionListItemSchema.infer

export const ComponentVersionListSchema = type(ComponentVersionListItemSchema).array()

export type ComponentVersionList = typeof ComponentVersionListSchema.infer

export const ListComponentVersionsResponseSchema = type({
  'componentVersions?': type(ComponentVersionListSchema).and(
    type('unknown').describe('A list of versions that exist for the component.'),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListComponentVersionsResponse = typeof ListComponentVersionsResponseSchema.infer

export const ComponentARNSchema = type('string').and(
  /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/,
)

export type ComponentARN = typeof ComponentARNSchema.infer

export const ComponentLatestVersionSchema = type({
  'arn?': type(ComponentVersionARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
    ),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'creationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the component was created, expressed in ISO 8601 format.',
    ),
  ),
  'description?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The description of the component version.'),
  ),
  'publisher?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The publisher of the component version.'),
  ),
  'platforms?': type(ComponentPlatformListSchema).and(
    type('unknown').describe('The platforms that the component version supports.'),
  ),
}).describe('Contains information about the latest version of a component.')

export type ComponentLatestVersion = typeof ComponentLatestVersionSchema.infer

export const ComponentSchema = type({
  'arn?': type(ComponentARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
    ),
  ),
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'latestVersion?': type(ComponentLatestVersionSchema).and(
    type('unknown').describe('The latest version of the component and its details.'),
  ),
}).describe('Contains information about a component.')

export type Component = typeof ComponentSchema.infer

export const ComponentListSchema = type(ComponentSchema).array()

export type ComponentList = typeof ComponentListSchema.infer

export const ListComponentsResponseSchema = type({
  'components?': type(ComponentListSchema).and(
    type('unknown').describe('A list that summarizes each component.'),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListComponentsResponse = typeof ListComponentsResponseSchema.infer

export const CoreDeviceSchema = type({
  'coreDeviceThingName?': type(CoreDeviceThingNameSchema).and(
    type('unknown').describe(
      'The name of the core device. This is also the name of the IoT thing.',
    ),
  ),
  'status?': type(CoreDeviceStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the core device. Core devices can have the following statuses:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
    ),
  ),
  'lastStatusUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "The time at which the core device's status last updated, expressed in ISO 8601 format.",
    ),
  ),
}).describe(
  'Contains information about a Greengrass core device, which is an IoT thing that runs the IoT Greengrass Core software.',
)

export type CoreDevice = typeof CoreDeviceSchema.infer

export const CoreDevicesListSchema = type(CoreDeviceSchema).array()

export type CoreDevicesList = typeof CoreDevicesListSchema.infer

export const ListCoreDevicesResponseSchema = type({
  'coreDevices?': type(CoreDevicesListSchema).and(
    type('unknown').describe('A list that summarizes each core device.'),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListCoreDevicesResponse = typeof ListCoreDevicesResponseSchema.infer

export const DeploymentSchema = type({
  'targetArn?': type(TargetARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
    ),
  ),
  'revisionId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The revision number of the deployment.'),
  ),
  'deploymentId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The ID of the deployment.'),
  ),
  'deploymentName?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the deployment.'),
  ),
  'creationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the deployment was created, expressed in ISO 8601 format.',
    ),
  ),
  'deploymentStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe('The status of the deployment.'),
  ),
  'isLatestForTarget?': type(IsLatestForTargetSchema).and(
    type('unknown').describe(
      'Whether or not the deployment is the latest revision for its target.',
    ),
  ),
  'parentTargetArn?': type(ThingGroupARNSchema).and(
    type('unknown').describe(
      'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
    ),
  ),
}).describe('Contains information about a deployment.')

export type Deployment = typeof DeploymentSchema.infer

export const DeploymentListSchema = type(DeploymentSchema).array()

export type DeploymentList = typeof DeploymentListSchema.infer

export const ListDeploymentsResponseSchema = type({
  'deployments?': type(DeploymentListSchema).and(
    type('unknown').describe('A list that summarizes each deployment.'),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListDeploymentsResponse = typeof ListDeploymentsResponseSchema.infer

export const DeploymentIDSchema = type('string')

export type DeploymentID = typeof DeploymentIDSchema.infer

export const DeploymentNameSchema = type('string')

export type DeploymentName = typeof DeploymentNameSchema.infer

export const IoTJobIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type IoTJobId = typeof IoTJobIdSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type Description = typeof DescriptionSchema.infer

export const EffectiveDeploymentExecutionStatusSchema = type(
  "'IN_PROGRESS' | 'QUEUED' | 'FAILED' | 'COMPLETED' | 'TIMED_OUT' | 'CANCELED' | 'REJECTED' | 'SUCCEEDED'",
)

export type EffectiveDeploymentExecutionStatus =
  typeof EffectiveDeploymentExecutionStatusSchema.infer

export const ReasonSchema = type('string')

export type Reason = typeof ReasonSchema.infer

export const EffectiveDeploymentErrorCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EffectiveDeploymentErrorCode = typeof EffectiveDeploymentErrorCodeSchema.infer

export const EffectiveDeploymentErrorStackSchema = type(EffectiveDeploymentErrorCodeSchema).array()

export type EffectiveDeploymentErrorStack = typeof EffectiveDeploymentErrorStackSchema.infer

export const EffectiveDeploymentErrorTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EffectiveDeploymentErrorType = typeof EffectiveDeploymentErrorTypeSchema.infer

export const EffectiveDeploymentErrorTypeListSchema = type(
  EffectiveDeploymentErrorTypeSchema,
).array()

export type EffectiveDeploymentErrorTypeList = typeof EffectiveDeploymentErrorTypeListSchema.infer

export const EffectiveDeploymentStatusDetailsSchema = type({
  'errorStack?': type(EffectiveDeploymentErrorStackSchema).and(
    type('unknown').describe(
      'Contains an ordered list of short error codes that range from the most generic error to the most specific one. The error codes describe the reason for failure whenever the <code>coreDeviceExecutionStatus</code> is in a failed state. The response will be an empty list if there is no error.',
    ),
  ),
  'errorTypes?': type(EffectiveDeploymentErrorTypeListSchema).and(
    type('unknown').describe(
      'Contains tags which describe the error. You can use the error types to classify errors to assist with remediating the failure. The response will be an empty list if there is no error.',
    ),
  ),
}).describe(
  '<p>Contains all error-related information for the deployment record. The status details will be null if the deployment is in a success state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>errorStack</code> and <code>errorTypes</code> response. This field will not be returned for earlier Greengrass nucleus versions.</p> </note>',
)

export type EffectiveDeploymentStatusDetails = typeof EffectiveDeploymentStatusDetailsSchema.infer

export const EffectiveDeploymentSchema = type({
  deploymentId: type(DeploymentIDSchema).and(type('unknown').describe('The ID of the deployment.')),
  deploymentName: type(DeploymentNameSchema).and(
    type('unknown').describe('The name of the deployment.'),
  ),
  'iotJobId?': type(IoTJobIdSchema).and(
    type('unknown').describe(
      'The ID of the IoT job that applies the deployment to target devices.',
    ),
  ),
  'iotJobArn?': type(IoTJobARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the deployment job.'),
  ),
  targetArn: type(TargetARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
    ),
  ),
  coreDeviceExecutionStatus: type(EffectiveDeploymentExecutionStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the deployment job on the Greengrass core device.</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The deployment job is running.</p> </li> <li> <p> <code>QUEUED</code> – The deployment job is in the job queue and waiting to run.</p> </li> <li> <p> <code>FAILED</code> – The deployment failed. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>COMPLETED</code> – The deployment to an IoT thing was completed successfully.</p> </li> <li> <p> <code>TIMED_OUT</code> – The deployment didn't complete in the allotted time. </p> </li> <li> <p> <code>CANCELED</code> – The deployment was canceled by the user.</p> </li> <li> <p> <code>REJECTED</code> – The deployment was rejected. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>SUCCEEDED</code> – The deployment to an IoT thing group was completed successfully.</p> </li> </ul>",
    ),
  ),
  'reason?': type(ReasonSchema).and(
    type('unknown').describe('The reason code for the update, if the job was updated.'),
  ),
  creationTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the deployment was created, expressed in ISO 8601 format.',
    ),
  ),
  modifiedTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the deployment job was last modified, expressed in ISO 8601 format.',
    ),
  ),
  'statusDetails?': type(EffectiveDeploymentStatusDetailsSchema).and(
    type('unknown').describe(
      'The status details that explain why a deployment has an error. This response will be null if the deployment is in a success state.',
    ),
  ),
}).describe(
  'Contains information about a deployment job that IoT Greengrass sends to a Greengrass core device.',
)

export type EffectiveDeployment = typeof EffectiveDeploymentSchema.infer

export const EffectiveDeploymentsListSchema = type(EffectiveDeploymentSchema).array()

export type EffectiveDeploymentsList = typeof EffectiveDeploymentsListSchema.infer

export const ListEffectiveDeploymentsResponseSchema = type({
  'effectiveDeployments?': type(EffectiveDeploymentsListSchema).and(
    type('unknown').describe('A list that summarizes each deployment on the core device.'),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListEffectiveDeploymentsResponse = typeof ListEffectiveDeploymentsResponseSchema.infer

export const InstalledComponentLifecycleStateSchema = type(
  "'NEW' | 'INSTALLED' | 'STARTING' | 'RUNNING' | 'STOPPING' | 'ERRORED' | 'BROKEN' | 'FINISHED'",
)

export type InstalledComponentLifecycleState = typeof InstalledComponentLifecycleStateSchema.infer

export const LifecycleStateDetailsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type LifecycleStateDetails = typeof LifecycleStateDetailsSchema.infer

export const IsRootSchema = type('boolean')

export type IsRoot = typeof IsRootSchema.infer

export const InstalledComponentLifecycleStatusCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type InstalledComponentLifecycleStatusCode =
  typeof InstalledComponentLifecycleStatusCodeSchema.infer

export const InstalledComponentLifecycleStatusCodeListSchema = type(
  InstalledComponentLifecycleStatusCodeSchema,
).array()

export type InstalledComponentLifecycleStatusCodeList =
  typeof InstalledComponentLifecycleStatusCodeListSchema.infer

export const InstalledComponentSchema = type({
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'lifecycleState?': type(InstalledComponentLifecycleStateSchema).and(
    type('unknown').describe('The lifecycle state of the component.'),
  ),
  'lifecycleStateDetails?': type(LifecycleStateDetailsSchema).and(
    type('unknown').describe(
      'A detailed response about the lifecycle state of the component that explains the reason why a component has an error or is broken.',
    ),
  ),
  'isRoot?': type(IsRootSchema).and(
    type('unknown').describe('Whether or not the component is a root component.'),
  ),
  'lastStatusChangeTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The status of how current the data is.</p> <p>This response is based off of component state changes. The status reflects component disruptions and deployments. If a component only sees a configuration update during a deployment, it might not undergo a state change and this status would not be updated.</p>',
    ),
  ),
  'lastReportedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "<p>The last time the Greengrass core device sent a message containing a component's state to the Amazon Web Services Cloud.</p> <p>A component does not need to see a state change for this field to update.</p>",
    ),
  ),
  'lastInstallationSource?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      '<p>The most recent deployment source that brought the component to the Greengrass core device. For a thing group deployment or thing deployment, the source will be the The ID of the deployment. and for local deployments it will be <code>LOCAL</code>.</p> <note> <p>Any deployment will attempt to reinstall currently broken components on the device, which will update the last installation source.</p> </note>',
    ),
  ),
  'lifecycleStatusCodes?': type(InstalledComponentLifecycleStatusCodeListSchema).and(
    type('unknown').describe(
      '<p>The status codes that indicate the reason for failure whenever the <code>lifecycleState</code> has an error or is in a broken state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lifecycleStatusCodes</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note>',
    ),
  ),
}).describe('Contains information about a component on a Greengrass core device.')

export type InstalledComponent = typeof InstalledComponentSchema.infer

export const InstalledComponentListSchema = type(InstalledComponentSchema).array()

export type InstalledComponentList = typeof InstalledComponentListSchema.infer

export const ListInstalledComponentsResponseSchema = type({
  'installedComponents?': type(InstalledComponentListSchema).and(
    type('unknown').describe(
      '<p>A list that summarizes each component on the core device.</p> <note> <p>Greengrass nucleus v2.7.0 or later is required to get an accurate <code>lastStatusChangeTimestamp</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lastInstallationSource</code> and <code>lastReportedTimestamp</code> response. This response can be inaccurate or null in earlier Greengrass nucleus versions.</p> </note>',
    ),
  ),
  'nextToken?': type(NextTokenStringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results.',
    ),
  ),
})

export type ListInstalledComponentsResponse = typeof ListInstalledComponentsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResolvedComponentVersionSchema = type({
  'arn?': type(ComponentVersionARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
    ),
  ),
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'recipe?': type(RecipeBlobSchema).and(
    type('unknown').describe('The recipe of the component version.'),
  ),
  'vendorGuidance?': type(VendorGuidanceSchema).and(
    type('unknown').describe(
      "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
    ),
  ),
  'message?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
    ),
  ),
}).describe(
  'Contains information about a component version that is compatible to run on a Greengrass core device.',
)

export type ResolvedComponentVersion = typeof ResolvedComponentVersionSchema.infer

export const ResolvedComponentVersionsListSchema = type(ResolvedComponentVersionSchema).array()

export type ResolvedComponentVersionsList = typeof ResolvedComponentVersionsListSchema.infer

export const ResolveComponentCandidatesResponseSchema = type({
  'resolvedComponentVersions?': type(ResolvedComponentVersionsListSchema).and(
    type('unknown').describe(
      "A list of components that meet the requirements that you specify in the request. This list includes each component's recipe that you can use to install the component.",
    ),
  ),
})

export type ResolveComponentCandidatesResponse =
  typeof ResolveComponentCandidatesResponseSchema.infer

export const ComponentVersionRequirementMapSchema = type({ '[string]': NonEmptyStringSchema })

export type ComponentVersionRequirementMap = typeof ComponentVersionRequirementMapSchema.infer

export const ComponentCandidateSchema = type({
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe('The name of the component.'),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe('The version of the component.'),
  ),
  'versionRequirements?': type(ComponentVersionRequirementMapSchema).and(
    type('unknown').describe(
      '<p>The version requirements for the component\'s dependencies. Greengrass core devices get the version requirements from component recipes.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
    ),
  ),
}).describe(
  'Contains information about a component that is a candidate to deploy to a Greengrass core device.',
)

export type ComponentCandidate = typeof ComponentCandidateSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateConnectivityInfoResponseSchema = type({
  'version?': type(StringSchema).and(
    type('unknown').describe(
      'The new version of the connectivity information for the core device.',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('A message about the connectivity information update request.'),
  ),
})

export type UpdateConnectivityInfoResponse = typeof UpdateConnectivityInfoResponseSchema.infer

export const AssociateClientDeviceWithCoreDeviceEntryListSchema = type(
  type(AssociateClientDeviceWithCoreDeviceEntrySchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type AssociateClientDeviceWithCoreDeviceEntryList =
  typeof AssociateClientDeviceWithCoreDeviceEntryListSchema.infer

export const AssociateServiceRoleToAccountRequestSchema = type({
  roleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
    ),
  ),
})

export type AssociateServiceRoleToAccountRequest =
  typeof AssociateServiceRoleToAccountRequestSchema.infer

export const BatchAssociateClientDeviceWithCoreDeviceRequestSchema = type({
  'entries?': type(AssociateClientDeviceWithCoreDeviceEntryListSchema).and(
    type('unknown').describe('The list of client devices to associate.'),
  ),
})

export type BatchAssociateClientDeviceWithCoreDeviceRequest =
  typeof BatchAssociateClientDeviceWithCoreDeviceRequestSchema.infer

export const DisassociateClientDeviceFromCoreDeviceEntryListSchema = type(
  type(DisassociateClientDeviceFromCoreDeviceEntrySchema).array(),
).and(type('1 <= unknown[] <= 100'))

export type DisassociateClientDeviceFromCoreDeviceEntryList =
  typeof DisassociateClientDeviceFromCoreDeviceEntryListSchema.infer

export const BatchDisassociateClientDeviceFromCoreDeviceRequestSchema = type({
  'entries?': type(DisassociateClientDeviceFromCoreDeviceEntryListSchema).and(
    type('unknown').describe('The list of client devices to disassociate.'),
  ),
})

export type BatchDisassociateClientDeviceFromCoreDeviceRequest =
  typeof BatchDisassociateClientDeviceFromCoreDeviceRequestSchema.infer

export const CancelDeploymentRequestSchema = type({})

export type CancelDeploymentRequest = typeof CancelDeploymentRequestSchema.infer

export const ClientTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientTokenString = typeof ClientTokenStringSchema.infer

export const ComponentCandidateListSchema = type(ComponentCandidateSchema).array()

export type ComponentCandidateList = typeof ComponentCandidateListSchema.infer

export const ComponentVisibilityScopeSchema = type("'PRIVATE' | 'PUBLIC'")

export type ComponentVisibilityScope = typeof ComponentVisibilityScopeSchema.infer

export const LambdaFunctionRecipeSourceSchema = type({
  lambdaArn: type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
    ),
  ),
  'componentName?': type(ComponentNameStringSchema).and(
    type('unknown').describe(
      '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
    ),
  ),
  'componentVersion?': type(ComponentVersionStringSchema).and(
    type('unknown').describe(
      '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
    ),
  ),
  'componentPlatforms?': type(ComponentPlatformListSchema).and(
    type('unknown').describe('The platforms that the component version supports.'),
  ),
  'componentDependencies?': type(ComponentDependencyMapSchema).and(
    type('unknown').describe(
      'The component versions on which this Lambda function component depends.',
    ),
  ),
  'componentLambdaParameters?': type(LambdaExecutionParametersSchema).and(
    type('unknown').describe(
      'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
    ),
  ),
}).describe('Contains information about an Lambda function to import to create a component.')

export type LambdaFunctionRecipeSource = typeof LambdaFunctionRecipeSourceSchema.infer

export const CreateComponentVersionRequestSchema = type({
  'inlineRecipe?': type(RecipeBlobSchema).and(
    type('unknown').describe(
      "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
    ),
  ),
  'lambdaFunction?': type(LambdaFunctionRecipeSourceSchema).and(
    type('unknown').describe(
      '<p>The parameters to create a component from a Lambda function.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenStringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
    ),
  ),
})

export type CreateComponentVersionRequest = typeof CreateComponentVersionRequestSchema.infer

export const DeploymentNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeploymentNameString = typeof DeploymentNameStringSchema.infer

export const CreateDeploymentRequestSchema = type({
  targetArn: type(TargetARNSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
    ),
  ),
  'deploymentName?': type(DeploymentNameStringSchema).and(
    type('unknown').describe('The name of the deployment.'),
  ),
  'components?': type(ComponentDeploymentSpecificationsSchema).and(
    type('unknown').describe(
      "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
    ),
  ),
  'iotJobConfiguration?': type(DeploymentIoTJobConfigurationSchema).and(
    type('unknown').describe(
      'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
    ),
  ),
  'deploymentPolicies?': type(DeploymentPoliciesSchema).and(
    type('unknown').describe(
      'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
    ),
  ),
  'parentTargetArn?': type(ThingGroupARNSchema).and(
    type('unknown').describe(
      'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
  'clientToken?': type(ClientTokenStringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
    ),
  ),
})

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const DefaultMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type DefaultMaxResults = typeof DefaultMaxResultsSchema.infer

export const DeleteComponentRequestSchema = type({})

export type DeleteComponentRequest = typeof DeleteComponentRequestSchema.infer

export const DeleteCoreDeviceRequestSchema = type({})

export type DeleteCoreDeviceRequest = typeof DeleteCoreDeviceRequestSchema.infer

export const DeleteDeploymentRequestSchema = type({})

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequestSchema.infer

export const DeploymentHistoryFilterSchema = type("'ALL' | 'LATEST_ONLY'")

export type DeploymentHistoryFilter = typeof DeploymentHistoryFilterSchema.infer

export const DescribeComponentRequestSchema = type({})

export type DescribeComponentRequest = typeof DescribeComponentRequestSchema.infer

export const DisassociateServiceRoleFromAccountRequestSchema = type({})

export type DisassociateServiceRoleFromAccountRequest =
  typeof DisassociateServiceRoleFromAccountRequestSchema.infer

export const GenericV2ARNSchema = type('string').and(
  /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
)

export type GenericV2ARN = typeof GenericV2ARNSchema.infer

export const GetComponentRequestSchema = type({})

export type GetComponentRequest = typeof GetComponentRequestSchema.infer

export const GetComponentVersionArtifactRequestSchema = type({})

export type GetComponentVersionArtifactRequest =
  typeof GetComponentVersionArtifactRequestSchema.infer

export const GetConnectivityInfoRequestSchema = type({})

export type GetConnectivityInfoRequest = typeof GetConnectivityInfoRequestSchema.infer

export const GetCoreDeviceRequestSchema = type({})

export type GetCoreDeviceRequest = typeof GetCoreDeviceRequestSchema.infer

export const GetDeploymentRequestSchema = type({})

export type GetDeploymentRequest = typeof GetDeploymentRequestSchema.infer

export const GetServiceRoleForAccountRequestSchema = type({})

export type GetServiceRoleForAccountRequest = typeof GetServiceRoleForAccountRequestSchema.infer

export const InstalledComponentTopologyFilterSchema = type("'ALL' | 'ROOT'")

export type InstalledComponentTopologyFilter = typeof InstalledComponentTopologyFilterSchema.infer

export const ListClientDevicesAssociatedWithCoreDeviceRequestSchema = type({})

export type ListClientDevicesAssociatedWithCoreDeviceRequest =
  typeof ListClientDevicesAssociatedWithCoreDeviceRequestSchema.infer

export const ListComponentVersionsRequestSchema = type({})

export type ListComponentVersionsRequest = typeof ListComponentVersionsRequestSchema.infer

export const ListComponentsRequestSchema = type({})

export type ListComponentsRequest = typeof ListComponentsRequestSchema.infer

export const ListCoreDevicesRequestSchema = type({})

export type ListCoreDevicesRequest = typeof ListCoreDevicesRequestSchema.infer

export const ListDeploymentsRequestSchema = type({})

export type ListDeploymentsRequest = typeof ListDeploymentsRequestSchema.infer

export const ListEffectiveDeploymentsRequestSchema = type({})

export type ListEffectiveDeploymentsRequest = typeof ListEffectiveDeploymentsRequestSchema.infer

export const ListInstalledComponentsRequestSchema = type({})

export type ListInstalledComponentsRequest = typeof ListInstalledComponentsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResolveComponentCandidatesRequestSchema = type({
  'platform?': type(ComponentPlatformSchema).and(
    type('unknown').describe('The platform to use to resolve compatible components.'),
  ),
  'componentCandidates?': type(ComponentCandidateListSchema).and(
    type('unknown').describe('The list of components to resolve.'),
  ),
})

export type ResolveComponentCandidatesRequest = typeof ResolveComponentCandidatesRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateConnectivityInfoRequestSchema = type({
  connectivityInfo: type(ConnectivityInfoListSchema).and(
    type('unknown').describe('The connectivity information for the core device.'),
  ),
})

export type UpdateConnectivityInfoRequest = typeof UpdateConnectivityInfoRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getGreengrassServiceroleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetServiceRoleForAccountResponseSchema['~standard'] },
})

export const putGreengrassServiceroleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      RoleArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateServiceRoleToAccountResponseSchema['~standard'] },
})

export const deleteGreengrassServiceroleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DisassociateServiceRoleFromAccountResponseSchema['~standard'] },
})

export const postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesHandler =
  defineHandler({
    param: {
      '~standard': type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'entries?': type(type(AssociateClientDeviceWithCoreDeviceEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('The list of client devices to associate.'),
      })['~standard'],
    },
    response: { '~standard': BatchAssociateClientDeviceWithCoreDeviceResponseSchema['~standard'] },
  })

export const postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesHandler =
  defineHandler({
    param: {
      '~standard': type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'entries?': type(type(DisassociateClientDeviceFromCoreDeviceEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('The list of client devices to disassociate.'),
      })['~standard'],
    },
    response: {
      '~standard': BatchDisassociateClientDeviceFromCoreDeviceResponseSchema['~standard'],
    },
  })

export const postGreengrassV2DeploymentsDeploymentIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': CancelDeploymentResponseSchema['~standard'] },
})

export const postGreengrassV2CreateComponentVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'inlineRecipe?': type('string').describe(
        "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
      ),
      'lambdaFunction?': type({
        'lambdaArn?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
          ),
        ),
        'componentName?': type(ComponentNameStringSchema).and(
          type('unknown').describe(
            '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
          ),
        ),
        'componentVersion?': type(ComponentVersionStringSchema).and(
          type('unknown').describe(
            '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
          ),
        ),
        'componentPlatforms?': type(ComponentPlatformListSchema).and(
          type('unknown').describe('The platforms that the component version supports.'),
        ),
        'componentDependencies?': type(ComponentDependencyMapSchema).and(
          type('unknown').describe(
            'The component versions on which this Lambda function component depends.',
          ),
        ),
        'componentLambdaParameters?': type(LambdaExecutionParametersSchema).and(
          type('unknown').describe(
            'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
          ),
        ),
      }).describe('Contains information about an Lambda function to import to create a component.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      ),
      'clientToken?': type('string')
        .and(/^[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateComponentVersionResponseSchema['~standard'] },
})

export const getGreengrassV2DeploymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'targetArn?': type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/),
      'historyFilter?': "'ALL' | 'LATEST_ONLY'",
      'parentTargetArn?': type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDeploymentsResponseSchema['~standard'] },
})

export const postGreengrassV2DeploymentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      targetArn: type('string')
        .and(/arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\/.+/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
        ),
      'deploymentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the deployment.'),
      'components?': type({ '[string]': ComponentDeploymentSpecificationSchema }).describe(
        "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
      ),
      'iotJobConfiguration?': type({
        'jobExecutionsRolloutConfig?': type(IoTJobExecutionsRolloutConfigSchema).and(
          type('unknown').describe(
            'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
          ),
        ),
        'abortConfig?': type(IoTJobAbortConfigSchema).and(
          type('unknown').describe(
            'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
          ),
        ),
        'timeoutConfig?': type(IoTJobTimeoutConfigSchema).and(
          type('unknown').describe(
            'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
          ),
        ),
      }).describe('Contains information about an IoT job configuration.'),
      'deploymentPolicies?': type({
        'failureHandlingPolicy?': type(DeploymentFailureHandlingPolicySchema).and(
          type('unknown').describe(
            '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
          ),
        ),
        'componentUpdatePolicy?': type(DeploymentComponentUpdatePolicySchema).and(
          type('unknown').describe(
            "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
          ),
        ),
        'configurationValidationPolicy?': type(DeploymentConfigurationValidationPolicySchema).and(
          type('unknown').describe(
            'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
          ),
        ),
      }).describe(
        'Contains information about policies that define how a deployment updates components and handles failure.',
      ),
      'parentTargetArn?': type('string')
        .and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/)
        .describe(
          'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      ),
      'clientToken?': type('string')
        .and(/^[a-zA-Z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateDeploymentResponseSchema['~standard'] },
})

export const getGreengrassV2ComponentsArnHandler = defineHandler({
  param: {
    '~standard': type({
      arn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'recipeOutputFormat?': "'JSON' | 'YAML'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetComponentResponseSchema['~standard'] },
})

export const deleteGreengrassV2ComponentsArnHandler = defineHandler({
  param: {
    '~standard': type({
      arn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameHandler = defineHandler({
  param: {
    '~standard': type({
      coreDeviceThingName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetCoreDeviceResponseSchema['~standard'] },
})

export const deleteGreengrassV2CoreDevicesCoreDeviceThingNameHandler = defineHandler({
  param: {
    '~standard': type({
      coreDeviceThingName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getGreengrassV2DeploymentsDeploymentIdHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDeploymentResponseSchema['~standard'] },
})

export const deleteGreengrassV2DeploymentsDeploymentIdHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getGreengrassV2ComponentsArnMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      arn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeComponentResponseSchema['~standard'] },
})

export const getGreengrassV2ComponentsArnArtifactsArtifactNameHandler = defineHandler({
  param: {
    '~standard': type({
      arn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+/,
      ),
      artifactName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetComponentVersionArtifactResponseSchema['~standard'] },
})

export const getGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetConnectivityInfoResponseSchema['~standard'] },
})

export const putGreengrassThingsThingNameConnectivityInfoHandler = defineHandler({
  param: {
    '~standard': type({
      thingName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      ConnectivityInfo: type(ConnectivityInfoSchema)
        .array()
        .describe('The connectivity information for the core device.'),
    })['~standard'],
  },
  response: { '~standard': UpdateConnectivityInfoResponseSchema['~standard'] },
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesHandler =
  defineHandler({
    param: {
      '~standard': type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListClientDevicesAssociatedWithCoreDeviceResponseSchema['~standard'] },
  })

export const getGreengrassV2ComponentsArnVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      arn: type('string').and(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListComponentVersionsResponseSchema['~standard'] },
})

export const getGreengrassV2ComponentsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope?': "'PRIVATE' | 'PUBLIC'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListComponentsResponseSchema['~standard'] },
})

export const getGreengrassV2CoreDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'thingGroupArn?': type('string').and(/arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\/.+/),
      'status?': "'HEALTHY' | 'UNHEALTHY'",
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCoreDevicesResponseSchema['~standard'] },
})

export const getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListEffectiveDeploymentsResponseSchema['~standard'] },
  })

export const getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        coreDeviceThingName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'topologyFilter?': "'ALL' | 'ROOT'",
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListInstalledComponentsResponseSchema['~standard'] },
  })

export const postGreengrassV2ResolveComponentCandidatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'platform?': type({
        'name?': type(NonEmptyStringSchema).and(
          type('unknown').describe(
            '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
          ),
        ),
        'attributes?': type(PlatformAttributesMapSchema).and(
          type('unknown').describe(
            'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
          ),
        ),
      }).describe('Contains information about a platform that a component supports.'),
      'componentCandidates?': type(ComponentCandidateSchema)
        .array()
        .describe('The list of components to resolve.'),
    })['~standard'],
  },
  response: { '~standard': ResolveComponentCandidatesResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string').and(
        /arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
