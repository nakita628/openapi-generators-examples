import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AssociateServiceRoleToAccountResponseSchema = Type.Object(
  {
    associatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateServiceRoleToAccountResponse' },
)

export type AssociateServiceRoleToAccountResponse = Static<
  typeof AssociateServiceRoleToAccountResponseSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const IoTThingNameSchema = Type.String({ ref: 'IoTThingName', minLength: 1, maxLength: 128 })

export type IoTThingName = Static<typeof IoTThingNameSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const AssociateClientDeviceWithCoreDeviceErrorEntrySchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([
        IoTThingNameSchema,
        Type.Any({ description: 'The name of the IoT thing whose associate request failed.' }),
      ]),
    ),
    code: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The error code for the request.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'A message that provides additional information about the error.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociateClientDeviceWithCoreDeviceErrorEntry',
    description:
      'Contains an error that occurs from a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  },
)

export type AssociateClientDeviceWithCoreDeviceErrorEntry = Static<
  typeof AssociateClientDeviceWithCoreDeviceErrorEntrySchema
>

export const AssociateClientDeviceWithCoreDeviceErrorListSchema = Type.Array(
  AssociateClientDeviceWithCoreDeviceErrorEntrySchema,
  { ref: 'AssociateClientDeviceWithCoreDeviceErrorList', maxItems: 100 },
)

export type AssociateClientDeviceWithCoreDeviceErrorList = Static<
  typeof AssociateClientDeviceWithCoreDeviceErrorListSchema
>

export const BatchAssociateClientDeviceWithCoreDeviceResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        AssociateClientDeviceWithCoreDeviceErrorListSchema,
        Type.Any({
          description:
            'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to associate.',
        }),
      ]),
    ),
  },
  { ref: 'BatchAssociateClientDeviceWithCoreDeviceResponse' },
)

export type BatchAssociateClientDeviceWithCoreDeviceResponse = Static<
  typeof BatchAssociateClientDeviceWithCoreDeviceResponseSchema
>

export const AssociateClientDeviceWithCoreDeviceEntrySchema = Type.Object(
  {
    thingName: Type.Intersect([
      IoTThingNameSchema,
      Type.Any({
        description: 'The name of the IoT thing that represents the client device to associate.',
      }),
    ]),
  },
  {
    ref: 'AssociateClientDeviceWithCoreDeviceEntry',
    description:
      'Contains a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  },
)

export type AssociateClientDeviceWithCoreDeviceEntry = Static<
  typeof AssociateClientDeviceWithCoreDeviceEntrySchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const DisassociateClientDeviceFromCoreDeviceErrorEntrySchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([
        IoTThingNameSchema,
        Type.Any({ description: 'The name of the IoT thing whose disassociate request failed.' }),
      ]),
    ),
    code: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The error code for the request.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'A message that provides additional information about the error.',
        }),
      ]),
    ),
  },
  {
    ref: 'DisassociateClientDeviceFromCoreDeviceErrorEntry',
    description:
      'Contains an error that occurs from a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  },
)

export type DisassociateClientDeviceFromCoreDeviceErrorEntry = Static<
  typeof DisassociateClientDeviceFromCoreDeviceErrorEntrySchema
>

export const DisassociateClientDeviceFromCoreDeviceErrorListSchema = Type.Array(
  DisassociateClientDeviceFromCoreDeviceErrorEntrySchema,
  { ref: 'DisassociateClientDeviceFromCoreDeviceErrorList', maxItems: 100 },
)

export type DisassociateClientDeviceFromCoreDeviceErrorList = Static<
  typeof DisassociateClientDeviceFromCoreDeviceErrorListSchema
>

export const BatchDisassociateClientDeviceFromCoreDeviceResponseSchema = Type.Object(
  {
    errorEntries: Type.Optional(
      Type.Intersect([
        DisassociateClientDeviceFromCoreDeviceErrorListSchema,
        Type.Any({
          description:
            'The list of any errors for the entries in the request. Each error entry contains the name of the IoT thing that failed to disassociate.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateClientDeviceFromCoreDeviceResponse' },
)

export type BatchDisassociateClientDeviceFromCoreDeviceResponse = Static<
  typeof BatchDisassociateClientDeviceFromCoreDeviceResponseSchema
>

export const DisassociateClientDeviceFromCoreDeviceEntrySchema = Type.Object(
  {
    thingName: Type.Intersect([
      IoTThingNameSchema,
      Type.Any({
        description: 'The name of the IoT thing that represents the client device to disassociate.',
      }),
    ]),
  },
  {
    ref: 'DisassociateClientDeviceFromCoreDeviceEntry',
    description:
      'Contains a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  },
)

export type DisassociateClientDeviceFromCoreDeviceEntry = Static<
  typeof DisassociateClientDeviceFromCoreDeviceEntrySchema
>

export const CancelDeploymentResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'A message that communicates if the cancel was successful.' }),
      ]),
    ),
  },
  { ref: 'CancelDeploymentResponse' },
)

export type CancelDeploymentResponse = Static<typeof CancelDeploymentResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ComponentVersionARNSchema = Type.String({
  ref: 'ComponentVersionARN',
  pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
})

export type ComponentVersionARN = Static<typeof ComponentVersionARNSchema>

export const ComponentNameStringSchema = Type.String({
  ref: 'ComponentNameString',
  minLength: 1,
  maxLength: 128,
})

export type ComponentNameString = Static<typeof ComponentNameStringSchema>

export const ComponentVersionStringSchema = Type.String({
  ref: 'ComponentVersionString',
  minLength: 1,
  maxLength: 64,
})

export type ComponentVersionString = Static<typeof ComponentVersionStringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CloudComponentStateSchema = Type.Union(
  [
    Type.Literal('REQUESTED'),
    Type.Literal('INITIATED'),
    Type.Literal('DEPLOYABLE'),
    Type.Literal('FAILED'),
    Type.Literal('DEPRECATED'),
  ],
  { ref: 'CloudComponentState' },
)

export type CloudComponentState = Static<typeof CloudComponentStateSchema>

export const StringMapSchema = Type.Record(Type.String(), NonEmptyStringSchema, {
  ref: 'StringMap',
})

export type StringMap = Static<typeof StringMapSchema>

export const VendorGuidanceSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DISCONTINUED'), Type.Literal('DELETED')],
  { ref: 'VendorGuidance' },
)

export type VendorGuidance = Static<typeof VendorGuidanceSchema>

export const CloudComponentStatusSchema = Type.Object(
  {
    componentState: Type.Optional(
      Type.Intersect([
        CloudComponentStateSchema,
        Type.Any({ description: 'The state of the component version.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A message that communicates details, such as errors, about the status of the component version.',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        StringMapSchema,
        Type.Any({
          description:
            "A dictionary of errors that communicate why the component version is in an error state. For example, if IoT Greengrass can't access an artifact for the component version, then <code>errors</code> contains the artifact's URI as a key, and the error message as the value for that key.",
        }),
      ]),
    ),
    vendorGuidance: Type.Optional(
      Type.Intersect([
        VendorGuidanceSchema,
        Type.Any({
          description:
            "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
        }),
      ]),
    ),
    vendorGuidanceMessage: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudComponentStatus',
    description: 'Contains the status of a component version in the IoT Greengrass service.',
  },
)

export type CloudComponentStatus = Static<typeof CloudComponentStatusSchema>

export const CreateComponentVersionResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ComponentVersionARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
      ]),
    ),
    componentName: Type.Intersect([
      ComponentNameStringSchema,
      Type.Any({ description: 'The name of the component.' }),
    ]),
    componentVersion: Type.Intersect([
      ComponentVersionStringSchema,
      Type.Any({ description: 'The version of the component.' }),
    ]),
    creationTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time at which the component was created, expressed in ISO 8601 format.',
      }),
    ]),
    status: Type.Intersect([
      CloudComponentStatusSchema,
      Type.Any({
        description:
          'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
      }),
    ]),
  },
  { ref: 'CreateComponentVersionResponse' },
)

export type CreateComponentVersionResponse = Static<typeof CreateComponentVersionResponseSchema>

export const PlatformAttributesMapSchema = Type.Record(Type.String(), NonEmptyStringSchema, {
  ref: 'PlatformAttributesMap',
})

export type PlatformAttributesMap = Static<typeof PlatformAttributesMapSchema>

export const ComponentPlatformSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The friendly name of the platform. This name helps you identify the platform.</p> <p>If you omit this parameter, IoT Greengrass creates a friendly name from the <code>os</code> and <code>architecture</code> of the platform.</p>',
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        PlatformAttributesMapSchema,
        Type.Any({
          description:
            'A dictionary of attributes for the platform. The IoT Greengrass Core software defines the <code>os</code> and <code>architecture</code> by default. You can specify additional platform attributes for a core device when you deploy the Greengrass nucleus component. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentPlatform',
    description: 'Contains information about a platform that a component supports.',
  },
)

export type ComponentPlatform = Static<typeof ComponentPlatformSchema>

export const ComponentPlatformListSchema = Type.Array(ComponentPlatformSchema, {
  ref: 'ComponentPlatformList',
})

export type ComponentPlatformList = Static<typeof ComponentPlatformListSchema>

export const ComponentDependencyTypeSchema = Type.Union(
  [Type.Literal('HARD'), Type.Literal('SOFT')],
  { ref: 'ComponentDependencyType' },
)

export type ComponentDependencyType = Static<typeof ComponentDependencyTypeSchema>

