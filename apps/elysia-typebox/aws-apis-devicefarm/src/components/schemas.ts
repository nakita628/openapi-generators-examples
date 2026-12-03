import { t } from 'elysia'

export const AmazonResourceNameSchema = t.String({
  pattern: '^arn:.+',
  minLength: 32,
  maxLength: 1011,
})

export const NameSchema = t.String({ minLength: 0, maxLength: 256 })

export const MessageSchema = t.String({ minLength: 0, maxLength: 16384 })

export const DevicePoolTypeSchema = t.UnionEnum(['CURATED', 'PRIVATE'], { default: undefined })

export const DeviceAttributeSchema = t.UnionEnum(
  [
    'ARN',
    'PLATFORM',
    'FORM_FACTOR',
    'MANUFACTURER',
    'REMOTE_ACCESS_ENABLED',
    'REMOTE_DEBUG_ENABLED',
    'APPIUM_VERSION',
    'INSTANCE_ARN',
    'INSTANCE_LABELS',
    'FLEET_TYPE',
    'OS_VERSION',
    'MODEL',
    'AVAILABILITY',
  ],
  { default: undefined },
)

export const RuleOperatorSchema = t.UnionEnum(
  [
    'EQUALS',
    'LESS_THAN',
    'LESS_THAN_OR_EQUALS',
    'GREATER_THAN',
    'GREATER_THAN_OR_EQUALS',
    'IN',
    'NOT_IN',
    'CONTAINS',
  ],
  { default: undefined },
)

export const StringSchema = t.String()

export const RuleSchema = t.Object(
  {
    attribute: t.Optional(t.Intersect([DeviceAttributeSchema, t.Unknown()])),
    operator: t.Optional(t.Intersect([RuleOperatorSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents a condition for a device pool.' },
)

export const RulesSchema = t.Array(RuleSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DevicePoolSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DevicePoolTypeSchema, t.Unknown()])),
    rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    maxDevices: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of device types.' },
)

export const CreateDevicePoolResultSchema = t.Object(
  { devicePool: t.Optional(t.Intersect([DevicePoolSchema, t.Unknown()])) },
  {
    example: { devicePool: {} },
    description: 'Represents the result of a create device pool request.',
  },
)

export const CreateDevicePoolRequestSchema = t.Object(
  {
    projectArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    rules: t.Intersect([RulesSchema, t.Unknown()]),
    maxDevices: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    title: 'CreateDevicePoolRequest',
    description: 'Represents a request to the create device pool operation.',
  },
)

export const ArgumentExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ServiceAccountExceptionSchema = t.Unknown()

export const BooleanSchema = t.Boolean()

export const PackageIdsSchema = t.Array(StringSchema)

export const InstanceProfileSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    packageCleanup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    excludeAppPackagesFromCleanup: t.Optional(t.Intersect([PackageIdsSchema, t.Unknown()])),
    rebootAfterUse: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Represents the instance profile.' },
)

export const CreateInstanceProfileResultSchema = t.Object({
  instanceProfile: t.Optional(t.Intersect([InstanceProfileSchema, t.Unknown()])),
})

export const CreateInstanceProfileRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    packageCleanup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    excludeAppPackagesFromCleanup: t.Optional(t.Intersect([PackageIdsSchema, t.Unknown()])),
    rebootAfterUse: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateInstanceProfileRequest' },
)

export const NetworkProfileTypeSchema = t.UnionEnum(['CURATED', 'PRIVATE'], { default: undefined })

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const PercentIntegerSchema = t.Integer({ minimum: 0, maximum: 100 })

export const NetworkProfileSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([NetworkProfileTypeSchema, t.Unknown()])),
    uplinkBandwidthBits: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkBandwidthBits: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkDelayMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkDelayMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkJitterMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkJitterMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkLossPercent: t.Optional(t.Intersect([PercentIntegerSchema, t.Unknown()])),
    downlinkLossPercent: t.Optional(t.Intersect([PercentIntegerSchema, t.Unknown()])),
  },
  { description: 'An array of settings that describes characteristics of a network profile.' },
)

export const CreateNetworkProfileResultSchema = t.Object({
  networkProfile: t.Optional(t.Intersect([NetworkProfileSchema, t.Unknown()])),
})

export const CreateNetworkProfileRequestSchema = t.Object(
  {
    projectArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([NetworkProfileTypeSchema, t.Unknown()])),
    uplinkBandwidthBits: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkBandwidthBits: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkDelayMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkDelayMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkJitterMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkJitterMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkLossPercent: t.Optional(t.Intersect([PercentIntegerSchema, t.Unknown()])),
    downlinkLossPercent: t.Optional(t.Intersect([PercentIntegerSchema, t.Unknown()])),
  },
  { title: 'CreateNetworkProfileRequest' },
)

export const JobTimeoutMinutesSchema = t.Integer({ maximum: 9007199254740991 })

export const DateTimeSchema = t.Date()

export const SecurityGroupIdSchema = t.String({
  pattern: '^sg-[0-9a-fA-F]{8,}$',
  minLength: 1,
  maxLength: 4096,
})

export const VpcSecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, {
  minItems: 1,
  maxItems: 5,
})

export const SubnetIdSchema = t.String({
  pattern: '^subnet-[0-9a-fA-F]{8,}$',
  minLength: 1,
  maxLength: 4096,
})

export const VpcSubnetIdsSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 8 })

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 4096 })

export const VpcConfigSchema = t.Object(
  {
    securityGroupIds: t.Intersect([VpcSecurityGroupIdsSchema, t.Unknown()]),
    subnetIds: t.Intersect([VpcSubnetIdsSchema, t.Unknown()]),
    vpcId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  {
    description:
      "Contains the VPC configuration data necessary to interface with AWS Device Farm's services.",
  },
)

export const ProjectSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    defaultJobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  {
    description: 'Represents an operating-system neutral workspace for running and managing tests.',
  },
)

export const CreateProjectResultSchema = t.Object(
  { project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])) },
  {
    example: {
      project: {
        name: 'MyProject',
        arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
        created: '1472660939.152',
      },
    },
    description: 'Represents the result of a create project request.',
  },
)

export const CreateProjectRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    defaultJobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  {
    title: 'CreateProjectRequest',
    description: 'Represents a request to the create project operation.',
  },
)

export const TagOperationExceptionSchema = t.Unknown()

export const ExecutionStatusSchema = t.UnionEnum(
  [
    'PENDING',
    'PENDING_CONCURRENCY',
    'PENDING_DEVICE',
    'PROCESSING',
    'SCHEDULING',
    'PREPARING',
    'RUNNING',
    'COMPLETED',
    'STOPPING',
  ],
  { default: undefined },
)

export const ExecutionResultSchema = t.UnionEnum(
  ['PENDING', 'PASSED', 'WARNED', 'FAILED', 'SKIPPED', 'ERRORED', 'STOPPED'],
  { default: undefined },
)

export const DeviceFormFactorSchema = t.UnionEnum(['PHONE', 'TABLET'], { default: undefined })

export const DevicePlatformSchema = t.UnionEnum(['ANDROID', 'IOS'], { default: undefined })

export const DoubleSchema = t.Number({ format: 'double' })

export const CPUSchema = t.Object(
  {
    frequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clock: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the amount of CPU that an app is using on a physical device. Does not represent system-wide CPU usage.',
  },
)

export const ResolutionSchema = t.Object(
  {
    width: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    height: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the screen resolution of a device in height and width, expressed in pixels.',
  },
)

export const InstanceLabelsSchema = t.Array(StringSchema)

export const InstanceStatusSchema = t.UnionEnum(
  ['IN_USE', 'PREPARING', 'AVAILABLE', 'NOT_AVAILABLE'],
  { default: undefined },
)

export const DeviceInstanceSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    deviceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    labels: t.Optional(t.Intersect([InstanceLabelsSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([InstanceStatusSchema, t.Unknown()])),
    udid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceProfile: t.Optional(t.Intersect([InstanceProfileSchema, t.Unknown()])),
  },
  { description: 'Represents the device instance.' },
)

export const DeviceInstancesSchema = t.Array(DeviceInstanceSchema)

export const DeviceAvailabilitySchema = t.UnionEnum(
  ['TEMPORARY_NOT_AVAILABLE', 'BUSY', 'AVAILABLE', 'HIGHLY_AVAILABLE'],
  { default: undefined },
)

export const DeviceSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    manufacturer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    model: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    modelId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    formFactor: t.Optional(t.Intersect([DeviceFormFactorSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([DevicePlatformSchema, t.Unknown()])),
    os: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([CPUSchema, t.Unknown()])),
    resolution: t.Optional(t.Intersect([ResolutionSchema, t.Unknown()])),
    heapSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    carrier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    radio: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    remoteAccessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    remoteDebugEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    fleetType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fleetName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instances: t.Optional(t.Intersect([DeviceInstancesSchema, t.Unknown()])),
    availability: t.Optional(t.Intersect([DeviceAvailabilitySchema, t.Unknown()])),
  },
  { description: 'Represents a device type that an app is tested against.' },
)

