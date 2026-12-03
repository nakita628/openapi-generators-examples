import { t } from 'elysia'

export const StringSchema = t.String()

export const AssociateServiceRoleToAccountResponseSchema = t.Object({
  associatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const IoTThingNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const AssociateClientDeviceWithCoreDeviceErrorEntrySchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([IoTThingNameSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an error that occurs from a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  },
)

export const AssociateClientDeviceWithCoreDeviceErrorListSchema = t.Array(
  AssociateClientDeviceWithCoreDeviceErrorEntrySchema,
  { maxItems: 100 },
)

export const BatchAssociateClientDeviceWithCoreDeviceResponseSchema = t.Object({
  errorEntries: t.Optional(
    t.Intersect([AssociateClientDeviceWithCoreDeviceErrorListSchema, t.Unknown()]),
  ),
})

export const AssociateClientDeviceWithCoreDeviceEntrySchema = t.Object(
  { thingName: t.Intersect([IoTThingNameSchema, t.Unknown()]) },
  {
    description:
      'Contains a request to associate a client device with a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchAssociateClientDeviceWithCoreDevice.html">BatchAssociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const DisassociateClientDeviceFromCoreDeviceErrorEntrySchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([IoTThingNameSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains an error that occurs from a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation returns a list of these errors.',
  },
)

export const DisassociateClientDeviceFromCoreDeviceErrorListSchema = t.Array(
  DisassociateClientDeviceFromCoreDeviceErrorEntrySchema,
  { maxItems: 100 },
)

export const BatchDisassociateClientDeviceFromCoreDeviceResponseSchema = t.Object({
  errorEntries: t.Optional(
    t.Intersect([DisassociateClientDeviceFromCoreDeviceErrorListSchema, t.Unknown()]),
  ),
})

export const DisassociateClientDeviceFromCoreDeviceEntrySchema = t.Object(
  { thingName: t.Intersect([IoTThingNameSchema, t.Unknown()]) },
  {
    description:
      'Contains a request to disassociate a client device from a core device. The <a href="https://docs.aws.amazon.com/greengrass/v2/APIReference/API_BatchDisassociateClientDeviceWithCoreDevice.html">BatchDisassociateClientDeviceWithCoreDevice</a> operation consumes a list of these requests.',
  },
)

export const CancelDeploymentResponseSchema = t.Object({
  message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const ComponentVersionARNSchema = t.String({
  pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+',
})

export const ComponentNameStringSchema = t.String({ minLength: 1, maxLength: 128 })

export const ComponentVersionStringSchema = t.String({ minLength: 1, maxLength: 64 })

export const TimestampSchema = t.Date()

export const CloudComponentStateSchema = t.UnionEnum(
  ['REQUESTED', 'INITIATED', 'DEPLOYABLE', 'FAILED', 'DEPRECATED'],
  { default: undefined },
)

export const StringMapSchema = t.Record(t.String(), NonEmptyStringSchema)

export const VendorGuidanceSchema = t.UnionEnum(['ACTIVE', 'DISCONTINUED', 'DELETED'], {
  default: undefined,
})

export const CloudComponentStatusSchema = t.Object(
  {
    componentState: t.Optional(t.Intersect([CloudComponentStateSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    errors: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    vendorGuidance: t.Optional(t.Intersect([VendorGuidanceSchema, t.Unknown()])),
    vendorGuidanceMessage: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains the status of a component version in the IoT Greengrass service.' },
)

export const CreateComponentVersionResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ComponentVersionARNSchema, t.Unknown()])),
  componentName: t.Intersect([ComponentNameStringSchema, t.Unknown()]),
  componentVersion: t.Intersect([ComponentVersionStringSchema, t.Unknown()]),
  creationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  status: t.Intersect([CloudComponentStatusSchema, t.Unknown()]),
})

export const PlatformAttributesMapSchema = t.Record(t.String(), NonEmptyStringSchema)

export const ComponentPlatformSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([PlatformAttributesMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a platform that a component supports.' },
)

export const ComponentPlatformListSchema = t.Array(ComponentPlatformSchema)

export const ComponentDependencyTypeSchema = t.UnionEnum(['HARD', 'SOFT'], { default: undefined })

export const ComponentDependencyRequirementSchema = t.Object(
  {
    versionRequirement: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    dependencyType: t.Optional(t.Intersect([ComponentDependencyTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a component dependency for a Lambda function component.',
  },
)

export const ComponentDependencyMapSchema = t.Record(
  t.String(),
  ComponentDependencyRequirementSchema,
)

export const TopicStringSchema = t.String()

export const LambdaEventSourceTypeSchema = t.UnionEnum(['PUB_SUB', 'IOT_CORE'], {
  default: undefined,
})

export const LambdaEventSourceSchema = t.Object(
  {
    topic: t.Intersect([TopicStringSchema, t.Unknown()]),
    type: t.Intersect([LambdaEventSourceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an event source for an Lambda function. The event source defines the topics on which this Lambda function subscribes to receive messages that run the function.',
  },
)

export const LambdaEventSourceListSchema = t.Array(LambdaEventSourceSchema)

export const OptionalIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const OptionalBooleanSchema = t.Boolean()

export const LambdaInputPayloadEncodingTypeSchema = t.UnionEnum(['json', 'binary'], {
  default: undefined,
})

export const LambdaExecArgSchema = t.String()

export const LambdaExecArgsListSchema = t.Array(LambdaExecArgSchema)

export const LambdaEnvironmentVariablesSchema = t.Record(t.String(), StringSchema)

export const LambdaIsolationModeSchema = t.UnionEnum(['GreengrassContainer', 'NoContainer'], {
  default: undefined,
})

export const FileSystemPathSchema = t.String()

export const LambdaFilesystemPermissionSchema = t.UnionEnum(['ro', 'rw'], { default: undefined })

export const LambdaVolumeMountSchema = t.Object(
  {
    sourcePath: t.Intersect([FileSystemPathSchema, t.Unknown()]),
    destinationPath: t.Intersect([FileSystemPathSchema, t.Unknown()]),
    permission: t.Optional(t.Intersect([LambdaFilesystemPermissionSchema, t.Unknown()])),
    addGroupOwner: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a volume that Linux processes in a container can access. When you define a volume, the IoT Greengrass Core software mounts the source files to the destination inside the container.',
  },
)

export const LambdaVolumeListSchema = t.Array(LambdaVolumeMountSchema)

export const LambdaDeviceMountSchema = t.Object(
  {
    path: t.Intersect([FileSystemPathSchema, t.Unknown()]),
    permission: t.Optional(t.Intersect([LambdaFilesystemPermissionSchema, t.Unknown()])),
    addGroupOwner: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a device that Linux processes in a container can access.',
  },
)

export const LambdaDeviceListSchema = t.Array(LambdaDeviceMountSchema)

export const LambdaContainerParamsSchema = t.Object(
  {
    memorySizeInKB: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    mountROSysfs: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
    volumes: t.Optional(t.Intersect([LambdaVolumeListSchema, t.Unknown()])),
    devices: t.Optional(t.Intersect([LambdaDeviceListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a container in which Lambda functions run on Greengrass core devices.',
  },
)

export const LambdaLinuxProcessParamsSchema = t.Object(
  {
    isolationMode: t.Optional(t.Intersect([LambdaIsolationModeSchema, t.Unknown()])),
    containerParams: t.Optional(t.Intersect([LambdaContainerParamsSchema, t.Unknown()])),
  },
  { description: 'Contains parameters for a Linux process that contains an Lambda function.' },
)

export const LambdaExecutionParametersSchema = t.Object(
  {
    eventSources: t.Optional(t.Intersect([LambdaEventSourceListSchema, t.Unknown()])),
    maxQueueSize: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    maxInstancesCount: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    maxIdleTimeInSeconds: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    timeoutInSeconds: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    statusTimeoutInSeconds: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    pinned: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
    inputPayloadEncodingType: t.Optional(
      t.Intersect([LambdaInputPayloadEncodingTypeSchema, t.Unknown()]),
    ),
    execArgs: t.Optional(t.Intersect([LambdaExecArgsListSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([LambdaEnvironmentVariablesSchema, t.Unknown()])),
    linuxProcessParams: t.Optional(t.Intersect([LambdaLinuxProcessParamsSchema, t.Unknown()])),
  },
  { description: 'Contains parameters for a Lambda function that runs on IoT Greengrass.' },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const RequestAlreadyInProgressExceptionSchema = t.Unknown()

export const IoTJobARNSchema = t.String({ pattern: 'arn:[^:]*:iot:[^:]+:[0-9]+:job/.+' })

export const CreateDeploymentResponseSchema = t.Object({
  deploymentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  iotJobId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  iotJobArn: t.Optional(t.Intersect([IoTJobARNSchema, t.Unknown()])),
})

export const ComponentConfigurationStringSchema = t.String({ minLength: 1, maxLength: 10485760 })

export const ComponentConfigurationPathSchema = t.String({ minLength: 0, maxLength: 256 })

export const ComponentConfigurationPathListSchema = t.Array(ComponentConfigurationPathSchema)

export const ComponentConfigurationUpdateSchema = t.Object(
  {
    merge: t.Optional(t.Intersect([ComponentConfigurationStringSchema, t.Unknown()])),
    reset: t.Optional(t.Intersect([ComponentConfigurationPathListSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a deployment\'s update to a component\'s configuration on Greengrass core devices. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/update-component-configurations.html">Update component configurations</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  },
)

export const MemorySchema = t.Integer({ minimum: 0, maximum: 9223372036854772000 })

export const CPUSchema = t.Number({ format: 'double', minimum: 0 })

export const SystemResourceLimitsSchema = t.Object(
  {
    memory: t.Optional(t.Intersect([MemorySchema, t.Unknown()])),
    cpus: t.Optional(t.Intersect([CPUSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about system resource limits that the IoT Greengrass Core software applies to a component\'s processes. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-system-resource-limits">Configure system resource limits for components</a>.',
  },
)

export const ComponentRunWithSchema = t.Object(
  {
    posixUser: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    systemResourceLimits: t.Optional(t.Intersect([SystemResourceLimitsSchema, t.Unknown()])),
    windowsUser: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information system user and group that the IoT Greengrass Core software uses to run component processes on the core device. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/configure-greengrass-core-v2.html#configure-component-user">Configure the user and group that run components</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  },
)

export const ComponentDeploymentSpecificationSchema = t.Object(
  {
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    configurationUpdate: t.Optional(t.Intersect([ComponentConfigurationUpdateSchema, t.Unknown()])),
    runWith: t.Optional(t.Intersect([ComponentRunWithSchema, t.Unknown()])),
  },
  { description: 'Contains information about a component to deploy.' },
)

export const IoTJobRolloutBaseRatePerMinuteSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const IoTJobRolloutIncrementFactorSchema = t.Number({
  format: 'double',
  minimum: 1,
  maximum: 5,
})

export const IoTJobNumberOfThingsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const IoTJobRateIncreaseCriteriaSchema = t.Object(
  {
    numberOfNotifiedThings: t.Optional(t.Intersect([IoTJobNumberOfThingsSchema, t.Unknown()])),
    numberOfSucceededThings: t.Optional(t.Intersect([IoTJobNumberOfThingsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about criteria to meet before a job increases its rollout rate. Specify either <code>numberOfNotifiedThings</code> or <code>numberOfSucceededThings</code>.',
  },
)

export const IoTJobExponentialRolloutRateSchema = t.Object(
  {
    baseRatePerMinute: t.Intersect([IoTJobRolloutBaseRatePerMinuteSchema, t.Unknown()]),
    incrementFactor: t.Intersect([IoTJobRolloutIncrementFactorSchema, t.Unknown()]),
    rateIncreaseCriteria: t.Intersect([IoTJobRateIncreaseCriteriaSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about an exponential rollout rate for a configuration deployment job.',
  },
)

export const IoTJobMaxExecutionsPerMinSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const IoTJobExecutionsRolloutConfigSchema = t.Object(
  {
    exponentialRate: t.Optional(t.Intersect([IoTJobExponentialRolloutRateSchema, t.Unknown()])),
    maximumPerMinute: t.Optional(t.Intersect([IoTJobMaxExecutionsPerMinSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the rollout configuration for a job. This configuration defines the rate at which the job deploys a configuration to a fleet of target devices.',
  },
)

export const IoTJobExecutionFailureTypeSchema = t.UnionEnum(
  ['FAILED', 'REJECTED', 'TIMED_OUT', 'ALL'],
  { default: undefined },
)

export const IoTJobAbortActionSchema = t.Literal('CANCEL')

export const IoTJobAbortThresholdPercentageSchema = t.Number({ format: 'double', maximum: 100 })

export const IoTJobMinimumNumberOfExecutedThingsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const IoTJobAbortCriteriaSchema = t.Object(
  {
    failureType: t.Intersect([IoTJobExecutionFailureTypeSchema, t.Unknown()]),
    action: t.Intersect([IoTJobAbortActionSchema, t.Unknown()]),
    thresholdPercentage: t.Intersect([IoTJobAbortThresholdPercentageSchema, t.Unknown()]),
    minNumberOfExecutedThings: t.Intersect([
      IoTJobMinimumNumberOfExecutedThingsSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      '<p>Contains criteria that define when and how to cancel a job.</p> <p>The deployment stops if the following conditions are true:</p> <ol> <li> <p>The number of things that receive the deployment exceeds the <code>minNumberOfExecutedThings</code>.</p> </li> <li> <p>The percentage of failures with type <code>failureType</code> exceeds the <code>thresholdPercentage</code>.</p> </li> </ol>',
  },
)

export const IoTJobAbortCriteriaListSchema = t.Array(IoTJobAbortCriteriaSchema, { minItems: 1 })

export const IoTJobAbortConfigSchema = t.Object(
  { criteriaList: t.Intersect([IoTJobAbortCriteriaListSchema, t.Unknown()]) },
  {
    description:
      'Contains a list of criteria that define when and how to cancel a configuration deployment.',
  },
)

export const IoTJobInProgressTimeoutInMinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const IoTJobTimeoutConfigSchema = t.Object(
  {
    inProgressTimeoutInMinutes: t.Optional(
      t.Intersect([IoTJobInProgressTimeoutInMinutesSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about the timeout configuration for a job.' },
)

export const DeploymentFailureHandlingPolicySchema = t.UnionEnum(['ROLLBACK', 'DO_NOTHING'], {
  default: undefined,
})

export const DeploymentComponentUpdatePolicyActionSchema = t.UnionEnum(
  ['NOTIFY_COMPONENTS', 'SKIP_NOTIFY_COMPONENTS'],
  { default: undefined },
)

export const DeploymentComponentUpdatePolicySchema = t.Object(
  {
    timeoutInSeconds: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])),
    action: t.Optional(t.Intersect([DeploymentComponentUpdatePolicyActionSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Contains information about a deployment's policy that defines when components are safe to update.</p> <p>Each component on a device can report whether or not it's ready to update. After a component and its dependencies are ready, they can apply the update in the deployment. You can configure whether or not the deployment notifies components of an update and waits for a response. You specify the amount of time each component has to respond to the update notification.</p>",
  },
)

export const DeploymentConfigurationValidationPolicySchema = t.Object(
  { timeoutInSeconds: t.Optional(t.Intersect([OptionalIntegerSchema, t.Unknown()])) },
  {
    description:
      'Contains information about how long a component on a core device can validate its configuration updates before it times out. Components can use the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-subscribetovalidateconfigurationupdates">SubscribeToValidateConfigurationUpdates</a> IPC operation to receive notifications when a deployment specifies a configuration update. Then, components can respond with the <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/interprocess-communication.html#ipc-operation-sendconfigurationvalidityreport">SendConfigurationValidityReport</a> IPC operation. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/create-deployments.html">Create deployments</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
  },
)

export const PublisherStringSchema = t.String()

export const DescriptionStringSchema = t.String()

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const DescribeComponentResponseSchema = t.Object({
  arn: t.Optional(t.Intersect([ComponentVersionARNSchema, t.Unknown()])),
  componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
  componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
  creationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  publisher: t.Optional(t.Intersect([PublisherStringSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([CloudComponentStatusSchema, t.Unknown()])),
  platforms: t.Optional(t.Intersect([ComponentPlatformListSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const DisassociateServiceRoleFromAccountResponseSchema = t.Object({
  disassociatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RecipeOutputFormatSchema = t.UnionEnum(['JSON', 'YAML'], { default: undefined })

export const RecipeBlobSchema = t.String()

export const GetComponentResponseSchema = t.Object({
  recipeOutputFormat: t.Intersect([RecipeOutputFormatSchema, t.Unknown()]),
  recipe: t.Intersect([RecipeBlobSchema, t.Unknown()]),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const GetComponentVersionArtifactResponseSchema = t.Object({
  preSignedUrl: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
})

export const PortNumberIntSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const ConnectivityInfoSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    portNumber: t.Optional(t.Intersect([PortNumberIntSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an endpoint and port where client devices can connect to an MQTT broker on a Greengrass core device.',
  },
)

export const ConnectivityInfoListSchema = t.Array(ConnectivityInfoSchema)

export const GetConnectivityInfoResponseSchema = t.Object({
  connectivityInfo: t.Optional(t.Intersect([ConnectivityInfoListSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CoreDeviceThingNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const GGCVersionSchema = t.String({ minLength: 1, maxLength: 255 })

export const CoreDevicePlatformStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const CoreDeviceArchitectureStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const CoreDeviceStatusSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY'], { default: undefined })

export const GetCoreDeviceResponseSchema = t.Object({
  coreDeviceThingName: t.Optional(t.Intersect([CoreDeviceThingNameSchema, t.Unknown()])),
  coreVersion: t.Optional(t.Intersect([GGCVersionSchema, t.Unknown()])),
  platform: t.Optional(t.Intersect([CoreDevicePlatformStringSchema, t.Unknown()])),
  architecture: t.Optional(t.Intersect([CoreDeviceArchitectureStringSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([CoreDeviceStatusSchema, t.Unknown()])),
  lastStatusUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TargetARNSchema = t.String({
  pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)/.+',
})

export const NullableStringSchema = t.String()

export const DeploymentStatusSchema = t.UnionEnum(
  ['ACTIVE', 'COMPLETED', 'CANCELED', 'FAILED', 'INACTIVE'],
  { default: undefined },
)

export const ComponentDeploymentSpecificationsSchema = t.Record(
  t.String(),
  ComponentDeploymentSpecificationSchema,
)

export const DeploymentPoliciesSchema = t.Object(
  {
    failureHandlingPolicy: t.Optional(
      t.Intersect([DeploymentFailureHandlingPolicySchema, t.Unknown()]),
    ),
    componentUpdatePolicy: t.Optional(
      t.Intersect([DeploymentComponentUpdatePolicySchema, t.Unknown()]),
    ),
    configurationValidationPolicy: t.Optional(
      t.Intersect([DeploymentConfigurationValidationPolicySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about policies that define how a deployment updates components and handles failure.',
  },
)

export const DeploymentIoTJobConfigurationSchema = t.Object(
  {
    jobExecutionsRolloutConfig: t.Optional(
      t.Intersect([IoTJobExecutionsRolloutConfigSchema, t.Unknown()]),
    ),
    abortConfig: t.Optional(t.Intersect([IoTJobAbortConfigSchema, t.Unknown()])),
    timeoutConfig: t.Optional(t.Intersect([IoTJobTimeoutConfigSchema, t.Unknown()])),
  },
  { description: 'Contains information about an IoT job configuration.' },
)

export const IsLatestForTargetSchema = t.Boolean()

export const ThingGroupARNSchema = t.String({ pattern: 'arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup/.+' })

export const GetDeploymentResponseSchema = t.Object({
  targetArn: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
  revisionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  deploymentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  deploymentName: t.Optional(t.Intersect([NullableStringSchema, t.Unknown()])),
  deploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
  iotJobId: t.Optional(t.Intersect([NullableStringSchema, t.Unknown()])),
  iotJobArn: t.Optional(t.Intersect([IoTJobARNSchema, t.Unknown()])),
  components: t.Optional(t.Intersect([ComponentDeploymentSpecificationsSchema, t.Unknown()])),
  deploymentPolicies: t.Optional(t.Intersect([DeploymentPoliciesSchema, t.Unknown()])),
  iotJobConfiguration: t.Optional(t.Intersect([DeploymentIoTJobConfigurationSchema, t.Unknown()])),
  creationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  isLatestForTarget: t.Optional(t.Intersect([IsLatestForTargetSchema, t.Unknown()])),
  parentTargetArn: t.Optional(t.Intersect([ThingGroupARNSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const GetServiceRoleForAccountResponseSchema = t.Object({
  associatedAt: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  roleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AssociatedClientDeviceSchema = t.Object(
  {
    thingName: t.Optional(t.Intersect([IoTThingNameSchema, t.Unknown()])),
    associationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a client device that is associated to a core device for cloud discovery.',
  },
)

export const AssociatedClientDeviceListSchema = t.Array(AssociatedClientDeviceSchema, {
  minItems: 1,
  maxItems: 100,
})

export const NextTokenStringSchema = t.String()

export const ListClientDevicesAssociatedWithCoreDeviceResponseSchema = t.Object({
  associatedClientDevices: t.Optional(t.Intersect([AssociatedClientDeviceListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const ComponentVersionListItemSchema = t.Object(
  {
    componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about a component version in a list.' },
)

export const ComponentVersionListSchema = t.Array(ComponentVersionListItemSchema)

export const ListComponentVersionsResponseSchema = t.Object({
  componentVersions: t.Optional(t.Intersect([ComponentVersionListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const ComponentARNSchema = t.String({
  pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+',
})

export const ComponentLatestVersionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ComponentVersionARNSchema, t.Unknown()])),
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    creationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    publisher: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    platforms: t.Optional(t.Intersect([ComponentPlatformListSchema, t.Unknown()])),
  },
  { description: 'Contains information about the latest version of a component.' },
)

export const ComponentSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ComponentARNSchema, t.Unknown()])),
    componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
    latestVersion: t.Optional(t.Intersect([ComponentLatestVersionSchema, t.Unknown()])),
  },
  { description: 'Contains information about a component.' },
)

export const ComponentListSchema = t.Array(ComponentSchema)

export const ListComponentsResponseSchema = t.Object({
  components: t.Optional(t.Intersect([ComponentListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const CoreDeviceSchema = t.Object(
  {
    coreDeviceThingName: t.Optional(t.Intersect([CoreDeviceThingNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CoreDeviceStatusSchema, t.Unknown()])),
    lastStatusUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a Greengrass core device, which is an IoT thing that runs the IoT Greengrass Core software.',
  },
)

export const CoreDevicesListSchema = t.Array(CoreDeviceSchema)

export const ListCoreDevicesResponseSchema = t.Object({
  coreDevices: t.Optional(t.Intersect([CoreDevicesListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const DeploymentSchema = t.Object(
  {
    targetArn: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
    revisionId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    deploymentId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    deploymentName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    creationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    deploymentStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    isLatestForTarget: t.Optional(t.Intersect([IsLatestForTargetSchema, t.Unknown()])),
    parentTargetArn: t.Optional(t.Intersect([ThingGroupARNSchema, t.Unknown()])),
  },
  { description: 'Contains information about a deployment.' },
)

export const DeploymentListSchema = t.Array(DeploymentSchema)

export const ListDeploymentsResponseSchema = t.Object({
  deployments: t.Optional(t.Intersect([DeploymentListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const DeploymentIDSchema = t.String()

export const DeploymentNameSchema = t.String()

export const IoTJobIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const DescriptionSchema = t.String({ minLength: 1, maxLength: 500 })

export const EffectiveDeploymentExecutionStatusSchema = t.UnionEnum(
  [
    'IN_PROGRESS',
    'QUEUED',
    'FAILED',
    'COMPLETED',
    'TIMED_OUT',
    'CANCELED',
    'REJECTED',
    'SUCCEEDED',
  ],
  { default: undefined },
)

export const ReasonSchema = t.String()

export const EffectiveDeploymentErrorCodeSchema = t.String({ minLength: 1, maxLength: 255 })

export const EffectiveDeploymentErrorStackSchema = t.Array(EffectiveDeploymentErrorCodeSchema)

export const EffectiveDeploymentErrorTypeSchema = t.String({ minLength: 1, maxLength: 255 })

export const EffectiveDeploymentErrorTypeListSchema = t.Array(EffectiveDeploymentErrorTypeSchema)

export const EffectiveDeploymentStatusDetailsSchema = t.Object(
  {
    errorStack: t.Optional(t.Intersect([EffectiveDeploymentErrorStackSchema, t.Unknown()])),
    errorTypes: t.Optional(t.Intersect([EffectiveDeploymentErrorTypeListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains all error-related information for the deployment record. The status details will be null if the deployment is in a success state.</p> <note> <p>Greengrass nucleus v2.8.0 or later is required to get an accurate <code>errorStack</code> and <code>errorTypes</code> response. This field will not be returned for earlier Greengrass nucleus versions.</p> </note>',
  },
)

export const EffectiveDeploymentSchema = t.Object(
  {
    deploymentId: t.Intersect([DeploymentIDSchema, t.Unknown()]),
    deploymentName: t.Intersect([DeploymentNameSchema, t.Unknown()]),
    iotJobId: t.Optional(t.Intersect([IoTJobIdSchema, t.Unknown()])),
    iotJobArn: t.Optional(t.Intersect([IoTJobARNSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    targetArn: t.Intersect([TargetARNSchema, t.Unknown()]),
    coreDeviceExecutionStatus: t.Intersect([EffectiveDeploymentExecutionStatusSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
    creationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    modifiedTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    statusDetails: t.Optional(t.Intersect([EffectiveDeploymentStatusDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a deployment job that IoT Greengrass sends to a Greengrass core device.',
  },
)

export const EffectiveDeploymentsListSchema = t.Array(EffectiveDeploymentSchema)

export const ListEffectiveDeploymentsResponseSchema = t.Object({
  effectiveDeployments: t.Optional(t.Intersect([EffectiveDeploymentsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const InstalledComponentLifecycleStateSchema = t.UnionEnum(
  ['NEW', 'INSTALLED', 'STARTING', 'RUNNING', 'STOPPING', 'ERRORED', 'BROKEN', 'FINISHED'],
  { default: undefined },
)

export const LifecycleStateDetailsSchema = t.String({ minLength: 1, maxLength: 1000 })

export const IsRootSchema = t.Boolean()

export const InstalledComponentLifecycleStatusCodeSchema = t.String({
  minLength: 1,
  maxLength: 255,
})

export const InstalledComponentLifecycleStatusCodeListSchema = t.Array(
  InstalledComponentLifecycleStatusCodeSchema,
)

export const InstalledComponentSchema = t.Object(
  {
    componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    lifecycleState: t.Optional(t.Intersect([InstalledComponentLifecycleStateSchema, t.Unknown()])),
    lifecycleStateDetails: t.Optional(t.Intersect([LifecycleStateDetailsSchema, t.Unknown()])),
    isRoot: t.Optional(t.Intersect([IsRootSchema, t.Unknown()])),
    lastStatusChangeTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastReportedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastInstallationSource: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    lifecycleStatusCodes: t.Optional(
      t.Intersect([InstalledComponentLifecycleStatusCodeListSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about a component on a Greengrass core device.' },
)

export const InstalledComponentListSchema = t.Array(InstalledComponentSchema)

export const ListInstalledComponentsResponseSchema = t.Object({
  installedComponents: t.Optional(t.Intersect([InstalledComponentListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenStringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const ResolvedComponentVersionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ComponentVersionARNSchema, t.Unknown()])),
    componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    recipe: t.Optional(t.Intersect([RecipeBlobSchema, t.Unknown()])),
    vendorGuidance: t.Optional(t.Intersect([VendorGuidanceSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a component version that is compatible to run on a Greengrass core device.',
  },
)

export const ResolvedComponentVersionsListSchema = t.Array(ResolvedComponentVersionSchema)

export const ResolveComponentCandidatesResponseSchema = t.Object({
  resolvedComponentVersions: t.Optional(
    t.Intersect([ResolvedComponentVersionsListSchema, t.Unknown()]),
  ),
})

export const ComponentVersionRequirementMapSchema = t.Record(t.String(), NonEmptyStringSchema)

export const ComponentCandidateSchema = t.Object(
  {
    componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    versionRequirements: t.Optional(
      t.Intersect([ComponentVersionRequirementMapSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains information about a component that is a candidate to deploy to a Greengrass core device.',
  },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateConnectivityInfoResponseSchema = t.Object({
  version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AssociateClientDeviceWithCoreDeviceEntryListSchema = t.Array(
  AssociateClientDeviceWithCoreDeviceEntrySchema,
  { minItems: 1, maxItems: 100 },
)

export const AssociateServiceRoleToAccountRequestSchema = t.Object(
  { roleArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'AssociateServiceRoleToAccountRequest' },
)

export const BatchAssociateClientDeviceWithCoreDeviceRequestSchema = t.Object(
  {
    entries: t.Optional(
      t.Intersect([AssociateClientDeviceWithCoreDeviceEntryListSchema, t.Unknown()]),
    ),
  },
  { title: 'BatchAssociateClientDeviceWithCoreDeviceRequest' },
)

export const DisassociateClientDeviceFromCoreDeviceEntryListSchema = t.Array(
  DisassociateClientDeviceFromCoreDeviceEntrySchema,
  { minItems: 1, maxItems: 100 },
)

export const BatchDisassociateClientDeviceFromCoreDeviceRequestSchema = t.Object(
  {
    entries: t.Optional(
      t.Intersect([DisassociateClientDeviceFromCoreDeviceEntryListSchema, t.Unknown()]),
    ),
  },
  { title: 'BatchDisassociateClientDeviceFromCoreDeviceRequest' },
)

export const CancelDeploymentRequestSchema = t.Object({}, { title: 'CancelDeploymentRequest' })

export const ClientTokenStringSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export const ComponentCandidateListSchema = t.Array(ComponentCandidateSchema)

export const ComponentVisibilityScopeSchema = t.UnionEnum(['PRIVATE', 'PUBLIC'], {
  default: undefined,
})

export const LambdaFunctionRecipeSourceSchema = t.Object(
  {
    lambdaArn: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
    componentName: t.Optional(t.Intersect([ComponentNameStringSchema, t.Unknown()])),
    componentVersion: t.Optional(t.Intersect([ComponentVersionStringSchema, t.Unknown()])),
    componentPlatforms: t.Optional(t.Intersect([ComponentPlatformListSchema, t.Unknown()])),
    componentDependencies: t.Optional(t.Intersect([ComponentDependencyMapSchema, t.Unknown()])),
    componentLambdaParameters: t.Optional(
      t.Intersect([LambdaExecutionParametersSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about an Lambda function to import to create a component.' },
)

export const CreateComponentVersionRequestSchema = t.Object(
  {
    inlineRecipe: t.Optional(t.Intersect([RecipeBlobSchema, t.Unknown()])),
    lambdaFunction: t.Optional(t.Intersect([LambdaFunctionRecipeSourceSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenStringSchema, t.Unknown()])),
  },
  { title: 'CreateComponentVersionRequest' },
)

export const DeploymentNameStringSchema = t.String({ minLength: 1, maxLength: 256 })

export const CreateDeploymentRequestSchema = t.Object(
  {
    targetArn: t.Intersect([TargetARNSchema, t.Unknown()]),
    deploymentName: t.Optional(t.Intersect([DeploymentNameStringSchema, t.Unknown()])),
    components: t.Optional(t.Intersect([ComponentDeploymentSpecificationsSchema, t.Unknown()])),
    iotJobConfiguration: t.Optional(
      t.Intersect([DeploymentIoTJobConfigurationSchema, t.Unknown()]),
    ),
    deploymentPolicies: t.Optional(t.Intersect([DeploymentPoliciesSchema, t.Unknown()])),
    parentTargetArn: t.Optional(t.Intersect([ThingGroupARNSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenStringSchema, t.Unknown()])),
  },
  { title: 'CreateDeploymentRequest' },
)

export const DefaultMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DeleteComponentRequestSchema = t.Object({}, { title: 'DeleteComponentRequest' })

export const DeleteCoreDeviceRequestSchema = t.Object({}, { title: 'DeleteCoreDeviceRequest' })

export const DeleteDeploymentRequestSchema = t.Object({}, { title: 'DeleteDeploymentRequest' })

export const DeploymentHistoryFilterSchema = t.UnionEnum(['ALL', 'LATEST_ONLY'], {
  default: undefined,
})

export const DescribeComponentRequestSchema = t.Object({}, { title: 'DescribeComponentRequest' })

export const DisassociateServiceRoleFromAccountRequestSchema = t.Object(
  {},
  { title: 'DisassociateServiceRoleFromAccountRequest' },
)

export const GenericV2ARNSchema = t.String({
  pattern: 'arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*',
})

export const GetComponentRequestSchema = t.Object({}, { title: 'GetComponentRequest' })

export const GetComponentVersionArtifactRequestSchema = t.Object(
  {},
  { title: 'GetComponentVersionArtifactRequest' },
)

export const GetConnectivityInfoRequestSchema = t.Object(
  {},
  { title: 'GetConnectivityInfoRequest' },
)

export const GetCoreDeviceRequestSchema = t.Object({}, { title: 'GetCoreDeviceRequest' })

export const GetDeploymentRequestSchema = t.Object({}, { title: 'GetDeploymentRequest' })

export const GetServiceRoleForAccountRequestSchema = t.Object(
  {},
  { title: 'GetServiceRoleForAccountRequest' },
)

export const InstalledComponentTopologyFilterSchema = t.UnionEnum(['ALL', 'ROOT'], {
  default: undefined,
})

export const ListClientDevicesAssociatedWithCoreDeviceRequestSchema = t.Object(
  {},
  { title: 'ListClientDevicesAssociatedWithCoreDeviceRequest' },
)

export const ListComponentVersionsRequestSchema = t.Object(
  {},
  { title: 'ListComponentVersionsRequest' },
)

export const ListComponentsRequestSchema = t.Object({}, { title: 'ListComponentsRequest' })

export const ListCoreDevicesRequestSchema = t.Object({}, { title: 'ListCoreDevicesRequest' })

export const ListDeploymentsRequestSchema = t.Object({}, { title: 'ListDeploymentsRequest' })

export const ListEffectiveDeploymentsRequestSchema = t.Object(
  {},
  { title: 'ListEffectiveDeploymentsRequest' },
)

export const ListInstalledComponentsRequestSchema = t.Object(
  {},
  { title: 'ListInstalledComponentsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ResolveComponentCandidatesRequestSchema = t.Object(
  {
    platform: t.Optional(t.Intersect([ComponentPlatformSchema, t.Unknown()])),
    componentCandidates: t.Optional(t.Intersect([ComponentCandidateListSchema, t.Unknown()])),
  },
  { title: 'ResolveComponentCandidatesRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateConnectivityInfoRequestSchema = t.Object(
  { connectivityInfo: t.Intersect([ConnectivityInfoListSchema, t.Unknown()]) },
  { title: 'UpdateConnectivityInfoRequest' },
)