export const ComponentDependencyRequirementSchema = Type.Object(
  {
    versionRequirement: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The component version requirement for the component dependency.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
        }),
      ]),
    ),
    dependencyType: Type.Optional(
      Type.Intersect([
        ComponentDependencyTypeSchema,
        Type.Any({
          description:
            "<p>The type of this dependency. Choose from the following options:</p> <ul> <li> <p> <code>SOFT</code> – The component doesn't restart if the dependency changes state.</p> </li> <li> <p> <code>HARD</code> – The component restarts if the dependency changes state.</p> </li> </ul> <p>Default: <code>HARD</code> </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentDependencyRequirement',
    description:
      'Contains information about a component dependency for a Lambda function component.',
  },
)

export type ComponentDependencyRequirement = Static<typeof ComponentDependencyRequirementSchema>

export const ComponentDependencyMapSchema = Type.Record(
  Type.String(),
  ComponentDependencyRequirementSchema,
  { ref: 'ComponentDependencyMap' },
)

export type ComponentDependencyMap = Static<typeof ComponentDependencyMapSchema>

export const TopicStringSchema = Type.String({ ref: 'TopicString' })

export type TopicString = Static<typeof TopicStringSchema>

export const LambdaEventSourceTypeSchema = Type.Union(
  [Type.Literal('PUB_SUB'), Type.Literal('IOT_CORE')],
  { ref: 'LambdaEventSourceType' },
)

export type LambdaEventSourceType = Static<typeof LambdaEventSourceTypeSchema>

export const LambdaEventSourceSchema = Type.Object(
  {
    topic: Type.Intersect([
      TopicStringSchema,
      Type.Any({ description: 'The topic to which to subscribe to receive event messages.' }),
    ]),
    type: Type.Intersect([
      LambdaEventSourceTypeSchema,
      Type.Any({
        description:
          "<p>The type of event source. Choose from the following options:</p> <ul> <li> <p> <code>PUB_SUB</code> – Subscribe to local publish/subscribe messages. This event source type doesn't support MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> <li> <p> <code>IOT_CORE</code> – Subscribe to Amazon Web Services IoT Core MQTT messages. This event source type supports MQTT wildcards (<code>+</code> and <code>#</code>) in the event source topic.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'LambdaEventSource',
    description:
      'Contains information about an event source for an Lambda function. The event source defines the topics on which this Lambda function subscribes to receive messages that run the function.',
  },
)

export type LambdaEventSource = Static<typeof LambdaEventSourceSchema>

export const LambdaEventSourceListSchema = Type.Array(LambdaEventSourceSchema, {
  ref: 'LambdaEventSourceList',
})

export type LambdaEventSourceList = Static<typeof LambdaEventSourceListSchema>

export const OptionalIntegerSchema = Type.Integer({ ref: 'OptionalInteger' })

export type OptionalInteger = Static<typeof OptionalIntegerSchema>

export const OptionalBooleanSchema = Type.Boolean({ ref: 'OptionalBoolean' })

export type OptionalBoolean = Static<typeof OptionalBooleanSchema>

export const LambdaInputPayloadEncodingTypeSchema = Type.Union(
  [Type.Literal('json'), Type.Literal('binary')],
  { ref: 'LambdaInputPayloadEncodingType' },
)

export type LambdaInputPayloadEncodingType = Static<typeof LambdaInputPayloadEncodingTypeSchema>

export const LambdaExecArgSchema = Type.String({ ref: 'LambdaExecArg' })

export type LambdaExecArg = Static<typeof LambdaExecArgSchema>

export const LambdaExecArgsListSchema = Type.Array(LambdaExecArgSchema, {
  ref: 'LambdaExecArgsList',
})

export type LambdaExecArgsList = Static<typeof LambdaExecArgsListSchema>

export const LambdaEnvironmentVariablesSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'LambdaEnvironmentVariables',
})

export type LambdaEnvironmentVariables = Static<typeof LambdaEnvironmentVariablesSchema>

export const LambdaIsolationModeSchema = Type.Union(
  [Type.Literal('GreengrassContainer'), Type.Literal('NoContainer')],
  { ref: 'LambdaIsolationMode' },
)

export type LambdaIsolationMode = Static<typeof LambdaIsolationModeSchema>

export const FileSystemPathSchema = Type.String({ ref: 'FileSystemPath' })

export type FileSystemPath = Static<typeof FileSystemPathSchema>

export const LambdaFilesystemPermissionSchema = Type.Union(
  [Type.Literal('ro'), Type.Literal('rw')],
  { ref: 'LambdaFilesystemPermission' },
)

export type LambdaFilesystemPermission = Static<typeof LambdaFilesystemPermissionSchema>

export const LambdaVolumeMountSchema = Type.Object(
  {
    sourcePath: Type.Intersect([
      FileSystemPathSchema,
      Type.Any({ description: 'The path to the physical volume in the file system.' }),
    ]),
    destinationPath: Type.Intersect([
      FileSystemPathSchema,
      Type.Any({ description: 'The path to the logical volume in the file system.' }),
    ]),
    permission: Type.Optional(
      Type.Intersect([
        LambdaFilesystemPermissionSchema,
        Type.Any({
          description:
            '<p>The permission to access the volume: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
        }),
      ]),
    ),
    addGroupOwner: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            '<p>Whether or not to add the IoT Greengrass user group as an owner of the volume.</p> <p>Default: <code>false</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaVolumeMount',
    description:
      'Contains information about a volume that Linux processes in a container can access. When you define a volume, the IoT Greengrass Core software mounts the source files to the destination inside the container.',
  },
)

export type LambdaVolumeMount = Static<typeof LambdaVolumeMountSchema>

export const LambdaVolumeListSchema = Type.Array(LambdaVolumeMountSchema, {
  ref: 'LambdaVolumeList',
})

export type LambdaVolumeList = Static<typeof LambdaVolumeListSchema>

export const LambdaDeviceMountSchema = Type.Object(
  {
    path: Type.Intersect([
      FileSystemPathSchema,
      Type.Any({ description: 'The mount path for the device in the file system.' }),
    ]),
    permission: Type.Optional(
      Type.Intersect([
        LambdaFilesystemPermissionSchema,
        Type.Any({
          description:
            '<p>The permission to access the device: read/only (<code>ro</code>) or read/write (<code>rw</code>).</p> <p>Default: <code>ro</code> </p>',
        }),
      ]),
    ),
    addGroupOwner: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            "<p>Whether or not to add the component's system user as an owner of the device.</p> <p>Default: <code>false</code> </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaDeviceMount',
    description:
      'Contains information about a device that Linux processes in a container can access.',
  },
)

export type LambdaDeviceMount = Static<typeof LambdaDeviceMountSchema>

export const LambdaDeviceListSchema = Type.Array(LambdaDeviceMountSchema, {
  ref: 'LambdaDeviceList',
})

export type LambdaDeviceList = Static<typeof LambdaDeviceListSchema>

export const LambdaContainerParamsSchema = Type.Object(
  {
    memorySizeInKB: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            '<p>The memory size of the container, expressed in kilobytes.</p> <p>Default: <code>16384</code> (16 MB)</p>',
        }),
      ]),
    ),
    mountROSysfs: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            "<p>Whether or not the container can read information from the device's <code>/sys</code> folder.</p> <p>Default: <code>false</code> </p>",
        }),
      ]),
    ),
    volumes: Type.Optional(
      Type.Intersect([
        LambdaVolumeListSchema,
        Type.Any({ description: 'The list of volumes that the container can access.' }),
      ]),
    ),
    devices: Type.Optional(
      Type.Intersect([
        LambdaDeviceListSchema,
        Type.Any({ description: 'The list of system devices that the container can access.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaContainerParams',
    description:
      'Contains information about a container in which Lambda functions run on Greengrass core devices.',
  },
)

export type LambdaContainerParams = Static<typeof LambdaContainerParamsSchema>

export const LambdaLinuxProcessParamsSchema = Type.Object(
  {
    isolationMode: Type.Optional(
      Type.Intersect([
        LambdaIsolationModeSchema,
        Type.Any({
          description:
            '<p>The isolation mode for the process that contains the Lambda function. The process can run in an isolated runtime environment inside the IoT Greengrass container, or as a regular process outside any container.</p> <p>Default: <code>GreengrassContainer</code> </p>',
        }),
      ]),
    ),
    containerParams: Type.Optional(
      Type.Intersect([
        LambdaContainerParamsSchema,
        Type.Any({
          description: 'The parameters for the container in which the Lambda function runs.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaLinuxProcessParams',
    description: 'Contains parameters for a Linux process that contains an Lambda function.',
  },
)

export type LambdaLinuxProcessParams = Static<typeof LambdaLinuxProcessParamsSchema>

export const LambdaExecutionParametersSchema = Type.Object(
  {
    eventSources: Type.Optional(
      Type.Intersect([
        LambdaEventSourceListSchema,
        Type.Any({
          description:
            'The list of event sources to which to subscribe to receive work messages. The Lambda function runs when it receives a message from an event source. You can subscribe this function to local publish/subscribe messages and Amazon Web Services IoT Core MQTT messages.',
        }),
      ]),
    ),
    maxQueueSize: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            'The maximum size of the message queue for the Lambda function component. The IoT Greengrass core stores messages in a FIFO (first-in-first-out) queue until it can run the Lambda function to consume each message.',
        }),
      ]),
    ),
    maxInstancesCount: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            'The maximum number of instances that a non-pinned Lambda function can run at the same time.',
        }),
      ]),
    ),
    maxIdleTimeInSeconds: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            'The maximum amount of time in seconds that a non-pinned Lambda function can idle before the IoT Greengrass Core software stops its process.',
        }),
      ]),
    ),
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            'The maximum amount of time in seconds that the Lambda function can process a work item.',
        }),
      ]),
    ),
    statusTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            'The interval in seconds at which a pinned (also known as long-lived) Lambda function component sends status updates to the Lambda manager component.',
        }),
      ]),
    ),
    pinned: Type.Optional(
      Type.Intersect([
        OptionalBooleanSchema,
        Type.Any({
          description:
            '<p>Whether or not the Lambda function is pinned, or long-lived.</p> <ul> <li> <p>A pinned Lambda function starts when IoT Greengrass starts and keeps running in its own container.</p> </li> <li> <p>A non-pinned Lambda function starts only when it receives a work item and exists after it idles for <code>maxIdleTimeInSeconds</code>. If the function has multiple work items, the IoT Greengrass Core software creates multiple instances of the function.</p> </li> </ul> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    inputPayloadEncodingType: Type.Optional(
      Type.Intersect([
        LambdaInputPayloadEncodingTypeSchema,
        Type.Any({
          description:
            '<p>The encoding type that the Lambda function supports.</p> <p>Default: <code>json</code> </p>',
        }),
      ]),
    ),
    execArgs: Type.Optional(
      Type.Intersect([
        LambdaExecArgsListSchema,
        Type.Any({
          description: 'The list of arguments to pass to the Lambda function when it runs.',
        }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        LambdaEnvironmentVariablesSchema,
        Type.Any({
          description:
            'The map of environment variables that are available to the Lambda function when it runs.',
        }),
      ]),
    ),
    linuxProcessParams: Type.Optional(
      Type.Intersect([
        LambdaLinuxProcessParamsSchema,
        Type.Any({
          description: 'The parameters for the Linux process that contains the Lambda function.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaExecutionParameters',
    description: 'Contains parameters for a Lambda function that runs on IoT Greengrass.',
  },
)

export type LambdaExecutionParameters = Static<typeof LambdaExecutionParametersSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const RequestAlreadyInProgressExceptionSchema = Type.Any({
  ref: 'RequestAlreadyInProgressException',
})

export type RequestAlreadyInProgressException = Static<
  typeof RequestAlreadyInProgressExceptionSchema
>

export const IoTJobARNSchema = Type.String({
  ref: 'IoTJobARN',
  pattern: 'arn:[^:]*:iot:[^:]+:[0-9]+:job/.+',
})

export type IoTJobARN = Static<typeof IoTJobARNSchema>

export const CreateDeploymentResponseSchema = Type.Object(
  {
    deploymentId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the deployment.' }),
      ]),
    ),
    iotJobId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The ID of the IoT job that applies the deployment to target devices.',
        }),
      ]),
    ),
    iotJobArn: Type.Optional(
      Type.Intersect([
        IoTJobARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDeploymentResponse' },
)

export type CreateDeploymentResponse = Static<typeof CreateDeploymentResponseSchema>

export const ComponentConfigurationStringSchema = Type.String({
  ref: 'ComponentConfigurationString',
  minLength: 1,
  maxLength: 10485760,
})

export type ComponentConfigurationString = Static<typeof ComponentConfigurationStringSchema>

export const ComponentConfigurationPathSchema = Type.String({
  ref: 'ComponentConfigurationPath',
  minLength: 0,
  maxLength: 256,
})

export type ComponentConfigurationPath = Static<typeof ComponentConfigurationPathSchema>

export const ComponentConfigurationPathListSchema = Type.Array(ComponentConfigurationPathSchema, {
  ref: 'ComponentConfigurationPathList',
})

export type ComponentConfigurationPathList = Static<typeof ComponentConfigurationPathListSchema>

export const ComponentConfigurationUpdateSchema = Type.Object(
  {
    merge: Type.Optional(
      Type.Intersect([
        ComponentConfigurationStringSchema,
        Type.Any({
          description:
            "A serialized JSON string that contains the configuration object to merge to target devices. The core device merges this configuration with the component's existing configuration. If this is the first time a component deploys on a device, the core device merges this configuration with the component's default configuration. This means that the core device keeps it's existing configuration for keys and values that you don't specify in this object. For more information, see <a href=\"https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#merge-configuration-update\">Merge configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.",
        }),
      ]),
    ),
    reset: Type.Optional(
      Type.Intersect([
        ComponentConfigurationPathListSchema,
        Type.Any({
          description:
            'The list of configuration nodes to reset to default values on target devices. Use JSON pointers to specify each node to reset. JSON pointers start with a forward slash (<code>/</code>) and use forward slashes to separate the key for each level in the object. For more information, see the <a href="https://tools.ietf.org/html/rfc6901">JSON pointer specification</a> and <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html#reset-configuration-update">Reset configuration updates</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentConfigurationUpdate',
    description:
      'Contains information about a deployment\'s update to a component\'s configuration on Greengrass core devices. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  },
)

export type ComponentConfigurationUpdate = Static<typeof ComponentConfigurationUpdateSchema>

export const MemorySchema = Type.Integer({
  ref: 'Memory',
  minimum: 0,
  maximum: 9223372036854772000,
})

export type Memory = Static<typeof MemorySchema>

export const CPUSchema = Type.Number({ ref: 'CPU', minimum: 0 })

export type CPU = Static<typeof CPUSchema>

export const SystemResourceLimitsSchema = Type.Object(
  {
    memory: Type.Optional(
      Type.Intersect([
        MemorySchema,
        Type.Any({
          description:
            "The maximum amount of RAM, expressed in kilobytes, that a component's processes can use on the core device.",
        }),
      ]),
    ),
    cpus: Type.Optional(
      Type.Intersect([
        CPUSchema,
        Type.Any({
          description:
            "The maximum amount of CPU time that a component's processes can use on the core device. A core device's total CPU time is equivalent to the device's number of CPU cores. For example, on a core device with 4 CPU cores, you can set this value to <code>2</code> to limit the component's processes to 50 percent usage of each CPU core. On a device with 1 CPU core, you can set this value to <code>0.25</code> to limit the component's processes to 25 percent usage of the CPU. If you set this value to a number greater than the number of CPU cores, the IoT Greengrass Core software doesn't limit the component's CPU usage.",
        }),
      ]),
    ),
  },
  {
    ref: 'SystemResourceLimits',
    description:
      'Contains information about system resource limits that the IoT Greengrass Core software applies to a component\'s processes. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.',
  },
)

export type SystemResourceLimits = Static<typeof SystemResourceLimitsSchema>

export const ComponentRunWithSchema = Type.Object(
  {
    posixUser: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The POSIX system user and, optionally, group to use to run this component on Linux core devices. The user, and group if specified, must exist on each Linux core device. Specify the user and group separated by a colon (<code>:</code>) in the following format: <code>user:group</code>. The group is optional. If you don\'t specify a group, the IoT Greengrass Core software uses the primary user for the group.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system user and group that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
        }),
      ]),
    ),
    systemResourceLimits: Type.Optional(
      Type.Intersect([
        SystemResourceLimitsSchema,
        Type.Any({
          description:
            '<p>The system resource limits to apply to this component\'s process on the core device. IoT Greengrass currently supports this feature on only Linux core devices.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default system resource limits that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.</p>',
        }),
      ]),
    ),
    windowsUser: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The Windows user to use to run this component on Windows core devices. The user must exist on each Windows core device, and its name and password must be in the LocalSystem account\'s Credentials Manager instance.</p> <p>If you omit this parameter, the IoT Greengrass Core software uses the default Windows user that you configure on the Greengrass nucleus component. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentRunWith',
    description:
      'Contains information system user and group that the IoT Greengrass Core software uses to run component processes on the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  },
)

export type ComponentRunWith = Static<typeof ComponentRunWithSchema>

export const ComponentDeploymentSpecificationSchema = Type.Object(
  {
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    configurationUpdate: Type.Optional(
      Type.Intersect([
        ComponentConfigurationUpdateSchema,
        Type.Any({
          description:
            'The configuration updates to deploy for the component. You can define <i>reset</i> updates and <i>merge</i> updates. A reset updates the keys that you specify to the default configuration for the component. A merge updates the core device\'s component configuration with the keys and values that you specify. The IoT Greengrass Core software applies reset updates before it applies merge updates. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
    runWith: Type.Optional(
      Type.Intersect([
        ComponentRunWithSchema,
        Type.Any({
          description:
            'The system user and group that the IoT Greengrass Core software uses to run component processes on the core device. If you omit this parameter, the IoT Greengrass Core software uses the system user and group that you configure for the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentDeploymentSpecification',
    description: 'Contains information about a component to deploy.',
  },
)

export type ComponentDeploymentSpecification = Static<typeof ComponentDeploymentSpecificationSchema>

export const IoTJobRolloutBaseRatePerMinuteSchema = Type.Integer({
  ref: 'IoTJobRolloutBaseRatePerMinute',
  minimum: 1,
  maximum: 1000,
})

export type IoTJobRolloutBaseRatePerMinute = Static<typeof IoTJobRolloutBaseRatePerMinuteSchema>

export const IoTJobRolloutIncrementFactorSchema = Type.Number({
  ref: 'IoTJobRolloutIncrementFactor',
  minimum: 1,
  maximum: 5,
})

export type IoTJobRolloutIncrementFactor = Static<typeof IoTJobRolloutIncrementFactorSchema>

export const IoTJobNumberOfThingsSchema = Type.Integer({ ref: 'IoTJobNumberOfThings', minimum: 1 })

export type IoTJobNumberOfThings = Static<typeof IoTJobNumberOfThingsSchema>

export const IoTJobRateIncreaseCriteriaSchema = Type.Object(
  {
    numberOfNotifiedThings: Type.Optional(
      Type.Intersect([
        IoTJobNumberOfThingsSchema,
        Type.Any({
          description:
            'The number of devices to receive the job notification before the rollout rate increases.',
        }),
      ]),
    ),
    numberOfSucceededThings: Type.Optional(
      Type.Intersect([
        IoTJobNumberOfThingsSchema,
        Type.Any({
          description:
            'The number of devices to successfully run the configuration job before the rollout rate increases.',
        }),
      ]),
    ),
  },
  {
    ref: 'IoTJobRateIncreaseCriteria',
    description:
      'Contains information about criteria to meet before a job increases its rollout rate. Specify either <code>numberOfNotifiedThings</code> or <code>numberOfSucceededThings</code>.',
  },
)

export type IoTJobRateIncreaseCriteria = Static<typeof IoTJobRateIncreaseCriteriaSchema>

export const IoTJobExponentialRolloutRateSchema = Type.Object(
  {
    baseRatePerMinute: Type.Intersect([
      IoTJobRolloutBaseRatePerMinuteSchema,
      Type.Any({
        description:
          'The minimum number of devices that receive a pending job notification, per minute, when the job starts. This parameter defines the initial rollout rate of the job.',
      }),
    ]),
    incrementFactor: Type.Intersect([
      IoTJobRolloutIncrementFactorSchema,
      Type.Any({
        description:
          '<p>The exponential factor to increase the rollout rate for the job.</p> <p>This parameter supports up to one digit after the decimal (for example, you can specify <code>1.5</code>, but not <code>1.55</code>).</p>',
      }),
    ]),
    rateIncreaseCriteria: Type.Intersect([
      IoTJobRateIncreaseCriteriaSchema,
      Type.Any({ description: 'The criteria to increase the rollout rate for the job.' }),
    ]),
  },
  {
    ref: 'IoTJobExponentialRolloutRate',
    description:
      'Contains information about an exponential rollout rate for a configuration deployment job.',
  },
)

export type IoTJobExponentialRolloutRate = Static<typeof IoTJobExponentialRolloutRateSchema>

export const IoTJobMaxExecutionsPerMinSchema = Type.Integer({
  ref: 'IoTJobMaxExecutionsPerMin',
  minimum: 1,
  maximum: 1000,
})

export type IoTJobMaxExecutionsPerMin = Static<typeof IoTJobMaxExecutionsPerMinSchema>

export const IoTJobExecutionsRolloutConfigSchema = Type.Object(
  {
    exponentialRate: Type.Optional(
      Type.Intersect([
        IoTJobExponentialRolloutRateSchema,
        Type.Any({ description: 'The exponential rate to increase the job rollout rate.' }),
      ]),
    ),
    maximumPerMinute: Type.Optional(
      Type.Intersect([
        IoTJobMaxExecutionsPerMinSchema,
        Type.Any({
          description:
            'The maximum number of devices that receive a pending job notification, per minute.',
        }),
      ]),
    ),
  },
  {
    ref: 'IoTJobExecutionsRolloutConfig',
    description:
      'Contains information about the rollout configuration for a job. This configuration defines the rate at which the job deploys a configuration to a fleet of target devices.',
  },
)

export type IoTJobExecutionsRolloutConfig = Static<typeof IoTJobExecutionsRolloutConfigSchema>

export const IoTJobExecutionFailureTypeSchema = Type.Union(
  [
    Type.Literal('FAILED'),
    Type.Literal('REJECTED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('ALL'),
  ],
  { ref: 'IoTJobExecutionFailureType' },
)

export type IoTJobExecutionFailureType = Static<typeof IoTJobExecutionFailureTypeSchema>

export const IoTJobAbortActionSchema = Type.Literal('CANCEL', { ref: 'IoTJobAbortAction' })

export type IoTJobAbortAction = Static<typeof IoTJobAbortActionSchema>

export const IoTJobAbortThresholdPercentageSchema = Type.Number({
  ref: 'IoTJobAbortThresholdPercentage',
  maximum: 100,
})

export type IoTJobAbortThresholdPercentage = Static<typeof IoTJobAbortThresholdPercentageSchema>

export const IoTJobMinimumNumberOfExecutedThingsSchema = Type.Integer({
  ref: 'IoTJobMinimumNumberOfExecutedThings',
  minimum: 1,
})

export type IoTJobMinimumNumberOfExecutedThings = Static<
  typeof IoTJobMinimumNumberOfExecutedThingsSchema
>

export const IoTJobAbortCriteriaSchema = Type.Object(
  {
    failureType: Type.Intersect([
      IoTJobExecutionFailureTypeSchema,
      Type.Any({ description: 'The type of job deployment failure that can cancel a job.' }),
    ]),
    action: Type.Intersect([
      IoTJobAbortActionSchema,
      Type.Any({ description: 'The action to perform when the criteria are met.' }),
    ]),
    thresholdPercentage: Type.Intersect([
      IoTJobAbortThresholdPercentageSchema,
      Type.Any({
        description:
          '<p>The minimum percentage of <code>failureType</code> failures that occur before the job can cancel.</p> <p>This parameter supports up to two digits after the decimal (for example, you can specify <code>10.9</code> or <code>10.99</code>, but not <code>10.999</code>).</p>',
      }),
    ]),
    minNumberOfExecutedThings: Type.Intersect([
      IoTJobMinimumNumberOfExecutedThingsSchema,
      Type.Any({
        description:
          'The minimum number of things that receive the configuration before the job can cancel.',
      }),
    ]),
  },
  {
    ref: 'IoTJobAbortCriteria',
    description:
      '<p>Contains criteria that define when and how to cancel a job.</p> <p>The deployment stops if the following conditions are true:</p> <ol> <li> <p>The number of things that receive the deployment exceeds the <code>minNumberOfExecutedThings</code>.</p> </li> <li> <p>The percentage of failures with type <code>failureType</code> exceeds the <code>thresholdPercentage</code>.</p> </li> </ol>',
  },
)

export type IoTJobAbortCriteria = Static<typeof IoTJobAbortCriteriaSchema>

export const IoTJobAbortCriteriaListSchema = Type.Array(IoTJobAbortCriteriaSchema, {
  ref: 'IoTJobAbortCriteriaList',
  minItems: 1,
})

export type IoTJobAbortCriteriaList = Static<typeof IoTJobAbortCriteriaListSchema>

export const IoTJobAbortConfigSchema = Type.Object(
  {
    criteriaList: Type.Intersect([
      IoTJobAbortCriteriaListSchema,
      Type.Any({
        description:
          'The list of criteria that define when and how to cancel the configuration deployment.',
      }),
    ]),
  },
  {
    ref: 'IoTJobAbortConfig',
    description:
      'Contains a list of criteria that define when and how to cancel a configuration deployment.',
  },
)

export type IoTJobAbortConfig = Static<typeof IoTJobAbortConfigSchema>

export const IoTJobInProgressTimeoutInMinutesSchema = Type.Integer({
  ref: 'IoTJobInProgressTimeoutInMinutes',
})

export type IoTJobInProgressTimeoutInMinutes = Static<typeof IoTJobInProgressTimeoutInMinutesSchema>

export const IoTJobTimeoutConfigSchema = Type.Object(
  {
    inProgressTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        IoTJobInProgressTimeoutInMinutesSchema,
        Type.Any({
          description:
            "<p>The amount of time, in minutes, that devices have to complete the job. The timer starts when the job status is set to <code>IN_PROGRESS</code>. If the job status doesn't change to a terminal state before the time expires, then the job status is set to <code>TIMED_OUT</code>.</p> <p>The timeout interval must be between 1 minute and 7 days (10080 minutes).</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'IoTJobTimeoutConfig',
    description: 'Contains information about the timeout configuration for a job.',
  },
)

export type IoTJobTimeoutConfig = Static<typeof IoTJobTimeoutConfigSchema>

export const DeploymentFailureHandlingPolicySchema = Type.Union(
  [Type.Literal('ROLLBACK'), Type.Literal('DO_NOTHING')],
  { ref: 'DeploymentFailureHandlingPolicy' },
)

export type DeploymentFailureHandlingPolicy = Static<typeof DeploymentFailureHandlingPolicySchema>

export const DeploymentComponentUpdatePolicyActionSchema = Type.Union(
  [Type.Literal('NOTIFY_COMPONENTS'), Type.Literal('SKIP_NOTIFY_COMPONENTS')],
  { ref: 'DeploymentComponentUpdatePolicyAction' },
)

export type DeploymentComponentUpdatePolicyAction = Static<
  typeof DeploymentComponentUpdatePolicyActionSchema
>

export const DeploymentComponentUpdatePolicySchema = Type.Object(
  {
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            "<p>The amount of time in seconds that each component on a device has to report that it's safe to update. If the component waits for longer than this timeout, then the deployment proceeds on the device.</p> <p>Default: <code>60</code> </p>",
        }),
      ]),
    ),
    action: Type.Optional(
      Type.Intersect([
        DeploymentComponentUpdatePolicyActionSchema,
        Type.Any({
          description:
            '<p>Whether or not to notify components and wait for components to become safe to update. Choose from the following options:</p> <ul> <li> <p> <code>NOTIFY_COMPONENTS</code> – The deployment notifies each component before it stops and updates that component. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetocomponentupdates">SubscribeToComponentUpdates</a> IPC operation to receive these notifications. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-defercomponentupdate">DeferComponentUpdate</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.</p> </li> <li> <p> <code>SKIP_NOTIFY_COMPONENTS</code> – The deployment doesn\'t notify components or wait for them to be safe to update.</p> </li> </ul> <p>Default: <code>NOTIFY_COMPONENTS</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentComponentUpdatePolicy',
    description:
      "<p>Contains information about a deployment's policy that defines when components are safe to update.</p> <p>Each component on a device can report whether or not it's ready to update. After a component and its dependencies are ready, they can apply the update in the deployment. You can configure whether or not the deployment notifies components of an update and waits for a response. You specify the amount of time each component has to respond to the update notification.</p>",
  },
)

export type DeploymentComponentUpdatePolicy = Static<typeof DeploymentComponentUpdatePolicySchema>

export const DeploymentConfigurationValidationPolicySchema = Type.Object(
  {
    timeoutInSeconds: Type.Optional(
      Type.Intersect([
        OptionalIntegerSchema,
        Type.Any({
          description:
            '<p>The amount of time in seconds that a component can validate its configuration updates. If the validation time exceeds this timeout, then the deployment proceeds for the device.</p> <p>Default: <code>30</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentConfigurationValidationPolicy',
    description:
      'Contains information about how long a component on a core device can validate its configuration updates before it times out. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetovalidateconfigurationupdates">SubscribeToValidateConfigurationUpdates</a> IPC operation to receive notifications when a deployment specifies a configuration update. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-sendconfigurationvalidityreport">SendConfigurationValidityReport</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  },
)

export type DeploymentConfigurationValidationPolicy = Static<
  typeof DeploymentConfigurationValidationPolicySchema
>

export const PublisherStringSchema = Type.String({ ref: 'PublisherString' })

export type PublisherString = Static<typeof PublisherStringSchema>

export const DescriptionStringSchema = Type.String({ ref: 'DescriptionString' })

export type DescriptionString = Static<typeof DescriptionStringSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeComponentResponseSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ComponentVersionARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
      ]),
    ),
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    creationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the component was created, expressed in ISO 8601 format.',
        }),
      ]),
    ),
    publisher: Type.Optional(
      Type.Intersect([
        PublisherStringSchema,
        Type.Any({ description: 'The publisher of the component version.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the component version.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CloudComponentStatusSchema,
        Type.Any({
          description:
            'The status of the component version in IoT Greengrass V2. This status is different from the status of the component on a core device.',
        }),
      ]),
    ),
    platforms: Type.Optional(
      Type.Intersect([
        ComponentPlatformListSchema,
        Type.Any({ description: 'The platforms that the component version supports.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComponentResponse' },
)

export type DescribeComponentResponse = Static<typeof DescribeComponentResponseSchema>

export const DisassociateServiceRoleFromAccountResponseSchema = Type.Object(
  {
    disassociatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time when the service role was disassociated from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateServiceRoleFromAccountResponse' },
)

export type DisassociateServiceRoleFromAccountResponse = Static<
  typeof DisassociateServiceRoleFromAccountResponseSchema
>

export const RecipeOutputFormatSchema = Type.Union([Type.Literal('JSON'), Type.Literal('YAML')], {
  ref: 'RecipeOutputFormat',
})

export type RecipeOutputFormat = Static<typeof RecipeOutputFormatSchema>

export const RecipeBlobSchema = Type.String({ ref: 'RecipeBlob' })

export type RecipeBlob = Static<typeof RecipeBlobSchema>

export const GetComponentResponseSchema = Type.Object(
  {
    recipeOutputFormat: Type.Intersect([
      RecipeOutputFormatSchema,
      Type.Any({ description: 'The format of the recipe.' }),
    ]),
    recipe: Type.Intersect([
      RecipeBlobSchema,
      Type.Any({ description: 'The recipe of the component version.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'GetComponentResponse' },
)

export type GetComponentResponse = Static<typeof GetComponentResponseSchema>

export const GetComponentVersionArtifactResponseSchema = Type.Object(
  {
    preSignedUrl: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The URL of the artifact.' }),
    ]),
  },
  { ref: 'GetComponentVersionArtifactResponse' },
)

export type GetComponentVersionArtifactResponse = Static<
  typeof GetComponentVersionArtifactResponseSchema
>

export const PortNumberIntSchema = Type.Integer({
  ref: 'PortNumberInt',
  minimum: 0,
  maximum: 65535,
})

export type PortNumberInt = Static<typeof PortNumberIntSchema>

export const ConnectivityInfoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'An ID for the connectivity information.' }),
      ]),
    ),
    hostAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IP address or DNS address where client devices can connect to an MQTT broker on the Greengrass core device.',
        }),
      ]),
    ),
    portNumber: Type.Optional(
      Type.Intersect([
        PortNumberIntSchema,
        Type.Any({
          description:
            'The port where the MQTT broker operates on the core device. This port is typically 8883, which is the default port for the MQTT broker component that runs on core devices.',
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Additional metadata to provide to client devices that connect to this core device.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectivityInfo',
    description:
      'Contains information about an endpoint and port where client devices can connect to an MQTT broker on a Greengrass core device.',
  },
)

export type ConnectivityInfo = Static<typeof ConnectivityInfoSchema>

export const ConnectivityInfoListSchema = Type.Array(ConnectivityInfoSchema, {
  ref: 'connectivityInfoList',
})

export type ConnectivityInfoList = Static<typeof ConnectivityInfoListSchema>

export const GetConnectivityInfoResponseSchema = Type.Object(
  {
    connectivityInfo: Type.Optional(
      Type.Intersect([
        ConnectivityInfoListSchema,
        Type.Any({ description: 'The connectivity information for the core device.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message about the connectivity information request.' }),
      ]),
    ),
  },
  { ref: 'GetConnectivityInfoResponse' },
)

export type GetConnectivityInfoResponse = Static<typeof GetConnectivityInfoResponseSchema>

export const CoreDeviceThingNameSchema = Type.String({
  ref: 'CoreDeviceThingName',
  minLength: 1,
  maxLength: 128,
})

export type CoreDeviceThingName = Static<typeof CoreDeviceThingNameSchema>

export const GGCVersionSchema = Type.String({ ref: 'GGCVersion', minLength: 1, maxLength: 255 })

export type GGCVersion = Static<typeof GGCVersionSchema>

export const CoreDevicePlatformStringSchema = Type.String({
  ref: 'CoreDevicePlatformString',
  minLength: 1,
  maxLength: 255,
})

export type CoreDevicePlatformString = Static<typeof CoreDevicePlatformStringSchema>

export const CoreDeviceArchitectureStringSchema = Type.String({
  ref: 'CoreDeviceArchitectureString',
  minLength: 1,
  maxLength: 255,
})

export type CoreDeviceArchitectureString = Static<typeof CoreDeviceArchitectureStringSchema>

export const CoreDeviceStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')],
  { ref: 'CoreDeviceStatus' },
)

export type CoreDeviceStatus = Static<typeof CoreDeviceStatusSchema>

export const GetCoreDeviceResponseSchema = Type.Object(
  {
    coreDeviceThingName: Type.Optional(
      Type.Intersect([
        CoreDeviceThingNameSchema,
        Type.Any({
          description: 'The name of the core device. This is also the name of the IoT thing.',
        }),
      ]),
    ),
    coreVersion: Type.Optional(
      Type.Intersect([
        GGCVersionSchema,
        Type.Any({
          description:
            'The version of the IoT Greengrass Core software that the core device runs. This version is equivalent to the version of the Greengrass nucleus component that runs on the core device. For more information, see the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/greengrass-nucleus-component.html">Greengrass nucleus component</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        CoreDevicePlatformStringSchema,
        Type.Any({ description: 'The operating system platform that the core device runs.' }),
      ]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        CoreDeviceArchitectureStringSchema,
        Type.Any({ description: 'The computer architecture of the core device.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CoreDeviceStatusSchema,
        Type.Any({
          description:
            '<p>The status of the core device. The core device status can be:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
        }),
      ]),
    ),
    lastStatusUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time at which the core device's status last updated, expressed in ISO 8601 format.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'GetCoreDeviceResponse' },
)

export type GetCoreDeviceResponse = Static<typeof GetCoreDeviceResponseSchema>

export const TargetARNSchema = Type.String({
  ref: 'TargetARN',
  pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)/.+',
})

export type TargetARN = Static<typeof TargetARNSchema>

export const NullableStringSchema = Type.String({ ref: 'NullableString' })

export type NullableString = Static<typeof NullableStringSchema>

export const DeploymentStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELED'),
    Type.Literal('FAILED'),
    Type.Literal('INACTIVE'),
  ],
  { ref: 'DeploymentStatus' },
)

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const ComponentDeploymentSpecificationsSchema = Type.Record(
  Type.String(),
  ComponentDeploymentSpecificationSchema,
  { ref: 'ComponentDeploymentSpecifications' },
)

export type ComponentDeploymentSpecifications = Static<
  typeof ComponentDeploymentSpecificationsSchema
>

export const DeploymentPoliciesSchema = Type.Object(
  {
    failureHandlingPolicy: Type.Optional(
      Type.Intersect([
        DeploymentFailureHandlingPolicySchema,
        Type.Any({
          description:
            '<p>The failure handling policy for the configuration deployment. This policy defines what to do if the deployment fails.</p> <p>Default: <code>ROLLBACK</code> </p>',
        }),
      ]),
    ),
    componentUpdatePolicy: Type.Optional(
      Type.Intersect([
        DeploymentComponentUpdatePolicySchema,
        Type.Any({
          description:
            "The component update policy for the configuration deployment. This policy defines when it's safe to deploy the configuration to devices.",
        }),
      ]),
    ),
    configurationValidationPolicy: Type.Optional(
      Type.Intersect([
        DeploymentConfigurationValidationPolicySchema,
        Type.Any({
          description:
            'The configuration validation policy for the configuration deployment. This policy defines how long each component has to validate its configure updates.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentPolicies',
    description:
      'Contains information about policies that define how a deployment updates components and handles failure.',
  },
)

export type DeploymentPolicies = Static<typeof DeploymentPoliciesSchema>

export const DeploymentIoTJobConfigurationSchema = Type.Object(
  {
    jobExecutionsRolloutConfig: Type.Optional(
      Type.Intersect([
        IoTJobExecutionsRolloutConfigSchema,
        Type.Any({
          description:
            'The rollout configuration for the job. This configuration defines the rate at which the job rolls out to the fleet of target devices.',
        }),
      ]),
    ),
    abortConfig: Type.Optional(
      Type.Intersect([
        IoTJobAbortConfigSchema,
        Type.Any({
          description:
            'The stop configuration for the job. This configuration defines when and how to stop a job rollout.',
        }),
      ]),
    ),
    timeoutConfig: Type.Optional(
      Type.Intersect([
        IoTJobTimeoutConfigSchema,
        Type.Any({
          description:
            'The timeout configuration for the job. This configuration defines the amount of time each device has to complete the job.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeploymentIoTJobConfiguration',
    description: 'Contains information about an IoT job configuration.',
  },
)

export type DeploymentIoTJobConfiguration = Static<typeof DeploymentIoTJobConfigurationSchema>

export const IsLatestForTargetSchema = Type.Boolean({ ref: 'IsLatestForTarget' })

export type IsLatestForTarget = Static<typeof IsLatestForTargetSchema>

export const ThingGroupARNSchema = Type.String({
  ref: 'ThingGroupARN',
  pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+',
})

export type ThingGroupARN = Static<typeof ThingGroupARNSchema>

export const GetDeploymentResponseSchema = Type.Object(
  {
    targetArn: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The revision number of the deployment.' }),
      ]),
    ),
    deploymentId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the deployment.' }),
      ]),
    ),
    deploymentName: Type.Optional(
      Type.Intersect([
        NullableStringSchema,
        Type.Any({ description: 'The name of the deployment.' }),
      ]),
    ),
    deploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment.' }),
      ]),
    ),
    iotJobId: Type.Optional(
      Type.Intersect([
        NullableStringSchema,
        Type.Any({
          description: 'The ID of the IoT job that applies the deployment to target devices.',
        }),
      ]),
    ),
    iotJobArn: Type.Optional(
      Type.Intersect([
        IoTJobARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        }),
      ]),
    ),
    components: Type.Optional(
      Type.Intersect([
        ComponentDeploymentSpecificationsSchema,
        Type.Any({
          description:
            "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        }),
      ]),
    ),
    deploymentPolicies: Type.Optional(
      Type.Intersect([
        DeploymentPoliciesSchema,
        Type.Any({
          description:
            'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
        }),
      ]),
    ),
    iotJobConfiguration: Type.Optional(
      Type.Intersect([
        DeploymentIoTJobConfigurationSchema,
        Type.Any({
          description:
            'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
        }),
      ]),
    ),
    creationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the deployment was created, expressed in ISO 8601 format.',
        }),
      ]),
    ),
    isLatestForTarget: Type.Optional(
      Type.Intersect([
        IsLatestForTargetSchema,
        Type.Any({
          description: 'Whether or not the deployment is the latest revision for its target.',
        }),
      ]),
    ),
    parentTargetArn: Type.Optional(
      Type.Intersect([
        ThingGroupARNSchema,
        Type.Any({
          description:
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeploymentResponse' },
)

export type GetDeploymentResponse = Static<typeof GetDeploymentResponseSchema>

export const GetServiceRoleForAccountResponseSchema = Type.Object(
  {
    associatedAt: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The time when the service role was associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the service role that is associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceRoleForAccountResponse' },
)

export type GetServiceRoleForAccountResponse = Static<typeof GetServiceRoleForAccountResponseSchema>

export const AssociatedClientDeviceSchema = Type.Object(
  {
    thingName: Type.Optional(
      Type.Intersect([
        IoTThingNameSchema,
        Type.Any({
          description: 'The name of the IoT thing that represents the associated client device.',
        }),
      ]),
    ),
    associationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that the client device was associated, expressed in ISO 8601 format.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociatedClientDevice',
    description:
      'Contains information about a client device that is associated to a core device for cloud discovery.',
  },
)

export type AssociatedClientDevice = Static<typeof AssociatedClientDeviceSchema>

export const AssociatedClientDeviceListSchema = Type.Array(AssociatedClientDeviceSchema, {
  ref: 'AssociatedClientDeviceList',
  minItems: 1,
  maxItems: 100,
})

export type AssociatedClientDeviceList = Static<typeof AssociatedClientDeviceListSchema>

export const NextTokenStringSchema = Type.String({ ref: 'NextTokenString' })

export type NextTokenString = Static<typeof NextTokenStringSchema>

export const ListClientDevicesAssociatedWithCoreDeviceResponseSchema = Type.Object(
  {
    associatedClientDevices: Type.Optional(
      Type.Intersect([
        AssociatedClientDeviceListSchema,
        Type.Any({
          description:
            'A list that describes the client devices that are associated with the core device.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListClientDevicesAssociatedWithCoreDeviceResponse' },
)

export type ListClientDevicesAssociatedWithCoreDeviceResponse = Static<
  typeof ListClientDevicesAssociatedWithCoreDeviceResponseSchema
>

export const ComponentVersionListItemSchema = Type.Object(
  {
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentVersionListItem',
    description: 'Contains information about a component version in a list.',
  },
)

export type ComponentVersionListItem = Static<typeof ComponentVersionListItemSchema>

export const ComponentVersionListSchema = Type.Array(ComponentVersionListItemSchema, {
  ref: 'ComponentVersionList',
})

export type ComponentVersionList = Static<typeof ComponentVersionListSchema>

export const ListComponentVersionsResponseSchema = Type.Object(
  {
    componentVersions: Type.Optional(
      Type.Intersect([
        ComponentVersionListSchema,
        Type.Any({ description: 'A list of versions that exist for the component.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentVersionsResponse' },
)

export type ListComponentVersionsResponse = Static<typeof ListComponentVersionsResponseSchema>

export const ComponentARNSchema = Type.String({
  ref: 'ComponentARN',
  pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+',
})

export type ComponentARN = Static<typeof ComponentARNSchema>

export const ComponentLatestVersionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ComponentVersionARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    creationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the component was created, expressed in ISO 8601 format.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The description of the component version.' }),
      ]),
    ),
    publisher: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The publisher of the component version.' }),
      ]),
    ),
    platforms: Type.Optional(
      Type.Intersect([
        ComponentPlatformListSchema,
        Type.Any({ description: 'The platforms that the component version supports.' }),
      ]),
    ),
  },
  {
    ref: 'ComponentLatestVersion',
    description: 'Contains information about the latest version of a component.',
  },
)

export type ComponentLatestVersion = Static<typeof ComponentLatestVersionSchema>

export const ComponentSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ComponentARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
      ]),
    ),
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    latestVersion: Type.Optional(
      Type.Intersect([
        ComponentLatestVersionSchema,
        Type.Any({ description: 'The latest version of the component and its details.' }),
      ]),
    ),
  },
  { ref: 'Component', description: 'Contains information about a component.' },
)

export type Component = Static<typeof ComponentSchema>

export const ComponentListSchema = Type.Array(ComponentSchema, { ref: 'ComponentList' })

export type ComponentList = Static<typeof ComponentListSchema>

export const ListComponentsResponseSchema = Type.Object(
  {
    components: Type.Optional(
      Type.Intersect([
        ComponentListSchema,
        Type.Any({ description: 'A list that summarizes each component.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListComponentsResponse' },
)

export type ListComponentsResponse = Static<typeof ListComponentsResponseSchema>

export const CoreDeviceSchema = Type.Object(
  {
    coreDeviceThingName: Type.Optional(
      Type.Intersect([
        CoreDeviceThingNameSchema,
        Type.Any({
          description: 'The name of the core device. This is also the name of the IoT thing.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        CoreDeviceStatusSchema,
        Type.Any({
          description:
            '<p>The status of the core device. Core devices can have the following statuses:</p> <ul> <li> <p> <code>HEALTHY</code> – The IoT Greengrass Core software and all components run on the core device without issue.</p> </li> <li> <p> <code>UNHEALTHY</code> – The IoT Greengrass Core software or a component is in a failed state on the core device.</p> </li> </ul>',
        }),
      ]),
    ),
    lastStatusUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The time at which the core device's status last updated, expressed in ISO 8601 format.",
        }),
      ]),
    ),
  },
  {
    ref: 'CoreDevice',
    description:
      'Contains information about a Greengrass core device, which is an IoT thing that runs the IoT Greengrass Core software.',
  },
)

export type CoreDevice = Static<typeof CoreDeviceSchema>

export const CoreDevicesListSchema = Type.Array(CoreDeviceSchema, { ref: 'CoreDevicesList' })

export type CoreDevicesList = Static<typeof CoreDevicesListSchema>

export const ListCoreDevicesResponseSchema = Type.Object(
  {
    coreDevices: Type.Optional(
      Type.Intersect([
        CoreDevicesListSchema,
        Type.Any({ description: 'A list that summarizes each core device.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListCoreDevicesResponse' },
)

export type ListCoreDevicesResponse = Static<typeof ListCoreDevicesResponseSchema>

export const DeploymentSchema = Type.Object(
  {
    targetArn: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The revision number of the deployment.' }),
      ]),
    ),
    deploymentId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The ID of the deployment.' }),
      ]),
    ),
    deploymentName: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'The name of the deployment.' }),
      ]),
    ),
    creationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the deployment was created, expressed in ISO 8601 format.',
        }),
      ]),
    ),
    deploymentStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({ description: 'The status of the deployment.' }),
      ]),
    ),
    isLatestForTarget: Type.Optional(
      Type.Intersect([
        IsLatestForTargetSchema,
        Type.Any({
          description: 'Whether or not the deployment is the latest revision for its target.',
        }),
      ]),
    ),
    parentTargetArn: Type.Optional(
      Type.Intersect([
        ThingGroupARNSchema,
        Type.Any({
          description:
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        }),
      ]),
    ),
  },
  { ref: 'Deployment', description: 'Contains information about a deployment.' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentListSchema = Type.Array(DeploymentSchema, { ref: 'DeploymentList' })

export type DeploymentList = Static<typeof DeploymentListSchema>

export const ListDeploymentsResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Intersect([
        DeploymentListSchema,
        Type.Any({ description: 'A list that summarizes each deployment.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDeploymentsResponse' },
)

export type ListDeploymentsResponse = Static<typeof ListDeploymentsResponseSchema>

export const DeploymentIDSchema = Type.String({ ref: 'DeploymentID' })

export type DeploymentID = Static<typeof DeploymentIDSchema>

export const DeploymentNameSchema = Type.String({ ref: 'DeploymentName' })

export type DeploymentName = Static<typeof DeploymentNameSchema>

export const IoTJobIdSchema = Type.String({ ref: 'IoTJobId', minLength: 1, maxLength: 255 })

export type IoTJobId = Static<typeof IoTJobIdSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 1, maxLength: 500 })

export type Description = Static<typeof DescriptionSchema>

export const EffectiveDeploymentExecutionStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('QUEUED'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('CANCELED'),
    Type.Literal('REJECTED'),
    Type.Literal('SUCCEEDED'),
  ],
  { ref: 'EffectiveDeploymentExecutionStatus' },
)

export type EffectiveDeploymentExecutionStatus = Static<
  typeof EffectiveDeploymentExecutionStatusSchema
>

export const ReasonSchema = Type.String({ ref: 'Reason' })

export type Reason = Static<typeof ReasonSchema>

export const EffectiveDeploymentErrorCodeSchema = Type.String({
  ref: 'EffectiveDeploymentErrorCode',
  minLength: 1,
  maxLength: 255,
})

export type EffectiveDeploymentErrorCode = Static<typeof EffectiveDeploymentErrorCodeSchema>

export const EffectiveDeploymentErrorStackSchema = Type.Array(EffectiveDeploymentErrorCodeSchema, {
  ref: 'EffectiveDeploymentErrorStack',
})

export type EffectiveDeploymentErrorStack = Static<typeof EffectiveDeploymentErrorStackSchema>

export const EffectiveDeploymentErrorTypeSchema = Type.String({
  ref: 'EffectiveDeploymentErrorType',
  minLength: 1,
  maxLength: 255,
})

export type EffectiveDeploymentErrorType = Static<typeof EffectiveDeploymentErrorTypeSchema>

export const EffectiveDeploymentErrorTypeListSchema = Type.Array(
  EffectiveDeploymentErrorTypeSchema,
  { ref: 'EffectiveDeploymentErrorTypeList' },
)

export type EffectiveDeploymentErrorTypeList = Static<typeof EffectiveDeploymentErrorTypeListSchema>

export const EffectiveDeploymentStatusDetailsSchema = Type.Object(
  {
    errorStack: Type.Optional(
      Type.Intersect([
        EffectiveDeploymentErrorStackSchema,
        Type.Any({
          description:
            'Contains an ordered list of short error codes that range from the most generic error to the most specific one. The error codes describe the reason for failure whenever the <code>coreDeviceExecutionStatus</code> is in a failed state. The response will be an empty list if there is no error.',
        }),
      ]),
    ),
    errorTypes: Type.Optional(
      Type.Intersect([
        EffectiveDeploymentErrorTypeListSchema,
        Type.Any({
          description:
            'Contains tags which describe the error. You can use the error types to classify errors to assist with remediating the failure. The response will be an empty list if there is no error.',
        }),
      ]),
    ),
  },
  {
    ref: 'EffectiveDeploymentStatusDetails',
    description:
      '<p>Contains all error-related information for the deployment record. The status details will be null if the deployment is in a success state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>errorStack</code> and <code>errorTypes</code> response. This field will not be returned for earlier Greengrass nucleus versions.</p> </note>',
  },
)

export type EffectiveDeploymentStatusDetails = Static<typeof EffectiveDeploymentStatusDetailsSchema>

export const EffectiveDeploymentSchema = Type.Object(
  {
    deploymentId: Type.Intersect([
      DeploymentIDSchema,
      Type.Any({ description: 'The ID of the deployment.' }),
    ]),
    deploymentName: Type.Intersect([
      DeploymentNameSchema,
      Type.Any({ description: 'The name of the deployment.' }),
    ]),
    iotJobId: Type.Optional(
      Type.Intersect([
        IoTJobIdSchema,
        Type.Any({
          description: 'The ID of the IoT job that applies the deployment to target devices.',
        }),
      ]),
    ),
    iotJobArn: Type.Optional(
      Type.Intersect([
        IoTJobARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IoT job that applies the deployment to target devices.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the deployment job.' }),
      ]),
    ),
    targetArn: Type.Intersect([
      TargetARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group.',
      }),
    ]),
    coreDeviceExecutionStatus: Type.Intersect([
      EffectiveDeploymentExecutionStatusSchema,
      Type.Any({
        description:
          "<p>The status of the deployment job on the Greengrass core device.</p> <ul> <li> <p> <code>IN_PROGRESS</code> – The deployment job is running.</p> </li> <li> <p> <code>QUEUED</code> – The deployment job is in the job queue and waiting to run.</p> </li> <li> <p> <code>FAILED</code> – The deployment failed. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>COMPLETED</code> – The deployment to an IoT thing was completed successfully.</p> </li> <li> <p> <code>TIMED_OUT</code> – The deployment didn't complete in the allotted time. </p> </li> <li> <p> <code>CANCELED</code> – The deployment was canceled by the user.</p> </li> <li> <p> <code>REJECTED</code> – The deployment was rejected. For more information, see the <code>statusDetails</code> field.</p> </li> <li> <p> <code>SUCCEEDED</code> – The deployment to an IoT thing group was completed successfully.</p> </li> </ul>",
      }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({ description: 'The reason code for the update, if the job was updated.' }),
      ]),
    ),
    creationTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time at which the deployment was created, expressed in ISO 8601 format.',
      }),
    ]),
    modifiedTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The time at which the deployment job was last modified, expressed in ISO 8601 format.',
      }),
    ]),
    statusDetails: Type.Optional(
      Type.Intersect([
        EffectiveDeploymentStatusDetailsSchema,
        Type.Any({
          description:
            'The status details that explain why a deployment has an error. This response will be null if the deployment is in a success state.',
        }),
      ]),
    ),
  },
  {
    ref: 'EffectiveDeployment',
    description:
      'Contains information about a deployment job that IoT Greengrass sends to a Greengrass core device.',
  },
)