export const HostAddressSchema = t.String({ maxLength: 1024 })

export const ClientIdSchema = t.String({ minLength: 0, maxLength: 64 })

export const BillingMethodSchema = t.UnionEnum(['METERED', 'UNMETERED'], { default: undefined })

export const DeviceMinutesSchema = t.Object(
  {
    total: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    metered: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    unmetered: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the total (metered or unmetered) minutes used by the resource to run tests. Contains the sum of minutes consumed by all children.',
  },
)

export const InteractionModeSchema = t.UnionEnum(['INTERACTIVE', 'NO_VIDEO', 'VIDEO_ONLY'], {
  default: undefined,
})

export const SkipAppResignSchema = t.Boolean()

export const RemoteAccessSessionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    started: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    stopped: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
    instanceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    remoteDebugEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    remoteRecordEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    remoteRecordAppArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    hostAddress: t.Optional(t.Intersect([HostAddressSchema, t.Unknown()])),
    clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    billingMethod: t.Optional(t.Intersect([BillingMethodSchema, t.Unknown()])),
    deviceMinutes: t.Optional(t.Intersect([DeviceMinutesSchema, t.Unknown()])),
    endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    deviceUdid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    interactionMode: t.Optional(t.Intersect([InteractionModeSchema, t.Unknown()])),
    skipAppResign: t.Optional(t.Intersect([SkipAppResignSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  { description: 'Represents information about the remote access session.' },
)

export const CreateRemoteAccessSessionResultSchema = t.Object(
  { remoteAccessSession: t.Optional(t.Intersect([RemoteAccessSessionSchema, t.Unknown()])) },
  {
    example: { remoteAccessSession: {} },
    description: 'Represents the server response from a request to create a remote access session.',
  },
)

export const SshPublicKeySchema = t.String({ minLength: 0, maxLength: 8192 })

export const AmazonResourceNamesSchema = t.Array(AmazonResourceNameSchema)

export const CreateRemoteAccessSessionConfigurationSchema = t.Object(
  {
    billingMethod: t.Optional(t.Intersect([BillingMethodSchema, t.Unknown()])),
    vpceConfigurationArns: t.Optional(t.Intersect([AmazonResourceNamesSchema, t.Unknown()])),
  },
  { description: 'Configuration settings for a remote access session, including billing method.' },
)

export const CreateRemoteAccessSessionRequestSchema = t.Object(
  {
    projectArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    deviceArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    instanceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
    remoteDebugEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    remoteRecordEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    remoteRecordAppArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
    configuration: t.Optional(
      t.Intersect([CreateRemoteAccessSessionConfigurationSchema, t.Unknown()]),
    ),
    interactionMode: t.Optional(t.Intersect([InteractionModeSchema, t.Unknown()])),
    skipAppResign: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'CreateRemoteAccessSessionRequest',
    description: 'Creates and submits a request to start a remote access session.',
  },
)

export const DeviceFarmArnSchema = t.String({
  pattern: '^arn:aws:devicefarm:.+',
  minLength: 32,
  maxLength: 1011,
})

export const SecurityGroupIdsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 5 })

export const SubnetIdsSchema = t.Array(NonEmptyStringSchema, { minItems: 1, maxItems: 8 })

export const TestGridVpcConfigSchema = t.Object(
  {
    securityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
    subnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    vpcId: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  { description: 'The VPC security groups and subnets that are attached to a project.' },
)

export const TestGridProjectSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([DeviceFarmArnSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([TestGridVpcConfigSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'A Selenium testing project. Projects are used to collect and collate sessions.' },
)

export const CreateTestGridProjectResultSchema = t.Object({
  testGridProject: t.Optional(t.Intersect([TestGridProjectSchema, t.Unknown()])),
})

export const ResourceNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 })

export const ResourceDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export const CreateTestGridProjectRequestSchema = t.Object(
  {
    name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([TestGridVpcConfigSchema, t.Unknown()])),
  },
  { title: 'CreateTestGridProjectRequest' },
)

export const InternalServiceExceptionSchema = t.Unknown()

export const SensitiveStringSchema = t.String()

export const CreateTestGridUrlResultSchema = t.Object({
  url: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  expires: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const TestGridUrlExpiresInSecondsInputSchema = t.Integer({ minimum: 60, maximum: 86400 })

export const CreateTestGridUrlRequestSchema = t.Object(
  {
    projectArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    expiresInSeconds: t.Intersect([TestGridUrlExpiresInSecondsInputSchema, t.Unknown()]),
  },
  { title: 'CreateTestGridUrlRequest' },
)

export const UploadTypeSchema = t.UnionEnum(
  [
    'ANDROID_APP',
    'IOS_APP',
    'WEB_APP',
    'EXTERNAL_DATA',
    'APPIUM_JAVA_JUNIT_TEST_PACKAGE',
    'APPIUM_JAVA_TESTNG_TEST_PACKAGE',
    'APPIUM_PYTHON_TEST_PACKAGE',
    'APPIUM_NODE_TEST_PACKAGE',
    'APPIUM_RUBY_TEST_PACKAGE',
    'APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE',
    'APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE',
    'APPIUM_WEB_PYTHON_TEST_PACKAGE',
    'APPIUM_WEB_NODE_TEST_PACKAGE',
    'APPIUM_WEB_RUBY_TEST_PACKAGE',
    'CALABASH_TEST_PACKAGE',
    'INSTRUMENTATION_TEST_PACKAGE',
    'UIAUTOMATION_TEST_PACKAGE',
    'UIAUTOMATOR_TEST_PACKAGE',
    'XCTEST_TEST_PACKAGE',
    'XCTEST_UI_TEST_PACKAGE',
    'APPIUM_JAVA_JUNIT_TEST_SPEC',
    'APPIUM_JAVA_TESTNG_TEST_SPEC',
    'APPIUM_PYTHON_TEST_SPEC',
    'APPIUM_NODE_TEST_SPEC',
    'APPIUM_RUBY_TEST_SPEC',
    'APPIUM_WEB_JAVA_JUNIT_TEST_SPEC',
    'APPIUM_WEB_JAVA_TESTNG_TEST_SPEC',
    'APPIUM_WEB_PYTHON_TEST_SPEC',
    'APPIUM_WEB_NODE_TEST_SPEC',
    'APPIUM_WEB_RUBY_TEST_SPEC',
    'INSTRUMENTATION_TEST_SPEC',
    'XCTEST_UI_TEST_SPEC',
  ],
  { default: undefined },
)

export const UploadStatusSchema = t.UnionEnum(
  ['INITIALIZED', 'PROCESSING', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const SensitiveURLSchema = t.String({ minLength: 0, maxLength: 2048 })

export const MetadataSchema = t.String({ minLength: 0, maxLength: 8192 })

export const ContentTypeSchema = t.String({ minLength: 0, maxLength: 64 })

export const UploadCategorySchema = t.UnionEnum(['CURATED', 'PRIVATE'], { default: undefined })

export const UploadSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UploadTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([UploadStatusSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([SensitiveURLSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    contentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([UploadCategorySchema, t.Unknown()])),
  },
  { description: 'An app or a set of one or more tests to upload or that have been uploaded.' },
)

export const CreateUploadResultSchema = t.Object(
  { upload: t.Optional(t.Intersect([UploadSchema, t.Unknown()])) },
  {
    example: {
      upload: {
        name: 'MyAppiumPythonUpload',
        type: 'APPIUM_PYTHON_TEST_PACKAGE',
        arn: 'arn:aws:devicefarm:us-west-2:123456789101:upload:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/b5340a65-3da7-4da6-a26e-12345EXAMPLE',
        created: '1472661404.186',
        status: 'INITIALIZED',
        url: 'https://prod-us-west-2-uploads.s3-us-west-2.amazonaws.com/arn%3Aaws%3Adevicefarm%3Aus-west-2%3A123456789101%3Aproject%3A5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE/uploads/arn%3Aaws%3Adevicefarm%3Aus-west-2%3A123456789101%3Aupload%3A5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/b5340a65-3da7-4da6-a26e-12345EXAMPLE/MyAppiumPythonUpload?AWSAccessKeyId=1234567891011EXAMPLE&Expires=1472747804&Signature=1234567891011EXAMPLE',
      },
    },
    description: 'Represents the result of a create upload request.',
  },
)

export const CreateUploadRequestSchema = t.Object(
  {
    projectArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    type: t.Intersect([UploadTypeSchema, t.Unknown()]),
    contentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
  },
  {
    title: 'CreateUploadRequest',
    description: 'Represents a request to the create upload operation.',
  },
)

export const VPCEConfigurationNameSchema = t.String({ minLength: 0, maxLength: 1024 })

export const VPCEServiceNameSchema = t.String({ minLength: 0, maxLength: 2048 })

export const ServiceDnsNameSchema = t.String({ minLength: 0, maxLength: 2048 })

export const VPCEConfigurationDescriptionSchema = t.String({ minLength: 0, maxLength: 2048 })

export const VPCEConfigurationSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    vpceConfigurationName: t.Optional(t.Intersect([VPCEConfigurationNameSchema, t.Unknown()])),
    vpceServiceName: t.Optional(t.Intersect([VPCEServiceNameSchema, t.Unknown()])),
    serviceDnsName: t.Optional(t.Intersect([ServiceDnsNameSchema, t.Unknown()])),
    vpceConfigurationDescription: t.Optional(
      t.Intersect([VPCEConfigurationDescriptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents an Amazon Virtual Private Cloud (VPC) endpoint configuration.' },
)

export const CreateVPCEConfigurationResultSchema = t.Object({
  vpceConfiguration: t.Optional(t.Intersect([VPCEConfigurationSchema, t.Unknown()])),
})

export const CreateVPCEConfigurationRequestSchema = t.Object(
  {
    vpceConfigurationName: t.Intersect([VPCEConfigurationNameSchema, t.Unknown()]),
    vpceServiceName: t.Intersect([VPCEServiceNameSchema, t.Unknown()]),
    serviceDnsName: t.Intersect([ServiceDnsNameSchema, t.Unknown()]),
    vpceConfigurationDescription: t.Optional(
      t.Intersect([VPCEConfigurationDescriptionSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateVPCEConfigurationRequest' },
)

export const DeleteDevicePoolResultSchema = t.Object(
  {},
  { example: {}, description: 'Represents the result of a delete device pool request.' },
)

export const DeleteDevicePoolRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'DeleteDevicePoolRequest',
    description: 'Represents a request to the delete device pool operation.',
  },
)

export const DeleteInstanceProfileResultSchema = t.Object({})

export const DeleteInstanceProfileRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteInstanceProfileRequest' },
)

export const DeleteNetworkProfileResultSchema = t.Object({})

export const DeleteNetworkProfileRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteNetworkProfileRequest' },
)

export const DeleteProjectResultSchema = t.Object(
  {},
  { example: {}, description: 'Represents the result of a delete project request.' },
)

export const DeleteProjectRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'DeleteProjectRequest',
    description: 'Represents a request to the delete project operation.',
  },
)

export const DeleteRemoteAccessSessionResultSchema = t.Object(
  {},
  {
    example: {},
    description:
      'The response from the server when a request is made to delete the remote access session.',
  },
)

export const DeleteRemoteAccessSessionRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'DeleteRemoteAccessSessionRequest',
    description: 'Represents the request to delete the specified remote access session.',
  },
)

export const DeleteRunResultSchema = t.Object(
  {},
  { example: {}, description: 'Represents the result of a delete run request.' },
)

export const DeleteRunRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteRunRequest', description: 'Represents a request to the delete run operation.' },
)

export const DeleteTestGridProjectResultSchema = t.Object({})

export const DeleteTestGridProjectRequestSchema = t.Object(
  { projectArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]) },
  { title: 'DeleteTestGridProjectRequest' },
)

export const CannotDeleteExceptionSchema = t.Unknown()

export const DeleteUploadResultSchema = t.Object(
  {},
  { example: {}, description: 'Represents the result of a delete upload request.' },
)

export const DeleteUploadRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'DeleteUploadRequest',
    description: 'Represents a request to the delete upload operation.',
  },
)

export const DeleteVPCEConfigurationResultSchema = t.Object({})

export const DeleteVPCEConfigurationRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteVPCEConfigurationRequest' },
)

export const InvalidOperationExceptionSchema = t.Unknown()

export const AWSAccountNumberSchema = t.String({ minLength: 2, maxLength: 16 })

export const PurchasedDevicesMapSchema = t.Record(t.String(), IntegerSchema)

export const TrialMinutesSchema = t.Object(
  {
    total: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    remaining: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Represents information about free trial device minutes for an AWS account.' },
)

export const MaxSlotMapSchema = t.Record(t.String(), IntegerSchema)

export const AccountSettingsSchema = t.Object(
  {
    awsAccountNumber: t.Optional(t.Intersect([AWSAccountNumberSchema, t.Unknown()])),
    unmeteredDevices: t.Optional(t.Intersect([PurchasedDevicesMapSchema, t.Unknown()])),
    unmeteredRemoteAccessDevices: t.Optional(t.Intersect([PurchasedDevicesMapSchema, t.Unknown()])),
    maxJobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    trialMinutes: t.Optional(t.Intersect([TrialMinutesSchema, t.Unknown()])),
    maxSlots: t.Optional(t.Intersect([MaxSlotMapSchema, t.Unknown()])),
    defaultJobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    skipAppResign: t.Optional(t.Intersect([SkipAppResignSchema, t.Unknown()])),
  },
  { description: 'A container for account-level settings in AWS Device Farm.' },
)

export const GetAccountSettingsResultSchema = t.Object(
  { accountSettings: t.Optional(t.Intersect([AccountSettingsSchema, t.Unknown()])) },
  {
    example: {
      accountSettings: {
        awsAccountNumber: '123456789101',
        unmeteredDevices: { ANDROID: 1, IOS: 2 },
      },
    },
    description:
      'Represents the account settings return values from the <code>GetAccountSettings</code> request.',
  },
)

export const GetAccountSettingsRequestSchema = t.Object(
  {},
  {
    title: 'GetAccountSettingsRequest',
    description: 'Represents the request sent to retrieve the account settings.',
  },
)

export const GetDeviceResultSchema = t.Object(
  { device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])) },
  {
    example: {
      device: {
        name: 'LG G2 (Sprint)',
        arn: 'arn:aws:devicefarm:us-west-2::device:A0E6E6E1059E45918208DF75B2B7EF6C',
        cpu: { architecture: 'armeabi-v7a', clock: 2265.6, frequency: 'MHz' },
        formFactor: 'PHONE',
        heapSize: 256000000,
        image: '75B2B7EF6C12345EXAMPLE',
        manufacturer: 'LG',
        memory: 16000000000,
        model: 'G2 (Sprint)',
        os: '4.2.2',
        platform: 'ANDROID',
        resolution: { height: 1920, width: 1080 },
      },
    },
    description: 'Represents the result of a get device request.',
  },
)

export const GetDeviceRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetDeviceRequest', description: 'Represents a request to the get device request.' },
)

export const GetDeviceInstanceResultSchema = t.Object({
  deviceInstance: t.Optional(t.Intersect([DeviceInstanceSchema, t.Unknown()])),
})

export const GetDeviceInstanceRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetDeviceInstanceRequest' },
)

export const GetDevicePoolResultSchema = t.Object(
  { devicePool: t.Optional(t.Intersect([DevicePoolSchema, t.Unknown()])) },
  {
    example: { devicePool: {} },
    description: 'Represents the result of a get device pool request.',
  },
)

export const GetDevicePoolRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'GetDevicePoolRequest',
    description: 'Represents a request to the get device pool operation.',
  },
)

export const IncompatibilityMessageSchema = t.Object(
  {
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([DeviceAttributeSchema, t.Unknown()])),
  },
  { description: 'Represents information about incompatibility.' },
)

export const IncompatibilityMessagesSchema = t.Array(IncompatibilityMessageSchema)

export const DevicePoolCompatibilityResultSchema = t.Object(
  {
    device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
    compatible: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    incompatibilityMessages: t.Optional(t.Intersect([IncompatibilityMessagesSchema, t.Unknown()])),
  },
  { description: 'Represents a device pool compatibility result.' },
)

export const DevicePoolCompatibilityResultsSchema = t.Array(DevicePoolCompatibilityResultSchema)

export const GetDevicePoolCompatibilityResultSchema = t.Object(
  {
    compatibleDevices: t.Optional(t.Intersect([DevicePoolCompatibilityResultsSchema, t.Unknown()])),
    incompatibleDevices: t.Optional(
      t.Intersect([DevicePoolCompatibilityResultsSchema, t.Unknown()]),
    ),
  },
  {
    example: { compatibleDevices: [], incompatibleDevices: [] },
    description: 'Represents the result of describe device pool compatibility request.',
  },
)

export const TestTypeSchema = t.UnionEnum(
  [
    'BUILTIN_FUZZ',
    'BUILTIN_EXPLORER',
    'WEB_PERFORMANCE_PROFILE',
    'APPIUM_JAVA_JUNIT',
    'APPIUM_JAVA_TESTNG',
    'APPIUM_PYTHON',
    'APPIUM_NODE',
    'APPIUM_RUBY',
    'APPIUM_WEB_JAVA_JUNIT',
    'APPIUM_WEB_JAVA_TESTNG',
    'APPIUM_WEB_PYTHON',
    'APPIUM_WEB_NODE',
    'APPIUM_WEB_RUBY',
    'CALABASH',
    'INSTRUMENTATION',
    'UIAUTOMATION',
    'UIAUTOMATOR',
    'XCTEST',
    'XCTEST_UI',
    'REMOTE_ACCESS_RECORD',
    'REMOTE_ACCESS_REPLAY',
  ],
  { default: undefined },
)