export type EffectiveDeployment = Static<typeof EffectiveDeploymentSchema>

export const EffectiveDeploymentsListSchema = Type.Array(EffectiveDeploymentSchema, {
  ref: 'EffectiveDeploymentsList',
})

export type EffectiveDeploymentsList = Static<typeof EffectiveDeploymentsListSchema>

export const ListEffectiveDeploymentsResponseSchema = Type.Object(
  {
    effectiveDeployments: Type.Optional(
      Type.Intersect([
        EffectiveDeploymentsListSchema,
        Type.Any({ description: 'A list that summarizes each deployment on the core device.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEffectiveDeploymentsResponse' },
)

export type ListEffectiveDeploymentsResponse = Static<typeof ListEffectiveDeploymentsResponseSchema>

export const InstalledComponentLifecycleStateSchema = Type.Union(
  [
    Type.Literal('NEW'),
    Type.Literal('INSTALLED'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('ERRORED'),
    Type.Literal('BROKEN'),
    Type.Literal('FINISHED'),
  ],
  { ref: 'InstalledComponentLifecycleState' },
)

export type InstalledComponentLifecycleState = Static<typeof InstalledComponentLifecycleStateSchema>

export const LifecycleStateDetailsSchema = Type.String({
  ref: 'LifecycleStateDetails',
  minLength: 1,
  maxLength: 1000,
})

export type LifecycleStateDetails = Static<typeof LifecycleStateDetailsSchema>

export const IsRootSchema = Type.Boolean({ ref: 'IsRoot' })

export type IsRoot = Static<typeof IsRootSchema>

export const InstalledComponentLifecycleStatusCodeSchema = Type.String({
  ref: 'InstalledComponentLifecycleStatusCode',
  minLength: 1,
  maxLength: 255,
})

export type InstalledComponentLifecycleStatusCode = Static<
  typeof InstalledComponentLifecycleStatusCodeSchema
>

export const InstalledComponentLifecycleStatusCodeListSchema = Type.Array(
  InstalledComponentLifecycleStatusCodeSchema,
  { ref: 'InstalledComponentLifecycleStatusCodeList' },
)

export type InstalledComponentLifecycleStatusCodeList = Static<
  typeof InstalledComponentLifecycleStatusCodeListSchema
>

export const InstalledComponentSchema = Type.Object(
  {
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    lifecycleState: Type.Optional(
      Type.Intersect([
        InstalledComponentLifecycleStateSchema,
        Type.Any({ description: 'The lifecycle state of the component.' }),
      ]),
    ),
    lifecycleStateDetails: Type.Optional(
      Type.Intersect([
        LifecycleStateDetailsSchema,
        Type.Any({
          description:
            'A detailed response about the lifecycle state of the component that explains the reason why a component has an error or is broken.',
        }),
      ]),
    ),
    isRoot: Type.Optional(
      Type.Intersect([
        IsRootSchema,
        Type.Any({ description: 'Whether or not the component is a root component.' }),
      ]),
    ),
    lastStatusChangeTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The status of how current the data is.</p> <p>This response is based off of component state changes. The status reflects component disruptions and deployments. If a component only sees a configuration update during a deployment, it might not undergo a state change and this status would not be updated.</p>',
        }),
      ]),
    ),
    lastReportedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "<p>The last time the Greengrass core device sent a message containing a component's state to the Amazon Web Services Cloud.</p> <p>A component does not need to see a state change for this field to update.</p>",
        }),
      ]),
    ),
    lastInstallationSource: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            '<p>The most recent deployment source that brought the component to the Greengrass core device. For a thing group deployment or thing deployment, the source will be the The ID of the deployment. and for local deployments it will be <code>LOCAL</code>.</p> <note> <p>Any deployment will attempt to reinstall currently broken components on the device, which will update the last installation source.</p> </note>',
        }),
      ]),
    ),
    lifecycleStatusCodes: Type.Optional(
      Type.Intersect([
        InstalledComponentLifecycleStatusCodeListSchema,
        Type.Any({
          description:
            '<p>The status codes that indicate the reason for failure whenever the <code>lifecycleState</code> has an error or is in a broken state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lifecycleStatusCodes</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'InstalledComponent',
    description: 'Contains information about a component on a Greengrass core device.',
  },
)

export type InstalledComponent = Static<typeof InstalledComponentSchema>

export const InstalledComponentListSchema = Type.Array(InstalledComponentSchema, {
  ref: 'InstalledComponentList',
})

export type InstalledComponentList = Static<typeof InstalledComponentListSchema>

export const ListInstalledComponentsResponseSchema = Type.Object(
  {
    installedComponents: Type.Optional(
      Type.Intersect([
        InstalledComponentListSchema,
        Type.Any({
          description:
            '<p>A list that summarizes each component on the core device.</p> <note> <p>Greengrass nucleus v2.7.0 or later is required to get an accurate <code>lastStatusChangeTimestamp</code> response. This response can be inaccurate in earlier Greengrass nucleus versions.</p> </note> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>lastInstallationSource</code> and <code>lastReportedTimestamp</code> response. This response can be inaccurate or null in earlier Greengrass nucleus versions.</p> </note>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenStringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstalledComponentsResponse' },
)

export type ListInstalledComponentsResponse = Static<typeof ListInstalledComponentsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResolvedComponentVersionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ComponentVersionARNSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the component version.',
        }),
      ]),
    ),
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    recipe: Type.Optional(
      Type.Intersect([
        RecipeBlobSchema,
        Type.Any({ description: 'The recipe of the component version.' }),
      ]),
    ),
    vendorGuidance: Type.Optional(
      Type.Intersect([
        VendorGuidanceSchema,
        Type.Any({
          description:
            "<p>The vendor guidance state for the component version. This state indicates whether the component version has any issues that you should consider before you deploy it. The vendor guidance state can be:</p> <ul> <li> <p> <code>ACTIVE</code> – This component version is available and recommended for use.</p> </li> <li> <p> <code>DISCONTINUED</code> – This component version has been discontinued by its publisher. You can deploy this component version, but we recommend that you use a different version of this component.</p> </li> <li> <p> <code>DELETED</code> – This component version has been deleted by its publisher, so you can't deploy it. If you have any existing deployments that specify this component version, those deployments will fail.</p> </li> </ul>",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A message that communicates details about the vendor guidance state of the component version. This message communicates why a component version is discontinued or deleted.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResolvedComponentVersion',
    description:
      'Contains information about a component version that is compatible to run on a Greengrass core device.',
  },
)

export type ResolvedComponentVersion = Static<typeof ResolvedComponentVersionSchema>

export const ResolvedComponentVersionsListSchema = Type.Array(ResolvedComponentVersionSchema, {
  ref: 'ResolvedComponentVersionsList',
})

export type ResolvedComponentVersionsList = Static<typeof ResolvedComponentVersionsListSchema>

export const ResolveComponentCandidatesResponseSchema = Type.Object(
  {
    resolvedComponentVersions: Type.Optional(
      Type.Intersect([
        ResolvedComponentVersionsListSchema,
        Type.Any({
          description:
            "A list of components that meet the requirements that you specify in the request. This list includes each component's recipe that you can use to install the component.",
        }),
      ]),
    ),
  },
  { ref: 'ResolveComponentCandidatesResponse' },
)

export type ResolveComponentCandidatesResponse = Static<
  typeof ResolveComponentCandidatesResponseSchema
>

export const ComponentVersionRequirementMapSchema = Type.Record(
  Type.String(),
  NonEmptyStringSchema,
  { ref: 'ComponentVersionRequirementMap' },
)

export type ComponentVersionRequirementMap = Static<typeof ComponentVersionRequirementMapSchema>

export const ComponentCandidateSchema = Type.Object(
  {
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({ description: 'The name of the component.' }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({ description: 'The version of the component.' }),
      ]),
    ),
    versionRequirements: Type.Optional(
      Type.Intersect([
        ComponentVersionRequirementMapSchema,
        Type.Any({
          description:
            '<p>The version requirements for the component\'s dependencies. Greengrass core devices get the version requirements from component recipes.</p> <p>IoT Greengrass V2 uses semantic version constraints. For more information, see <a href="https://semver.org/">Semantic Versioning</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ComponentCandidate',
    description:
      'Contains information about a component that is a candidate to deploy to a Greengrass core device.',
  },
)

export type ComponentCandidate = Static<typeof ComponentCandidateSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateConnectivityInfoResponseSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The new version of the connectivity information for the core device.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message about the connectivity information update request.' }),
      ]),
    ),
  },
  { ref: 'UpdateConnectivityInfoResponse' },
)

export type UpdateConnectivityInfoResponse = Static<typeof UpdateConnectivityInfoResponseSchema>

export const AssociateClientDeviceWithCoreDeviceEntryListSchema = Type.Array(
  AssociateClientDeviceWithCoreDeviceEntrySchema,
  { ref: 'AssociateClientDeviceWithCoreDeviceEntryList', minItems: 1, maxItems: 100 },
)

export type AssociateClientDeviceWithCoreDeviceEntryList = Static<
  typeof AssociateClientDeviceWithCoreDeviceEntryListSchema
>

export const AssociateServiceRoleToAccountRequestSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the service role to associate with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region.',
      }),
    ]),
  },
  { ref: 'AssociateServiceRoleToAccountRequest' },
)

export type AssociateServiceRoleToAccountRequest = Static<
  typeof AssociateServiceRoleToAccountRequestSchema
>

export const BatchAssociateClientDeviceWithCoreDeviceRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Intersect([
        AssociateClientDeviceWithCoreDeviceEntryListSchema,
        Type.Any({ description: 'The list of client devices to associate.' }),
      ]),
    ),
  },
  { ref: 'BatchAssociateClientDeviceWithCoreDeviceRequest' },
)

export type BatchAssociateClientDeviceWithCoreDeviceRequest = Static<
  typeof BatchAssociateClientDeviceWithCoreDeviceRequestSchema
>

export const DisassociateClientDeviceFromCoreDeviceEntryListSchema = Type.Array(
  DisassociateClientDeviceFromCoreDeviceEntrySchema,
  { ref: 'DisassociateClientDeviceFromCoreDeviceEntryList', minItems: 1, maxItems: 100 },
)

export type DisassociateClientDeviceFromCoreDeviceEntryList = Static<
  typeof DisassociateClientDeviceFromCoreDeviceEntryListSchema
>

export const BatchDisassociateClientDeviceFromCoreDeviceRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Intersect([
        DisassociateClientDeviceFromCoreDeviceEntryListSchema,
        Type.Any({ description: 'The list of client devices to disassociate.' }),
      ]),
    ),
  },
  { ref: 'BatchDisassociateClientDeviceFromCoreDeviceRequest' },
)