export const FilterSchema = t.String({ minLength: 0, maxLength: 8192 })

export const TestParametersSchema = t.Record(t.String(), StringSchema)

export const ScheduleRunTestSchema = t.Object(
  {
    type: t.Intersect([TestTypeSchema, t.Unknown()]),
    testPackageArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    testSpecArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([FilterSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([TestParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Represents test settings. This data structure is passed in as the test parameter to ScheduleRun. For an example of the JSON request syntax, see <a>ScheduleRun</a>.',
  },
)

export const LocationSchema = t.Object(
  {
    latitude: t.Intersect([DoubleSchema, t.Unknown()]),
    longitude: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents a latitude and longitude pair, expressed in geographic coordinate system degrees (for example, 47.6204, -122.3491).</p> <p>Elevation is currently not supported.</p>',
  },
)

export const IosPathsSchema = t.Array(StringSchema)

export const AndroidPathsSchema = t.Array(StringSchema)

export const DeviceHostPathsSchema = t.Array(StringSchema)

export const CustomerArtifactPathsSchema = t.Object(
  {
    iosPaths: t.Optional(t.Intersect([IosPathsSchema, t.Unknown()])),
    androidPaths: t.Optional(t.Intersect([AndroidPathsSchema, t.Unknown()])),
    deviceHostPaths: t.Optional(t.Intersect([DeviceHostPathsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A JSON object that specifies the paths where the artifacts generated by the customer's tests, on the device or in the test environment, are pulled from.</p> <p>Specify <code>deviceHostPaths</code> and optionally specify either <code>iosPaths</code> or <code>androidPaths</code>.</p> <p>For web app tests, you can specify both <code>iosPaths</code> and <code>androidPaths</code>.</p>",
  },
)

export const RadiosSchema = t.Object(
  {
    wifi: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    bluetooth: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nfc: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    gps: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the set of radios and their states on a device. Examples of radios include Wi-Fi, GPS, Bluetooth, and NFC.',
  },
)

export const ScheduleRunConfigurationSchema = t.Object(
  {
    extraDataPackageArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    networkProfileArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    vpceConfigurationArns: t.Optional(t.Intersect([AmazonResourceNamesSchema, t.Unknown()])),
    customerArtifactPaths: t.Optional(t.Intersect([CustomerArtifactPathsSchema, t.Unknown()])),
    radios: t.Optional(t.Intersect([RadiosSchema, t.Unknown()])),
    auxiliaryApps: t.Optional(t.Intersect([AmazonResourceNamesSchema, t.Unknown()])),
    billingMethod: t.Optional(t.Intersect([BillingMethodSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the settings for a run. Includes things like location, radio states, auxiliary apps, and network profiles.',
  },
)

export const GetDevicePoolCompatibilityRequestSchema = t.Object(
  {
    devicePoolArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    appArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    testType: t.Optional(t.Intersect([TestTypeSchema, t.Unknown()])),
    test: t.Optional(t.Intersect([ScheduleRunTestSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ScheduleRunConfigurationSchema, t.Unknown()])),
  },
  {
    title: 'GetDevicePoolCompatibilityRequest',
    description: 'Represents a request to the get device pool compatibility operation.',
  },
)

export const GetInstanceProfileResultSchema = t.Object({
  instanceProfile: t.Optional(t.Intersect([InstanceProfileSchema, t.Unknown()])),
})

export const GetInstanceProfileRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetInstanceProfileRequest' },
)

export const CountersSchema = t.Object(
  {
    total: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    passed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    failed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    warned: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    errored: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    stopped: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    skipped: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Represents entity counters.' },
)

export const VideoCaptureSchema = t.Boolean()

export const JobSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TestTypeSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    started: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    stopped: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    counters: t.Optional(t.Intersect([CountersSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
    instanceArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    deviceMinutes: t.Optional(t.Intersect([DeviceMinutesSchema, t.Unknown()])),
    videoEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    videoCapture: t.Optional(t.Intersect([VideoCaptureSchema, t.Unknown()])),
  },
  { description: 'Represents a device.' },
)

export const GetJobResultSchema = t.Object(
  { job: t.Optional(t.Intersect([JobSchema, t.Unknown()])) },
  { example: { job: {} }, description: 'Represents the result of a get job request.' },
)

export const GetJobRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetJobRequest', description: 'Represents a request to the get job operation.' },
)

export const GetNetworkProfileResultSchema = t.Object({
  networkProfile: t.Optional(t.Intersect([NetworkProfileSchema, t.Unknown()])),
})

export const GetNetworkProfileRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetNetworkProfileRequest' },
)

export const OfferingTransactionTypeSchema = t.UnionEnum(['PURCHASE', 'RENEW', 'SYSTEM'], {
  default: undefined,
})

export const OfferingIdentifierSchema = t.String({ minLength: 32 })

export const OfferingTypeSchema = t.Literal('RECURRING')

export const CurrencyCodeSchema = t.Literal('USD')

export const MonetaryAmountSchema = t.Object(
  {
    amount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    currencyCode: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
  },
  { description: 'A number that represents the monetary amount for an offering or transaction.' },
)

export const RecurringChargeFrequencySchema = t.Literal('MONTHLY')

export const RecurringChargeSchema = t.Object(
  {
    cost: t.Optional(t.Intersect([MonetaryAmountSchema, t.Unknown()])),
    frequency: t.Optional(t.Intersect([RecurringChargeFrequencySchema, t.Unknown()])),
  },
  { description: 'Specifies whether charges for devices are recurring.' },
)

export const RecurringChargesSchema = t.Array(RecurringChargeSchema)

export const OfferingSchema = t.Object(
  {
    id: t.Optional(t.Intersect([OfferingIdentifierSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([OfferingTypeSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([DevicePlatformSchema, t.Unknown()])),
    recurringCharges: t.Optional(t.Intersect([RecurringChargesSchema, t.Unknown()])),
  },
  { description: 'Represents the metadata of a device offering.' },
)

export const OfferingStatusSchema = t.Object(
  {
    type: t.Optional(t.Intersect([OfferingTransactionTypeSchema, t.Unknown()])),
    offering: t.Optional(t.Intersect([OfferingSchema, t.Unknown()])),
    quantity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    effectiveOn: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'The status of the offering.' },
)

export const OfferingStatusMapSchema = t.Record(t.String(), OfferingStatusSchema)

export const PaginationTokenSchema = t.String({ minLength: 4, maxLength: 1024 })

export const GetOfferingStatusResultSchema = t.Object(
  {
    current: t.Optional(t.Intersect([OfferingStatusMapSchema, t.Unknown()])),
    nextPeriod: t.Optional(t.Intersect([OfferingStatusMapSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      current: {
        'D68B3C05-1BA6-4360-BC69-12345EXAMPLE': {
          offering: {
            type: 'RECURRING',
            description: 'Android Remote Access Unmetered Device Slot',
            id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
            platform: 'ANDROID',
          },
          quantity: 1,
        },
      },
      nextPeriod: {
        'D68B3C05-1BA6-4360-BC69-12345EXAMPLE': {
          effectiveOn: '1472688000',
          offering: {
            type: 'RECURRING',
            description: 'Android Remote Access Unmetered Device Slot',
            id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
            platform: 'ANDROID',
          },
          quantity: 1,
        },
      },
    },
    description: 'Returns the status result for a device offering.',
  },
)

export const GetOfferingStatusRequestSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  {
    title: 'GetOfferingStatusRequest',
    description:
      'Represents the request to retrieve the offering status for the specified customer or account.',
  },
)

export const NotEligibleExceptionSchema = t.Unknown()

export const GetProjectResultSchema = t.Object(
  { project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])) },
  {
    example: {
      project: {
        name: 'My Project',
        arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
        created: '1472660939.152',
      },
    },
    description: 'Represents the result of a get project request.',
  },
)

export const GetProjectRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetProjectRequest', description: 'Represents a request to the get project operation.' },
)

export const GetRemoteAccessSessionResultSchema = t.Object(
  { remoteAccessSession: t.Optional(t.Intersect([RemoteAccessSessionSchema, t.Unknown()])) },
  {
    example: { remoteAccessSession: {} },
    description:
      'Represents the response from the server that lists detailed information about the remote access session.',
  },
)

export const GetRemoteAccessSessionRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'GetRemoteAccessSessionRequest',
    description:
      'Represents the request to get information about the specified remote access session.',
  },
)

export const ExecutionResultCodeSchema = t.UnionEnum(
  ['PARSING_FAILED', 'VPC_ENDPOINT_SETUP_FAILED'],
  { default: undefined },
)

export const DeviceFilterAttributeSchema = t.UnionEnum(
  [
    'ARN',
    'PLATFORM',
    'OS_VERSION',
    'MODEL',
    'AVAILABILITY',
    'FORM_FACTOR',
    'MANUFACTURER',
    'REMOTE_ACCESS_ENABLED',
    'REMOTE_DEBUG_ENABLED',
    'INSTANCE_ARN',
    'INSTANCE_LABELS',
    'FLEET_TYPE',
  ],
  { default: undefined },
)

export const DeviceFilterValuesSchema = t.Array(StringSchema)

export const DeviceFilterSchema = t.Object(
  {
    attribute: t.Intersect([DeviceFilterAttributeSchema, t.Unknown()]),
    operator: t.Intersect([RuleOperatorSchema, t.Unknown()]),
    values: t.Intersect([DeviceFilterValuesSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents a device filter used to select a set of devices to be included in a test run. This data structure is passed in as the <code>deviceSelectionConfiguration</code> parameter to <code>ScheduleRun</code>. For an example of the JSON request syntax, see <a>ScheduleRun</a>.</p> <p>It is also passed in as the <code>filters</code> parameter to <code>ListDevices</code>. For an example of the JSON request syntax, see <a>ListDevices</a>.</p>',
  },
)

export const DeviceFiltersSchema = t.Array(DeviceFilterSchema)

export const DeviceSelectionResultSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([DeviceFiltersSchema, t.Unknown()])),
    matchedDevicesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    maxDevices: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the run results requested by the device selection configuration and how many devices were returned. For an example of the JSON response syntax, see <a>ScheduleRun</a>.',
  },
)

export const RunSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TestTypeSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([DevicePlatformSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    started: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    stopped: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    counters: t.Optional(t.Intersect([CountersSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    totalJobs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    completedJobs: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    billingMethod: t.Optional(t.Intersect([BillingMethodSchema, t.Unknown()])),
    deviceMinutes: t.Optional(t.Intersect([DeviceMinutesSchema, t.Unknown()])),
    networkProfile: t.Optional(t.Intersect([NetworkProfileSchema, t.Unknown()])),
    parsingResultUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resultCode: t.Optional(t.Intersect([ExecutionResultCodeSchema, t.Unknown()])),
    seed: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    appUpload: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    eventCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    jobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    devicePoolArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    radios: t.Optional(t.Intersect([RadiosSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    customerArtifactPaths: t.Optional(t.Intersect([CustomerArtifactPathsSchema, t.Unknown()])),
    webUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    skipAppResign: t.Optional(t.Intersect([SkipAppResignSchema, t.Unknown()])),
    testSpecArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    deviceSelectionResult: t.Optional(t.Intersect([DeviceSelectionResultSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a test run on a set of devices with a given app package, test parameters, and so on.',
  },
)

export const GetRunResultSchema = t.Object(
  { run: t.Optional(t.Intersect([RunSchema, t.Unknown()])) },
  {
    example: {
      run: {
        name: 'My Test Run',
        type: 'BUILTIN_EXPLORER',
        arn: 'arn:aws:devicefarm:us-west-2:123456789101:run:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/0fcac17b-6122-44d7-ae5a-12345EXAMPLE',
        billingMethod: 'METERED',
        completedJobs: 0,
        counters: { errored: 0, failed: 0, passed: 0, skipped: 0, stopped: 0, total: 0, warned: 0 },
        created: '1472667509.852',
        deviceMinutes: { metered: 0, total: 0, unmetered: 0 },
        platform: 'ANDROID',
        result: 'PENDING',
        status: 'RUNNING',
        totalJobs: 3,
      },
    },
    description: 'Represents the result of a get run request.',
  },
)

export const GetRunRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetRunRequest', description: 'Represents a request to the get run operation.' },
)

export const SuiteSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TestTypeSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    started: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    stopped: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    counters: t.Optional(t.Intersect([CountersSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    deviceMinutes: t.Optional(t.Intersect([DeviceMinutesSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of one or more tests.' },
)

export const GetSuiteResultSchema = t.Object(
  { suite: t.Optional(t.Intersect([SuiteSchema, t.Unknown()])) },
  { example: { suite: {} }, description: 'Represents the result of a get suite request.' },
)

export const GetSuiteRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetSuiteRequest', description: 'Represents a request to the get suite operation.' },
)

export const TestSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TestTypeSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    started: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    stopped: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    counters: t.Optional(t.Intersect([CountersSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    deviceMinutes: t.Optional(t.Intersect([DeviceMinutesSchema, t.Unknown()])),
  },
  { description: 'Represents a condition that is evaluated.' },
)

export const GetTestResultSchema = t.Object(
  { test: t.Optional(t.Intersect([TestSchema, t.Unknown()])) },
  { example: { test: {} }, description: 'Represents the result of a get test request.' },
)

export const GetTestRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetTestRequest', description: 'Represents a request to the get test operation.' },
)

export const GetTestGridProjectResultSchema = t.Object({
  testGridProject: t.Optional(t.Intersect([TestGridProjectSchema, t.Unknown()])),
})

export const GetTestGridProjectRequestSchema = t.Object(
  { projectArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]) },
  { title: 'GetTestGridProjectRequest' },
)

export const TestGridSessionStatusSchema = t.UnionEnum(['ACTIVE', 'CLOSED', 'ERRORED'], {
  default: undefined,
})

export const TestGridSessionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([DeviceFarmArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TestGridSessionStatusSchema, t.Unknown()])),
    created: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ended: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    billingMinutes: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    seleniumProperties: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A <a>TestGridSession</a> is a single instance of a browser launched from the URL provided by a call to <a>CreateTestGridUrl</a>.',
  },
)

export const GetTestGridSessionResultSchema = t.Object({
  testGridSession: t.Optional(t.Intersect([TestGridSessionSchema, t.Unknown()])),
})

export const ResourceIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 128 })

export const GetTestGridSessionRequestSchema = t.Object(
  {
    projectArn: t.Optional(t.Intersect([DeviceFarmArnSchema, t.Unknown()])),
    sessionId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    sessionArn: t.Optional(t.Intersect([DeviceFarmArnSchema, t.Unknown()])),
  },
  { title: 'GetTestGridSessionRequest' },
)

export const GetUploadResultSchema = t.Object(
  { upload: t.Optional(t.Intersect([UploadSchema, t.Unknown()])) },
  { example: { upload: {} }, description: 'Represents the result of a get upload request.' },
)

export const GetUploadRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetUploadRequest', description: 'Represents a request to the get upload operation.' },
)

export const GetVPCEConfigurationResultSchema = t.Object({
  vpceConfiguration: t.Optional(t.Intersect([VPCEConfigurationSchema, t.Unknown()])),
})

export const GetVPCEConfigurationRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'GetVPCEConfigurationRequest' },
)

export const InstallToRemoteAccessSessionResultSchema = t.Object(
  { appUpload: t.Optional(t.Intersect([UploadSchema, t.Unknown()])) },
  {
    example: { appUpload: {} },
    description:
      'Represents the response from the server after AWS Device Farm makes a request to install to a remote access session.',
  },
)

export const InstallToRemoteAccessSessionRequestSchema = t.Object(
  {
    remoteAccessSessionArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    appArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
  },
  {
    title: 'InstallToRemoteAccessSessionRequest',
    description:
      'Represents the request to install an Android application (in .apk format) or an iOS application (in .ipa format) as part of a remote access session.',
  },
)

export const ArtifactTypeSchema = t.UnionEnum(
  [
    'UNKNOWN',
    'SCREENSHOT',
    'DEVICE_LOG',
    'MESSAGE_LOG',
    'VIDEO_LOG',
    'RESULT_LOG',
    'SERVICE_LOG',
    'WEBKIT_LOG',
    'INSTRUMENTATION_OUTPUT',
    'EXERCISER_MONKEY_OUTPUT',
    'CALABASH_JSON_OUTPUT',
    'CALABASH_PRETTY_OUTPUT',
    'CALABASH_STANDARD_OUTPUT',
    'CALABASH_JAVA_XML_OUTPUT',
    'AUTOMATION_OUTPUT',
    'APPIUM_SERVER_OUTPUT',
    'APPIUM_JAVA_OUTPUT',
    'APPIUM_JAVA_XML_OUTPUT',
    'APPIUM_PYTHON_OUTPUT',
    'APPIUM_PYTHON_XML_OUTPUT',
    'EXPLORER_EVENT_LOG',
    'EXPLORER_SUMMARY_LOG',
    'APPLICATION_CRASH_REPORT',
    'XCTEST_LOG',
    'VIDEO',
    'CUSTOMER_ARTIFACT',
    'CUSTOMER_ARTIFACT_LOG',
    'TESTSPEC_OUTPUT',
  ],
  { default: undefined },
)

export const URLSchema = t.String({ minLength: 0, maxLength: 2048 })

export const ArtifactSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([ArtifactTypeSchema, t.Unknown()])),
    extension: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([URLSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a test. Examples of artifacts include logs and screenshots.',
  },
)

export const ArtifactsSchema = t.Array(ArtifactSchema)

export const ListArtifactsResultSchema = t.Object(
  {
    artifacts: t.Optional(t.Intersect([ArtifactsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the result of a list artifacts operation.' },
)

export const ArtifactCategorySchema = t.UnionEnum(['SCREENSHOT', 'FILE', 'LOG'], {
  default: undefined,
})

export const ListArtifactsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    type: t.Intersect([ArtifactCategorySchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListArtifactsRequest',
    description: 'Represents a request to the list artifacts operation.',
  },
)

export const ListDeviceInstancesResultSchema = t.Object({
  deviceInstances: t.Optional(t.Intersect([DeviceInstancesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListDeviceInstancesRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListDeviceInstancesRequest' },
)

export const DevicePoolsSchema = t.Array(DevicePoolSchema)

export const ListDevicePoolsResultSchema = t.Object(
  {
    devicePools: t.Optional(t.Intersect([DevicePoolsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      devicePools: [
        {
          name: 'Top Devices',
          arn: 'arn:aws:devicefarm:us-west-2::devicepool:082d10e5-d7d7-48a5-ba5c-12345EXAMPLE',
          description: 'Top devices',
          rules: [
            {
              value:
                '["arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE"]',
              attribute: 'ARN',
              operator: 'IN',
            },
          ],
        },
        {
          name: 'My Android Device Pool',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:devicepool:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/bf96e75a-28f6-4e61-b6a7-12345EXAMPLE',
          description: 'Samsung Galaxy Android devices',
          rules: [
            {
              value:
                '["arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE","arn:aws:devicefarm:us-west-2::device:123456789EXAMPLE"]',
              attribute: 'ARN',
              operator: 'IN',
            },
          ],
        },
      ],
    },
    description: 'Represents the result of a list device pools request.',
  },
)

export const ListDevicePoolsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([DevicePoolTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListDevicePoolsRequest',
    description: 'Represents the result of a list device pools request.',
  },
)

export const DevicesSchema = t.Array(DeviceSchema)

export const ListDevicesResultSchema = t.Object(
  {
    devices: t.Optional(t.Intersect([DevicesSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { example: {}, description: 'Represents the result of a list devices operation.' },
)

export const ListDevicesRequestSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([DeviceFiltersSchema, t.Unknown()])),
  },
  { title: 'ListDevicesRequest', description: 'Represents the result of a list devices request.' },
)

export const InstanceProfilesSchema = t.Array(InstanceProfileSchema)

export const ListInstanceProfilesResultSchema = t.Object({
  instanceProfiles: t.Optional(t.Intersect([InstanceProfilesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListInstanceProfilesRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListInstanceProfilesRequest' },
)

export const JobsSchema = t.Array(JobSchema)

export const ListJobsResultSchema = t.Object(
  {
    jobs: t.Optional(t.Intersect([JobsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the result of a list jobs request.' },
)

export const ListJobsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListJobsRequest', description: 'Represents a request to the list jobs operation.' },
)

export const NetworkProfilesSchema = t.Array(NetworkProfileSchema)

export const ListNetworkProfilesResultSchema = t.Object({
  networkProfiles: t.Optional(t.Intersect([NetworkProfilesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListNetworkProfilesRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([NetworkProfileTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListNetworkProfilesRequest' },
)

export const OfferingPromotionIdentifierSchema = t.String({ minLength: 4 })

export const OfferingPromotionSchema = t.Object(
  {
    id: t.Optional(t.Intersect([OfferingPromotionIdentifierSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Represents information about an offering promotion.' },
)

export const OfferingPromotionsSchema = t.Array(OfferingPromotionSchema)

export const ListOfferingPromotionsResultSchema = t.Object({
  offeringPromotions: t.Optional(t.Intersect([OfferingPromotionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListOfferingPromotionsRequestSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'ListOfferingPromotionsRequest' },
)

export const TransactionIdentifierSchema = t.String({ minLength: 32 })

export const OfferingTransactionSchema = t.Object(
  {
    offeringStatus: t.Optional(t.Intersect([OfferingStatusSchema, t.Unknown()])),
    transactionId: t.Optional(t.Intersect([TransactionIdentifierSchema, t.Unknown()])),
    offeringPromotionId: t.Optional(t.Intersect([OfferingPromotionIdentifierSchema, t.Unknown()])),
    createdOn: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    cost: t.Optional(t.Intersect([MonetaryAmountSchema, t.Unknown()])),
  },
  { description: 'Represents the metadata of an offering transaction.' },
)

export const OfferingTransactionsSchema = t.Array(OfferingTransactionSchema)

export const ListOfferingTransactionsResultSchema = t.Object(
  {
    offeringTransactions: t.Optional(t.Intersect([OfferingTransactionsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      offeringTransactions: [
        {
          cost: { amount: 0, currencyCode: 'USD' },
          createdOn: '1470021420',
          offeringStatus: {
            type: 'RENEW',
            effectiveOn: '1472688000',
            offering: {
              type: 'RECURRING',
              description: 'Android Remote Access Unmetered Device Slot',
              id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 0,
          },
          transactionId: '03728003-d1ea-4851-abd6-12345EXAMPLE',
        },
        {
          cost: { amount: 250, currencyCode: 'USD' },
          createdOn: '1470021420',
          offeringStatus: {
            type: 'PURCHASE',
            effectiveOn: '1470021420',
            offering: {
              type: 'RECURRING',
              description: 'Android Remote Access Unmetered Device Slot',
              id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 1,
          },
          transactionId: '56820b6e-06bd-473a-8ff8-12345EXAMPLE',
        },
        {
          cost: { amount: 175, currencyCode: 'USD' },
          createdOn: '1465538520',
          offeringStatus: {
            type: 'PURCHASE',
            effectiveOn: '1465538520',
            offering: {
              type: 'RECURRING',
              description: 'Android Unmetered Device Slot',
              id: '8980F81C-00D7-469D-8EC6-12345EXAMPLE',
              platform: 'ANDROID',
            },
            quantity: 1,
          },
          transactionId: '953ae2c6-d760-4a04-9597-12345EXAMPLE',
        },
        {
          cost: { amount: 8.07, currencyCode: 'USD' },
          createdOn: '1459344300',
          offeringStatus: {
            type: 'PURCHASE',
            effectiveOn: '1459344300',
            offering: {
              type: 'RECURRING',
              description: 'iOS Unmetered Device Slot',
              id: 'A53D4D73-A6F6-4B82-A0B0-12345EXAMPLE',
              platform: 'IOS',
            },
            quantity: 1,
          },
          transactionId: '2baf9021-ae3e-47f5-ab52-12345EXAMPLE',
        },
      ],
    },
    description: 'Returns the transaction log of the specified offerings.',
  },
)

export const ListOfferingTransactionsRequestSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  {
    title: 'ListOfferingTransactionsRequest',
    description: 'Represents the request to list the offering transaction history.',
  },
)

export const OfferingsSchema = t.Array(OfferingSchema)

export const ListOfferingsResultSchema = t.Object(
  {
    offerings: t.Optional(t.Intersect([OfferingsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      offerings: [
        {
          type: 'RECURRING',
          description: 'iOS Unmetered Device Slot',
          id: 'A53D4D73-A6F6-4B82-A0B0-12345EXAMPLE',
          platform: 'IOS',
          recurringCharges: [{ cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' }],
        },
        {
          type: 'RECURRING',
          description: 'Android Unmetered Device Slot',
          id: '8980F81C-00D7-469D-8EC6-12345EXAMPLE',
          platform: 'ANDROID',
          recurringCharges: [{ cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' }],
        },
        {
          type: 'RECURRING',
          description: 'Android Remote Access Unmetered Device Slot',
          id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
          platform: 'ANDROID',
          recurringCharges: [{ cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' }],
        },
        {
          type: 'RECURRING',
          description: 'iOS Remote Access Unmetered Device Slot',
          id: '552B4DAD-A6C9-45C4-94FB-12345EXAMPLE',
          platform: 'IOS',
          recurringCharges: [{ cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' }],
        },
      ],
    },
    description: 'Represents the return values of the list of offerings.',
  },
)

export const ListOfferingsRequestSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])) },
  { title: 'ListOfferingsRequest', description: 'Represents the request to list all offerings.' },
)

export const ProjectsSchema = t.Array(ProjectSchema)

export const ListProjectsResultSchema = t.Object(
  {
    projects: t.Optional(t.Intersect([ProjectsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      projects: [
        {
          name: 'My Test Project',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:7ad300ed-8183-41a7-bf94-12345EXAMPLE',
          created: '1453163262.105',
        },
        {
          name: 'Hello World',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:d6b087d9-56db-4e44-b9ec-12345EXAMPLE',
          created: '1470350112.439',
        },
      ],
    },
    description: 'Represents the result of a list projects request.',
  },
)

export const ListProjectsRequestSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListProjectsRequest',
    description: 'Represents a request to the list projects operation.',
  },
)

export const RemoteAccessSessionsSchema = t.Array(RemoteAccessSessionSchema)

export const ListRemoteAccessSessionsResultSchema = t.Object(
  {
    remoteAccessSessions: t.Optional(t.Intersect([RemoteAccessSessionsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: { remoteAccessSessions: [] },
    description:
      'Represents the response from the server after AWS Device Farm makes a request to return information about the remote access session.',
  },
)

export const ListRemoteAccessSessionsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListRemoteAccessSessionsRequest',
    description: 'Represents the request to return information about the remote access session.',
  },
)

export const RunsSchema = t.Array(RunSchema)

export const ListRunsResultSchema = t.Object(
  {
    runs: t.Optional(t.Intersect([RunsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: {
      runs: [
        {
          name: 'My Test Run',
          type: 'BUILTIN_EXPLORER',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:run:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/0fcac17b-6122-44d7-ae5a-12345EXAMPLE',
          billingMethod: 'METERED',
          completedJobs: 0,
          counters: {
            errored: 0,
            failed: 0,
            passed: 0,
            skipped: 0,
            stopped: 0,
            total: 0,
            warned: 0,
          },
          created: '1472667509.852',
          deviceMinutes: { metered: 0, total: 0, unmetered: 0 },
          platform: 'ANDROID',
          result: 'PENDING',
          status: 'RUNNING',
          totalJobs: 3,
        },
      ],
    },
    description: 'Represents the result of a list runs request.',
  },
)

export const ListRunsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListRunsRequest', description: 'Represents a request to the list runs operation.' },
)

export const SampleTypeSchema = t.UnionEnum(
  [
    'CPU',
    'MEMORY',
    'THREADS',
    'RX_RATE',
    'TX_RATE',
    'RX',
    'TX',
    'NATIVE_FRAMES',
    'NATIVE_FPS',
    'NATIVE_MIN_DRAWTIME',
    'NATIVE_AVG_DRAWTIME',
    'NATIVE_MAX_DRAWTIME',
    'OPENGL_FRAMES',
    'OPENGL_FPS',
    'OPENGL_MIN_DRAWTIME',
    'OPENGL_AVG_DRAWTIME',
    'OPENGL_MAX_DRAWTIME',
  ],
  { default: undefined },
)

export const SampleSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([SampleTypeSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([URLSchema, t.Unknown()])),
  },
  { description: 'Represents a sample of performance data.' },
)

export const SamplesSchema = t.Array(SampleSchema)

export const ListSamplesResultSchema = t.Object(
  {
    samples: t.Optional(t.Intersect([SamplesSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { example: { samples: [] }, description: 'Represents the result of a list samples request.' },
)

export const ListSamplesRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListSamplesRequest',
    description: 'Represents a request to the list samples operation.',
  },
)

export const SuitesSchema = t.Array(SuiteSchema)

export const ListSuitesResultSchema = t.Object(
  {
    suites: t.Optional(t.Intersect([SuitesSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { example: { suites: [] }, description: 'Represents the result of a list suites request.' },
)

export const ListSuitesRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListSuitesRequest', description: 'Represents a request to the list suites operation.' },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'The metadata that you apply to a resource to help you categorize and organize it. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { maxItems: 150 })

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([DeviceFarmArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TestGridProjectsSchema = t.Array(TestGridProjectSchema)

export const ListTestGridProjectsResultSchema = t.Object({
  testGridProjects: t.Optional(t.Intersect([TestGridProjectsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const MaxPageSizeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListTestGridProjectsRequestSchema = t.Object(
  {
    maxResult: t.Optional(t.Intersect([MaxPageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTestGridProjectsRequest' },
)

export const TestGridSessionActionSchema = t.Object(
  {
    action: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    started: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    duration: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requestMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An action taken by a <a>TestGridSession</a> browser instance.' },
)

export const TestGridSessionActionsSchema = t.Array(TestGridSessionActionSchema)

export const ListTestGridSessionActionsResultSchema = t.Object({
  actions: t.Optional(t.Intersect([TestGridSessionActionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTestGridSessionActionsRequestSchema = t.Object(
  {
    sessionArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    maxResult: t.Optional(t.Intersect([MaxPageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTestGridSessionActionsRequest' },
)

export const TestGridSessionArtifactTypeSchema = t.UnionEnum(['UNKNOWN', 'VIDEO', 'SELENIUM_LOG'], {
  default: undefined,
})

export const TestGridSessionArtifactSchema = t.Object(
  {
    filename: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([TestGridSessionArtifactTypeSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Artifacts are video and other files that are produced in the process of running a browser in an automated context. </p> <note> <p>Video elements might be broken up into multiple artifacts as they grow in size during creation. </p> </note>',
  },
)

export const TestGridSessionArtifactsSchema = t.Array(TestGridSessionArtifactSchema)

export const ListTestGridSessionArtifactsResultSchema = t.Object({
  artifacts: t.Optional(t.Intersect([TestGridSessionArtifactsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TestGridSessionArtifactCategorySchema = t.UnionEnum(['VIDEO', 'LOG'], {
  default: undefined,
})

export const ListTestGridSessionArtifactsRequestSchema = t.Object(
  {
    sessionArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([TestGridSessionArtifactCategorySchema, t.Unknown()])),
    maxResult: t.Optional(t.Intersect([MaxPageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTestGridSessionArtifactsRequest' },
)

export const TestGridSessionsSchema = t.Array(TestGridSessionSchema)

export const ListTestGridSessionsResultSchema = t.Object({
  testGridSessions: t.Optional(t.Intersect([TestGridSessionsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTestGridSessionsRequestSchema = t.Object(
  {
    projectArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([TestGridSessionStatusSchema, t.Unknown()])),
    creationTimeAfter: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    creationTimeBefore: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    endTimeAfter: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    endTimeBefore: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    maxResult: t.Optional(t.Intersect([MaxPageSizeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTestGridSessionsRequest' },
)

export const TestsSchema = t.Array(TestSchema)

export const ListTestsResultSchema = t.Object(
  {
    tests: t.Optional(t.Intersect([TestsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { example: { tests: [] }, description: 'Represents the result of a list tests request.' },
)

export const ListTestsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTestsRequest', description: 'Represents a request to the list tests operation.' },
)

export const ProblemDetailSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  { description: 'Information about a problem detail.' },
)

export const ProblemSchema = t.Object(
  {
    run: t.Optional(t.Intersect([ProblemDetailSchema, t.Unknown()])),
    job: t.Optional(t.Intersect([ProblemDetailSchema, t.Unknown()])),
    suite: t.Optional(t.Intersect([ProblemDetailSchema, t.Unknown()])),
    test: t.Optional(t.Intersect([ProblemDetailSchema, t.Unknown()])),
    device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
    result: t.Optional(t.Intersect([ExecutionResultSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Represents a specific warning or failure.' },
)

export const ProblemsSchema = t.Array(ProblemSchema)

export const UniqueProblemSchema = t.Object(
  {
    message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    problems: t.Optional(t.Intersect([ProblemsSchema, t.Unknown()])),
  },
  { description: 'A collection of one or more problems, grouped by their result.' },
)

export const UniqueProblemsSchema = t.Array(UniqueProblemSchema)

export const UniqueProblemsByExecutionResultMapSchema = t.Record(t.String(), UniqueProblemsSchema)

export const ListUniqueProblemsResultSchema = t.Object(
  {
    uniqueProblems: t.Optional(
      t.Intersect([UniqueProblemsByExecutionResultMapSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    example: { uniqueProblems: {} },
    description: 'Represents the result of a list unique problems request.',
  },
)

export const ListUniqueProblemsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListUniqueProblemsRequest',
    description: 'Represents a request to the list unique problems operation.',
  },
)

export const UploadsSchema = t.Array(UploadSchema)

export const ListUploadsResultSchema = t.Object(
  {
    uploads: t.Optional(t.Intersect([UploadsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { example: { uploads: [] }, description: 'Represents the result of a list uploads request.' },
)

export const ListUploadsRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    type: t.Optional(t.Intersect([UploadTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListUploadsRequest',
    description: 'Represents a request to the list uploads operation.',
  },
)

export const VPCEConfigurationsSchema = t.Array(VPCEConfigurationSchema)

export const ListVPCEConfigurationsResultSchema = t.Object({
  vpceConfigurations: t.Optional(t.Intersect([VPCEConfigurationsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListVPCEConfigurationsRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListVPCEConfigurationsRequest' },
)

export const PurchaseOfferingResultSchema = t.Object(
  { offeringTransaction: t.Optional(t.Intersect([OfferingTransactionSchema, t.Unknown()])) },
  {
    example: {
      offeringTransaction: {
        cost: { amount: 8.07, currencyCode: 'USD' },
        createdOn: '1472648340',
        offeringStatus: {
          type: 'PURCHASE',
          effectiveOn: '1472648340',
          offering: {
            type: 'RECURRING',
            description: 'Android Remote Access Unmetered Device Slot',
            id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
            platform: 'ANDROID',
          },
          quantity: 1,
        },
        transactionId: 'd30614ed-1b03-404c-9893-12345EXAMPLE',
      },
    },
    description: 'The result of the purchase offering (for example, success or failure).',
  },
)

export const PurchaseOfferingRequestSchema = t.Object(
  {
    offeringId: t.Intersect([OfferingIdentifierSchema, t.Unknown()]),
    quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    offeringPromotionId: t.Optional(t.Intersect([OfferingPromotionIdentifierSchema, t.Unknown()])),
  },
  {
    title: 'PurchaseOfferingRequest',
    description: 'Represents a request for a purchase offering.',
  },
)

export const RenewOfferingResultSchema = t.Object(
  { offeringTransaction: t.Optional(t.Intersect([OfferingTransactionSchema, t.Unknown()])) },
  {
    example: {
      offeringTransaction: {
        cost: { amount: 250, currencyCode: 'USD' },
        createdOn: '1472648880',
        offeringStatus: {
          type: 'RENEW',
          effectiveOn: '1472688000',
          offering: {
            type: 'RECURRING',
            description: 'Android Remote Access Unmetered Device Slot',
            id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
            platform: 'ANDROID',
          },
          quantity: 1,
        },
        transactionId: 'e90f1405-8c35-4561-be43-12345EXAMPLE',
      },
    },
    description: 'The result of a renewal offering.',
  },
)

export const RenewOfferingRequestSchema = t.Object(
  {
    offeringId: t.Intersect([OfferingIdentifierSchema, t.Unknown()]),
    quantity: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { title: 'RenewOfferingRequest', description: 'A request that represents an offering renewal.' },
)

export const ScheduleRunResultSchema = t.Object(
  { run: t.Optional(t.Intersect([RunSchema, t.Unknown()])) },
  { example: { run: {} }, description: 'Represents the result of a schedule run request.' },
)

export const DeviceSelectionConfigurationSchema = t.Object(
  {
    filters: t.Intersect([DeviceFiltersSchema, t.Unknown()]),
    maxDevices: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the device filters used in a test run and the maximum number of devices to be included in the run. It is passed in as the <code>deviceSelectionConfiguration</code> request parameter in <a>ScheduleRun</a>.',
  },
)

export const AccountsCleanupSchema = t.Boolean()

export const AppPackagesCleanupSchema = t.Boolean()

export const ExecutionConfigurationSchema = t.Object(
  {
    jobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    accountsCleanup: t.Optional(t.Intersect([AccountsCleanupSchema, t.Unknown()])),
    appPackagesCleanup: t.Optional(t.Intersect([AppPackagesCleanupSchema, t.Unknown()])),
    videoCapture: t.Optional(t.Intersect([VideoCaptureSchema, t.Unknown()])),
    skipAppResign: t.Optional(t.Intersect([SkipAppResignSchema, t.Unknown()])),
  },
  {
    description:
      'Represents configuration information about a test run, such as the execution timeout (in minutes).',
  },
)

export const ScheduleRunRequestSchema = t.Object(
  {
    projectArn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    appArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    devicePoolArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    deviceSelectionConfiguration: t.Optional(
      t.Intersect([DeviceSelectionConfigurationSchema, t.Unknown()]),
    ),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    test: t.Intersect([ScheduleRunTestSchema, t.Unknown()]),
    configuration: t.Optional(t.Intersect([ScheduleRunConfigurationSchema, t.Unknown()])),
    executionConfiguration: t.Optional(t.Intersect([ExecutionConfigurationSchema, t.Unknown()])),
  },
  {
    title: 'ScheduleRunRequest',
    description: 'Represents a request to the schedule run operation.',
  },
)

export const IdempotencyExceptionSchema = t.Unknown()

export const StopJobResultSchema = t.Object({
  job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const StopJobRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'StopJobRequest' },
)

export const StopRemoteAccessSessionResultSchema = t.Object(
  { remoteAccessSession: t.Optional(t.Intersect([RemoteAccessSessionSchema, t.Unknown()])) },
  {
    description:
      'Represents the response from the server that describes the remote access session when AWS Device Farm stops the session.',
  },
)

export const StopRemoteAccessSessionRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  {
    title: 'StopRemoteAccessSessionRequest',
    description: 'Represents the request to stop the remote access session.',
  },
)

export const StopRunResultSchema = t.Object(
  { run: t.Optional(t.Intersect([RunSchema, t.Unknown()])) },
  { example: { run: {} }, description: 'Represents the results of your stop run attempt.' },
)

export const StopRunRequestSchema = t.Object(
  { arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'StopRunRequest', description: 'Represents the request to stop a specific run.' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const TagPolicyExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { maxItems: 150 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateDeviceInstanceResultSchema = t.Object({
  deviceInstance: t.Optional(t.Intersect([DeviceInstanceSchema, t.Unknown()])),
})

export const UpdateDeviceInstanceRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    profileArn: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
    labels: t.Optional(t.Intersect([InstanceLabelsSchema, t.Unknown()])),
  },
  { title: 'UpdateDeviceInstanceRequest' },
)

export const UpdateDevicePoolResultSchema = t.Object(
  { devicePool: t.Optional(t.Intersect([DevicePoolSchema, t.Unknown()])) },
  {
    example: { devicePool: {} },
    description: 'Represents the result of an update device pool request.',
  },
)

export const UpdateDevicePoolRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    rules: t.Optional(t.Intersect([RulesSchema, t.Unknown()])),
    maxDevices: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    clearMaxDevices: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'UpdateDevicePoolRequest',
    description: 'Represents a request to the update device pool operation.',
  },
)

export const UpdateInstanceProfileResultSchema = t.Object({
  instanceProfile: t.Optional(t.Intersect([InstanceProfileSchema, t.Unknown()])),
})

export const UpdateInstanceProfileRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    packageCleanup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    excludeAppPackagesFromCleanup: t.Optional(t.Intersect([PackageIdsSchema, t.Unknown()])),
    rebootAfterUse: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateInstanceProfileRequest' },
)

export const UpdateNetworkProfileResultSchema = t.Object({
  networkProfile: t.Optional(t.Intersect([NetworkProfileSchema, t.Unknown()])),
})

export const UpdateNetworkProfileRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([NetworkProfileTypeSchema, t.Unknown()])),
    uplinkBandwidthBits: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkBandwidthBits: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkDelayMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkDelayMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkJitterMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    downlinkJitterMs: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    uplinkLossPercent: t.Optional(t.Intersect([PercentIntegerSchema, t.Unknown()])),
    downlinkLossPercent: t.Optional(t.Intersect([PercentIntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateNetworkProfileRequest' },
)

export const UpdateProjectResultSchema = t.Object(
  { project: t.Optional(t.Intersect([ProjectSchema, t.Unknown()])) },
  {
    example: {
      project: {
        name: 'NewName',
        arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:8f75187d-101e-4625-accc-12345EXAMPLE',
        created: '1448400709.927',
      },
    },
    description: 'Represents the result of an update project request.',
  },
)

export const UpdateProjectRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    defaultJobTimeoutMinutes: t.Optional(t.Intersect([JobTimeoutMinutesSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
  },
  {
    title: 'UpdateProjectRequest',
    description: 'Represents a request to the update project operation.',
  },
)

export const UpdateTestGridProjectResultSchema = t.Object({
  testGridProject: t.Optional(t.Intersect([TestGridProjectSchema, t.Unknown()])),
})

export const UpdateTestGridProjectRequestSchema = t.Object(
  {
    projectArn: t.Intersect([DeviceFarmArnSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ResourceDescriptionSchema, t.Unknown()])),
    vpcConfig: t.Optional(t.Intersect([TestGridVpcConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateTestGridProjectRequest' },
)

export const UpdateUploadResultSchema = t.Object({
  upload: t.Optional(t.Intersect([UploadSchema, t.Unknown()])),
})

export const UpdateUploadRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    contentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    editContent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateUploadRequest' },
)

export const UpdateVPCEConfigurationResultSchema = t.Object({
  vpceConfiguration: t.Optional(t.Intersect([VPCEConfigurationSchema, t.Unknown()])),
})

export const UpdateVPCEConfigurationRequestSchema = t.Object(
  {
    arn: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    vpceConfigurationName: t.Optional(t.Intersect([VPCEConfigurationNameSchema, t.Unknown()])),
    vpceServiceName: t.Optional(t.Intersect([VPCEServiceNameSchema, t.Unknown()])),
    serviceDnsName: t.Optional(t.Intersect([ServiceDnsNameSchema, t.Unknown()])),
    vpceConfigurationDescription: t.Optional(
      t.Intersect([VPCEConfigurationDescriptionSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateVPCEConfigurationRequest' },
)