export type BatchDisassociateClientDeviceFromCoreDeviceRequest = Static<
  typeof BatchDisassociateClientDeviceFromCoreDeviceRequestSchema
>

export const CancelDeploymentRequestSchema = Type.Object({}, { ref: 'CancelDeploymentRequest' })

export type CancelDeploymentRequest = Static<typeof CancelDeploymentRequestSchema>

export const ClientTokenStringSchema = Type.String({
  ref: 'ClientTokenString',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientTokenString = Static<typeof ClientTokenStringSchema>

export const ComponentCandidateListSchema = Type.Array(ComponentCandidateSchema, {
  ref: 'ComponentCandidateList',
})

export type ComponentCandidateList = Static<typeof ComponentCandidateListSchema>

export const ComponentVisibilityScopeSchema = Type.Union(
  [Type.Literal('PRIVATE'), Type.Literal('PUBLIC')],
  { ref: 'ComponentVisibilityScope' },
)

export type ComponentVisibilityScope = Static<typeof ComponentVisibilityScopeSchema>

export const LambdaFunctionRecipeSourceSchema = Type.Object(
  {
    lambdaArn: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function. The ARN must include the version of the function to import. You can\'t use version aliases like <code>$LATEST</code>.',
      }),
    ]),
    componentName: Type.Optional(
      Type.Intersect([
        ComponentNameStringSchema,
        Type.Any({
          description:
            '<p>The name of the component.</p> <p>Defaults to the name of the Lambda function.</p>',
        }),
      ]),
    ),
    componentVersion: Type.Optional(
      Type.Intersect([
        ComponentVersionStringSchema,
        Type.Any({
          description:
            '<p>The version of the component.</p> <p>Defaults to the version of the Lambda function as a semantic version. For example, if your function version is <code>3</code>, the component version becomes <code>3.0.0</code>.</p>',
        }),
      ]),
    ),
    componentPlatforms: Type.Optional(
      Type.Intersect([
        ComponentPlatformListSchema,
        Type.Any({ description: 'The platforms that the component version supports.' }),
      ]),
    ),
    componentDependencies: Type.Optional(
      Type.Intersect([
        ComponentDependencyMapSchema,
        Type.Any({
          description: 'The component versions on which this Lambda function component depends.',
        }),
      ]),
    ),
    componentLambdaParameters: Type.Optional(
      Type.Intersect([
        LambdaExecutionParametersSchema,
        Type.Any({
          description:
            'The system and runtime parameters for the Lambda function as it runs on the Greengrass core device.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionRecipeSource',
    description: 'Contains information about an Lambda function to import to create a component.',
  },
)

export type LambdaFunctionRecipeSource = Static<typeof LambdaFunctionRecipeSourceSchema>

export const CreateComponentVersionRequestSchema = Type.Object(
  {
    inlineRecipe: Type.Optional(
      Type.Intersect([
        RecipeBlobSchema,
        Type.Any({
          description:
            "<p>The recipe to use to create the component. The recipe defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform compatibility.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>",
        }),
      ]),
    ),
    lambdaFunction: Type.Optional(
      Type.Intersect([
        LambdaFunctionRecipeSourceSchema,
        Type.Any({
          description:
            '<p>The parameters to create a component from a Lambda function.</p> <p>You must specify either <code>inlineRecipe</code> or <code>lambdaFunction</code>.</p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenStringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        }),
      ]),
    ),
  },
  { ref: 'CreateComponentVersionRequest' },
)

export type CreateComponentVersionRequest = Static<typeof CreateComponentVersionRequestSchema>

export const DeploymentNameStringSchema = Type.String({
  ref: 'DeploymentNameString',
  minLength: 1,
  maxLength: 256,
})

export type DeploymentNameString = Static<typeof DeploymentNameStringSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    targetArn: Type.Intersect([
      TargetARNSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the target IoT thing or thing group. When creating a subdeployment, the targetARN can only be a thing group.',
      }),
    ]),
    deploymentName: Type.Optional(
      Type.Intersect([
        DeploymentNameStringSchema,
        Type.Any({ description: 'The name of the deployment.' }),
      ]),
    ),
    components: Type.Optional(
      Type.Intersect([
        ComponentDeploymentSpecificationsSchema,
        Type.Any({
          description:
            "The components to deploy. This is a dictionary, where each key is the name of a component, and each key's value is the version and configuration to deploy for that component.",
        }),
      ]),
    ),
    iotJobConfiguration: Type.Optional(
      Type.Intersect([
        DeploymentIoTJobConfigurationSchema,
        Type.Any({
          description:
            'The job configuration for the deployment configuration. The job configuration specifies the rollout, timeout, and stop configurations for the deployment configuration.',
        }),
      ]),
    ),
    deploymentPolicies: Type.Optional(
      Type.Intersect([
        DeploymentPoliciesSchema,
        Type.Any({
          description:
            'The deployment policies for the deployment. These policies define how the deployment updates components and handles failure.',
        }),
      ]),
    ),
    parentTargetArn: Type.Optional(
      Type.Intersect([
        ThingGroupARNSchema,
        Type.Any({
          description:
            'The parent deployment\'s target <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> within a subdeployment.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenStringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you can provide to ensure that the request is idempotent. Idempotency means that the request is successfully processed only once, even if you send the request multiple times. When a request succeeds, and you specify the same client token for subsequent successful requests, the IoT Greengrass V2 service returns the successful response that it caches from the previous request. IoT Greengrass V2 caches successful responses for idempotent requests for up to 8 hours.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDeploymentRequest' },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const DefaultMaxResultsSchema = Type.Integer({
  ref: 'DefaultMaxResults',
  minimum: 1,
  maximum: 100,
})

export type DefaultMaxResults = Static<typeof DefaultMaxResultsSchema>

export const DeleteComponentRequestSchema = Type.Object({}, { ref: 'DeleteComponentRequest' })

export type DeleteComponentRequest = Static<typeof DeleteComponentRequestSchema>

export const DeleteCoreDeviceRequestSchema = Type.Object({}, { ref: 'DeleteCoreDeviceRequest' })

export type DeleteCoreDeviceRequest = Static<typeof DeleteCoreDeviceRequestSchema>

export const DeleteDeploymentRequestSchema = Type.Object({}, { ref: 'DeleteDeploymentRequest' })

export type DeleteDeploymentRequest = Static<typeof DeleteDeploymentRequestSchema>

export const DeploymentHistoryFilterSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('LATEST_ONLY')],
  { ref: 'DeploymentHistoryFilter' },
)

export type DeploymentHistoryFilter = Static<typeof DeploymentHistoryFilterSchema>

export const DescribeComponentRequestSchema = Type.Object({}, { ref: 'DescribeComponentRequest' })

export type DescribeComponentRequest = Static<typeof DescribeComponentRequestSchema>

export const DisassociateServiceRoleFromAccountRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateServiceRoleFromAccountRequest' },
)

export type DisassociateServiceRoleFromAccountRequest = Static<
  typeof DisassociateServiceRoleFromAccountRequestSchema
>

export const GenericV2ARNSchema = Type.String({
  ref: 'GenericV2ARN',
  pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*',
})

export type GenericV2ARN = Static<typeof GenericV2ARNSchema>

export const GetComponentRequestSchema = Type.Object({}, { ref: 'GetComponentRequest' })

export type GetComponentRequest = Static<typeof GetComponentRequestSchema>

export const GetComponentVersionArtifactRequestSchema = Type.Object(
  {},
  { ref: 'GetComponentVersionArtifactRequest' },
)

export type GetComponentVersionArtifactRequest = Static<
  typeof GetComponentVersionArtifactRequestSchema
>

export const GetConnectivityInfoRequestSchema = Type.Object(
  {},
  { ref: 'GetConnectivityInfoRequest' },
)

export type GetConnectivityInfoRequest = Static<typeof GetConnectivityInfoRequestSchema>

export const GetCoreDeviceRequestSchema = Type.Object({}, { ref: 'GetCoreDeviceRequest' })

export type GetCoreDeviceRequest = Static<typeof GetCoreDeviceRequestSchema>

export const GetDeploymentRequestSchema = Type.Object({}, { ref: 'GetDeploymentRequest' })

export type GetDeploymentRequest = Static<typeof GetDeploymentRequestSchema>

export const GetServiceRoleForAccountRequestSchema = Type.Object(
  {},
  { ref: 'GetServiceRoleForAccountRequest' },
)

export type GetServiceRoleForAccountRequest = Static<typeof GetServiceRoleForAccountRequestSchema>

export const InstalledComponentTopologyFilterSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('ROOT')],
  { ref: 'InstalledComponentTopologyFilter' },
)

export type InstalledComponentTopologyFilter = Static<typeof InstalledComponentTopologyFilterSchema>

export const ListClientDevicesAssociatedWithCoreDeviceRequestSchema = Type.Object(
  {},
  { ref: 'ListClientDevicesAssociatedWithCoreDeviceRequest' },
)

export type ListClientDevicesAssociatedWithCoreDeviceRequest = Static<
  typeof ListClientDevicesAssociatedWithCoreDeviceRequestSchema
>

export const ListComponentVersionsRequestSchema = Type.Object(
  {},
  { ref: 'ListComponentVersionsRequest' },
)

export type ListComponentVersionsRequest = Static<typeof ListComponentVersionsRequestSchema>

export const ListComponentsRequestSchema = Type.Object({}, { ref: 'ListComponentsRequest' })

export type ListComponentsRequest = Static<typeof ListComponentsRequestSchema>

export const ListCoreDevicesRequestSchema = Type.Object({}, { ref: 'ListCoreDevicesRequest' })

export type ListCoreDevicesRequest = Static<typeof ListCoreDevicesRequestSchema>

export const ListDeploymentsRequestSchema = Type.Object({}, { ref: 'ListDeploymentsRequest' })

export type ListDeploymentsRequest = Static<typeof ListDeploymentsRequestSchema>

export const ListEffectiveDeploymentsRequestSchema = Type.Object(
  {},
  { ref: 'ListEffectiveDeploymentsRequest' },
)

export type ListEffectiveDeploymentsRequest = Static<typeof ListEffectiveDeploymentsRequestSchema>

export const ListInstalledComponentsRequestSchema = Type.Object(
  {},
  { ref: 'ListInstalledComponentsRequest' },
)

export type ListInstalledComponentsRequest = Static<typeof ListInstalledComponentsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ResolveComponentCandidatesRequestSchema = Type.Object(
  {
    platform: Type.Optional(
      Type.Intersect([
        ComponentPlatformSchema,
        Type.Any({ description: 'The platform to use to resolve compatible components.' }),
      ]),
    ),
    componentCandidates: Type.Optional(
      Type.Intersect([
        ComponentCandidateListSchema,
        Type.Any({ description: 'The list of components to resolve.' }),
      ]),
    ),
  },
  { ref: 'ResolveComponentCandidatesRequest' },
)

export type ResolveComponentCandidatesRequest = Static<
  typeof ResolveComponentCandidatesRequestSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateConnectivityInfoRequestSchema = Type.Object(
  {
    connectivityInfo: Type.Intersect([
      ConnectivityInfoListSchema,
      Type.Any({ description: 'The connectivity information for the core device.' }),
    ]),
  },
  { ref: 'UpdateConnectivityInfoRequest' },
)

export type UpdateConnectivityInfoRequest = Static<typeof UpdateConnectivityInfoRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
