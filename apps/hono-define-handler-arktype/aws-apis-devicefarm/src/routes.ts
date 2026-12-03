import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmazonResourceNameSchema = type('string')
  .and(/^arn:.+/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Name = typeof NameSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type Message = typeof MessageSchema.infer

export const DevicePoolTypeSchema = type("'CURATED' | 'PRIVATE'")

export type DevicePoolType = typeof DevicePoolTypeSchema.infer

export const DeviceAttributeSchema = type(
  "'ARN' | 'PLATFORM' | 'FORM_FACTOR' | 'MANUFACTURER' | 'REMOTE_ACCESS_ENABLED' | 'REMOTE_DEBUG_ENABLED' | 'APPIUM_VERSION' | 'INSTANCE_ARN' | 'INSTANCE_LABELS' | 'FLEET_TYPE' | 'OS_VERSION' | 'MODEL' | 'AVAILABILITY'",
)

export type DeviceAttribute = typeof DeviceAttributeSchema.infer

export const RuleOperatorSchema = type(
  "'EQUALS' | 'LESS_THAN' | 'LESS_THAN_OR_EQUALS' | 'GREATER_THAN' | 'GREATER_THAN_OR_EQUALS' | 'IN' | 'NOT_IN' | 'CONTAINS'",
)

export type RuleOperator = typeof RuleOperatorSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const RuleSchema = type({
  'attribute?': type(DeviceAttributeSchema).and(
    type('unknown').describe(
      '<p>The rule\'s stringified attribute. For example, specify the value as <code>"\\"abc\\""</code>.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>APPIUM_VERSION</dt> <dd> <p>The Appium version for the test.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model, such as Apple iPad Air 2 or Google Pixel.</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> </dl>',
    ),
  ),
  'operator?': type(RuleOperatorSchema).and(
    type('unknown').describe(
      "Specifies how Device Farm compares the rule's attribute to the value. For the operators that are supported by each attribute, see the attribute descriptions.",
    ),
  ),
  'value?': type(StringSchema).and(type('unknown').describe("The rule's value.")),
}).describe('Represents a condition for a device pool.')

export type Rule = typeof RuleSchema.infer

export const RulesSchema = type(RuleSchema).array()

export type Rules = typeof RulesSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DevicePoolSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The device pool's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The device pool's name.")),
  'description?': type(MessageSchema).and(
    type('unknown').describe("The device pool's description."),
  ),
  'type?': type(DevicePoolTypeSchema).and(
    type('unknown').describe(
      "<p>The device pool's type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
    ),
  ),
  'rules?': type(RulesSchema).and(
    type('unknown').describe("Information about the device pool's rules."),
  ),
  'maxDevices?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
    ),
  ),
}).describe('Represents a collection of device types.')

export type DevicePool = typeof DevicePoolSchema.infer

export const CreateDevicePoolResultSchema = type({
  'devicePool?': type(DevicePoolSchema).and(
    type('unknown').describe('The newly created device pool.'),
  ),
}).describe('Represents the result of a create device pool request.')

export type CreateDevicePoolResult = typeof CreateDevicePoolResultSchema.infer

export const CreateDevicePoolRequestSchema = type({
  projectArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the project for the device pool.'),
  ),
  name: type(NameSchema).and(type('unknown').describe("The device pool's name.")),
  'description?': type(MessageSchema).and(
    type('unknown').describe("The device pool's description."),
  ),
  rules: type(RulesSchema).and(type('unknown').describe("The device pool's rules.")),
  'maxDevices?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
    ),
  ),
}).describe('Represents a request to the create device pool operation.')

export type CreateDevicePoolRequest = typeof CreateDevicePoolRequestSchema.infer

export const ArgumentExceptionSchema = type('unknown')

export type ArgumentException = typeof ArgumentExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ServiceAccountExceptionSchema = type('unknown')

export type ServiceAccountException = typeof ServiceAccountExceptionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const PackageIdsSchema = type(StringSchema).array()

export type PackageIds = typeof PackageIdsSchema.infer

export const InstanceProfileSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance profile.'),
  ),
  'packageCleanup?': type(BooleanSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
    ),
  ),
  'excludeAppPackagesFromCleanup?': type(PackageIdsSchema).and(
    type('unknown').describe(
      '<p>An array of strings containing the list of app packages that should not be cleaned up from the device after a test run completes.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
    ),
  ),
  'rebootAfterUse?': type(BooleanSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the instance profile.')),
  'description?': type(MessageSchema).and(
    type('unknown').describe('The description of the instance profile.'),
  ),
}).describe('Represents the instance profile.')

export type InstanceProfile = typeof InstanceProfileSchema.infer

export const CreateInstanceProfileResultSchema = type({
  'instanceProfile?': type(InstanceProfileSchema).and(
    type('unknown').describe('An object that contains information about your instance profile.'),
  ),
})

export type CreateInstanceProfileResult = typeof CreateInstanceProfileResultSchema.infer

export const CreateInstanceProfileRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of your instance profile.')),
  'description?': type(MessageSchema).and(
    type('unknown').describe('The description of your instance profile.'),
  ),
  'packageCleanup?': type(BooleanSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
    ),
  ),
  'excludeAppPackagesFromCleanup?': type(PackageIdsSchema).and(
    type('unknown').describe(
      '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
    ),
  ),
  'rebootAfterUse?': type(BooleanSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
    ),
  ),
})

export type CreateInstanceProfileRequest = typeof CreateInstanceProfileRequestSchema.infer

export const NetworkProfileTypeSchema = type("'CURATED' | 'PRIVATE'")

export type NetworkProfileType = typeof NetworkProfileTypeSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const PercentIntegerSchema = type('number.integer >= 0 & number.integer <= 100')

export type PercentInteger = typeof PercentIntegerSchema.infer

export const NetworkProfileSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the network profile.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the network profile.')),
  'description?': type(MessageSchema).and(
    type('unknown').describe('The description of the network profile.'),
  ),
  'type?': type(NetworkProfileTypeSchema).and(
    type('unknown').describe('The type of network profile. Valid values are listed here.'),
  ),
  'uplinkBandwidthBits?': type(LongSchema).and(
    type('unknown').describe(
      'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
    ),
  ),
  'downlinkBandwidthBits?': type(LongSchema).and(
    type('unknown').describe(
      'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
    ),
  ),
  'uplinkDelayMs?': type(LongSchema).and(
    type('unknown').describe(
      'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'downlinkDelayMs?': type(LongSchema).and(
    type('unknown').describe(
      'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'uplinkJitterMs?': type(LongSchema).and(
    type('unknown').describe(
      'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'downlinkJitterMs?': type(LongSchema).and(
    type('unknown').describe(
      'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'uplinkLossPercent?': type(PercentIntegerSchema).and(
    type('unknown').describe(
      'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
    ),
  ),
  'downlinkLossPercent?': type(PercentIntegerSchema).and(
    type('unknown').describe(
      'Proportion of received packets that fail to arrive from 0 to 100 percent.',
    ),
  ),
}).describe('An array of settings that describes characteristics of a network profile.')

export type NetworkProfile = typeof NetworkProfileSchema.infer

export const CreateNetworkProfileResultSchema = type({
  'networkProfile?': type(NetworkProfileSchema).and(
    type('unknown').describe(
      'The network profile that is returned by the create network profile request.',
    ),
  ),
})

export type CreateNetworkProfileResult = typeof CreateNetworkProfileResultSchema.infer

export const CreateNetworkProfileRequestSchema = type({
  projectArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project for which you want to create a network profile.',
    ),
  ),
  name: type(NameSchema).and(type('unknown').describe('The name for the new network profile.')),
  'description?': type(MessageSchema).and(
    type('unknown').describe('The description of the network profile.'),
  ),
  'type?': type(NetworkProfileTypeSchema).and(
    type('unknown').describe(
      'The type of network profile to create. Valid values are listed here.',
    ),
  ),
  'uplinkBandwidthBits?': type(LongSchema).and(
    type('unknown').describe(
      'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
    ),
  ),
  'downlinkBandwidthBits?': type(LongSchema).and(
    type('unknown').describe(
      'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
    ),
  ),
  'uplinkDelayMs?': type(LongSchema).and(
    type('unknown').describe(
      'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'downlinkDelayMs?': type(LongSchema).and(
    type('unknown').describe(
      'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'uplinkJitterMs?': type(LongSchema).and(
    type('unknown').describe(
      'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'downlinkJitterMs?': type(LongSchema).and(
    type('unknown').describe(
      'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'uplinkLossPercent?': type(PercentIntegerSchema).and(
    type('unknown').describe(
      'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
    ),
  ),
  'downlinkLossPercent?': type(PercentIntegerSchema).and(
    type('unknown').describe(
      'Proportion of received packets that fail to arrive from 0 to 100 percent.',
    ),
  ),
})

export type CreateNetworkProfileRequest = typeof CreateNetworkProfileRequestSchema.infer

export const JobTimeoutMinutesSchema = type('number.integer')

export type JobTimeoutMinutes = typeof JobTimeoutMinutesSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/^sg-[0-9a-fA-F]{8,}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const VpcSecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type VpcSecurityGroupIds = typeof VpcSecurityGroupIdsSchema.infer

export const SubnetIdSchema = type('string')
  .and(/^subnet-[0-9a-fA-F]{8,}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const VpcSubnetIdsSchema = type(type(SubnetIdSchema).array()).and(
  type('1 <= unknown[] <= 8'),
)

export type VpcSubnetIds = typeof VpcSubnetIdsSchema.infer

export const NonEmptyStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const VpcConfigSchema = type({
  securityGroupIds: type(VpcSecurityGroupIdsSchema).and(
    type('unknown').describe('An array of one or more security groups IDs in your Amazon VPC.'),
  ),
  subnetIds: type(VpcSubnetIdsSchema).and(
    type('unknown').describe('An array of one or more subnet IDs in your Amazon VPC.'),
  ),
  vpcId: type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the Amazon VPC.')),
}).describe(
  "Contains the VPC configuration data necessary to interface with AWS Device Farm's services.",
)

export type VpcConfig = typeof VpcConfigSchema.infer

export const ProjectSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The project's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The project's name.")),
  'defaultJobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe(
      'The default number of minutes (at the project level) a test run executes before it times out. The default value is 150 minutes.',
    ),
  ),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the project was created.')),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
}).describe('Represents an operating-system neutral workspace for running and managing tests.')

export type Project = typeof ProjectSchema.infer

export const CreateProjectResultSchema = type({
  'project?': type(ProjectSchema).and(type('unknown').describe('The newly created project.')),
}).describe('Represents the result of a create project request.')

export type CreateProjectResult = typeof CreateProjectResultSchema.infer

export const CreateProjectRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe("The project's name.")),
  'defaultJobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe(
      'Sets the execution timeout value (in minutes) for a project. All test runs in this project use the specified execution timeout value unless overridden when scheduling a run.',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
}).describe('Represents a request to the create project operation.')

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const TagOperationExceptionSchema = type('unknown')

export type TagOperationException = typeof TagOperationExceptionSchema.infer

export const ExecutionStatusSchema = type(
  "'PENDING' | 'PENDING_CONCURRENCY' | 'PENDING_DEVICE' | 'PROCESSING' | 'SCHEDULING' | 'PREPARING' | 'RUNNING' | 'COMPLETED' | 'STOPPING'",
)

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const ExecutionResultSchema = type(
  "'PENDING' | 'PASSED' | 'WARNED' | 'FAILED' | 'SKIPPED' | 'ERRORED' | 'STOPPED'",
)

export type ExecutionResult = typeof ExecutionResultSchema.infer

export const DeviceFormFactorSchema = type("'PHONE' | 'TABLET'")

export type DeviceFormFactor = typeof DeviceFormFactorSchema.infer

export const DevicePlatformSchema = type("'ANDROID' | 'IOS'")

export type DevicePlatform = typeof DevicePlatformSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const CPUSchema = type({
  'frequency?': type(StringSchema).and(type('unknown').describe("The CPU's frequency.")),
  'architecture?': type(StringSchema).and(
    type('unknown').describe("The CPU's architecture (for example, x86 or ARM)."),
  ),
  'clock?': type(DoubleSchema).and(
    type('unknown').describe(
      "The clock speed of the device's CPU, expressed in hertz (Hz). For example, a 1.2 GHz CPU is expressed as 1200000000.",
    ),
  ),
}).describe(
  'Represents the amount of CPU that an app is using on a physical device. Does not represent system-wide CPU usage.',
)

export type CPU = typeof CPUSchema.infer

export const ResolutionSchema = type({
  'width?': type(IntegerSchema).and(
    type('unknown').describe("The screen resolution's width, expressed in pixels."),
  ),
  'height?': type(IntegerSchema).and(
    type('unknown').describe("The screen resolution's height, expressed in pixels."),
  ),
}).describe(
  'Represents the screen resolution of a device in height and width, expressed in pixels.',
)

export type Resolution = typeof ResolutionSchema.infer

export const InstanceLabelsSchema = type(StringSchema).array()

export type InstanceLabels = typeof InstanceLabelsSchema.infer

export const InstanceStatusSchema = type("'IN_USE' | 'PREPARING' | 'AVAILABLE' | 'NOT_AVAILABLE'")

export type InstanceStatus = typeof InstanceStatusSchema.infer

export const DeviceInstanceSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the device instance.'),
  ),
  'deviceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the device.'),
  ),
  'labels?': type(InstanceLabelsSchema).and(
    type('unknown').describe('An array of strings that describe the device instance.'),
  ),
  'status?': type(InstanceStatusSchema).and(
    type('unknown').describe('The status of the device instance. Valid values are listed here.'),
  ),
  'udid?': type(StringSchema).and(
    type('unknown').describe('Unique device identifier for the device instance.'),
  ),
  'instanceProfile?': type(InstanceProfileSchema).and(
    type('unknown').describe('A object that contains information about the instance profile.'),
  ),
}).describe('Represents the device instance.')

export type DeviceInstance = typeof DeviceInstanceSchema.infer

export const DeviceInstancesSchema = type(DeviceInstanceSchema).array()

export type DeviceInstances = typeof DeviceInstancesSchema.infer

export const DeviceAvailabilitySchema = type(
  "'TEMPORARY_NOT_AVAILABLE' | 'BUSY' | 'AVAILABLE' | 'HIGHLY_AVAILABLE'",
)

export type DeviceAvailability = typeof DeviceAvailabilitySchema.infer

export const DeviceSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The device's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The device's display name.")),
  'manufacturer?': type(StringSchema).and(
    type('unknown').describe("The device's manufacturer name."),
  ),
  'model?': type(StringSchema).and(type('unknown').describe("The device's model name.")),
  'modelId?': type(StringSchema).and(type('unknown').describe("The device's model ID.")),
  'formFactor?': type(DeviceFormFactorSchema).and(
    type('unknown').describe(
      "<p>The device's form factor.</p> <p>Allowed values include:</p> <ul> <li> <p>PHONE</p> </li> <li> <p>TABLET</p> </li> </ul>",
    ),
  ),
  'platform?': type(DevicePlatformSchema).and(
    type('unknown').describe(
      "<p>The device's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
    ),
  ),
  'os?': type(StringSchema).and(type('unknown').describe("The device's operating system type.")),
  'cpu?': type(CPUSchema).and(type('unknown').describe("Information about the device's CPU.")),
  'resolution?': type(ResolutionSchema).and(
    type('unknown').describe('The resolution of the device.'),
  ),
  'heapSize?': type(LongSchema).and(
    type('unknown').describe("The device's heap size, expressed in bytes."),
  ),
  'memory?': type(LongSchema).and(
    type('unknown').describe("The device's total memory size, expressed in bytes."),
  ),
  'image?': type(StringSchema).and(type('unknown').describe("The device's image name.")),
  'carrier?': type(StringSchema).and(type('unknown').describe("The device's carrier.")),
  'radio?': type(StringSchema).and(type('unknown').describe("The device's radio.")),
  'remoteAccessEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether remote access has been enabled for the specified device.',
    ),
  ),
  'remoteDebugEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>This flag is set to <code>true</code> if remote debugging is enabled for the device.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'fleetType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of fleet to which this device belongs. Possible values are PRIVATE and PUBLIC.',
    ),
  ),
  'fleetName?': type(StringSchema).and(
    type('unknown').describe('The name of the fleet to which this device belongs.'),
  ),
  'instances?': type(DeviceInstancesSchema).and(
    type('unknown').describe('The instances that belong to this device.'),
  ),
  'availability?': type(DeviceAvailabilitySchema).and(
    type('unknown').describe(
      'Indicates how likely a device is available for a test run. Currently available in the <a>ListDevices</a> and GetDevice API methods.',
    ),
  ),
}).describe('Represents a device type that an app is tested against.')

export type Device = typeof DeviceSchema.infer

export const HostAddressSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type HostAddress = typeof HostAddressSchema.infer

export const ClientIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientId = typeof ClientIdSchema.infer

export const BillingMethodSchema = type("'METERED' | 'UNMETERED'")

export type BillingMethod = typeof BillingMethodSchema.infer

export const DeviceMinutesSchema = type({
  'total?': type(DoubleSchema).and(
    type('unknown').describe(
      'When specified, represents the total minutes used by the resource to run tests.',
    ),
  ),
  'metered?': type(DoubleSchema).and(
    type('unknown').describe(
      'When specified, represents only the sum of metered minutes used by the resource to run tests.',
    ),
  ),
  'unmetered?': type(DoubleSchema).and(
    type('unknown').describe(
      'When specified, represents only the sum of unmetered minutes used by the resource to run tests.',
    ),
  ),
}).describe(
  'Represents the total (metered or unmetered) minutes used by the resource to run tests. Contains the sum of minutes consumed by all children.',
)

export type DeviceMinutes = typeof DeviceMinutesSchema.infer

export const InteractionModeSchema = type("'INTERACTIVE' | 'NO_VIDEO' | 'VIDEO_ONLY'")

export type InteractionMode = typeof InteractionModeSchema.infer

export const SkipAppResignSchema = type('boolean')

export type SkipAppResign = typeof SkipAppResignSchema.infer

export const RemoteAccessSessionSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the remote access session.'),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name of the remote access session.')),
  'created?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the remote access session was created.'),
  ),
  'status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PENDING_CONCURRENCY.</p> </li> <li> <p>PENDING_DEVICE.</p> </li> <li> <p>PROCESSING.</p> </li> <li> <p>SCHEDULING.</p> </li> <li> <p>PREPARING.</p> </li> <li> <p>RUNNING.</p> </li> <li> <p>COMPLETED.</p> </li> <li> <p>STOPPING.</p> </li> </ul>',
    ),
  ),
  'result?': type(ExecutionResultSchema).and(
    type('unknown').describe(
      '<p>The result of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PASSED.</p> </li> <li> <p>WARNED.</p> </li> <li> <p>FAILED.</p> </li> <li> <p>SKIPPED.</p> </li> <li> <p>ERRORED.</p> </li> <li> <p>STOPPED.</p> </li> </ul>',
    ),
  ),
  'message?': type(MessageSchema).and(
    type('unknown').describe('A message about the remote access session.'),
  ),
  'started?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the remote access session was started.'),
  ),
  'stopped?': type(DateTimeSchema).and(
    type('unknown').describe('The date and time the remote access session was stopped.'),
  ),
  'device?': type(DeviceSchema).and(
    type('unknown').describe('The device (phone or tablet) used in the remote access session.'),
  ),
  'instanceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the instance.'),
  ),
  'remoteDebugEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>This flag is set to <code>true</code> if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'remoteRecordEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'This flag is set to <code>true</code> if remote recording is enabled for the remote access session.',
    ),
  ),
  'remoteRecordAppArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN for the app to be recorded in the remote access session.'),
  ),
  'hostAddress?': type(HostAddressSchema).and(
    type('unknown').describe(
      '<p>IP address of the EC2 host where you need to connect to remotely debug devices. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'clientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      '<p>Unique identifier of your client for the remote access session. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'billingMethod?': type(BillingMethodSchema).and(
    type('unknown').describe(
      'The billing method of the remote access session. Possible values include <code>METERED</code> or <code>UNMETERED</code>. For more information about metered devices, see <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome-terminology">AWS Device Farm terminology</a>.',
    ),
  ),
  'deviceMinutes?': type(DeviceMinutesSchema).and(
    type('unknown').describe(
      'The number of minutes a device is used in a remote access session (including setup and teardown minutes).',
    ),
  ),
  'endpoint?': type(StringSchema).and(
    type('unknown').describe('The endpoint for the remote access sesssion.'),
  ),
  'deviceUdid?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Unique device identifier for the remote device. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'interactionMode?': type(InteractionModeSchema).and(
    type('unknown').describe(
      '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
    ),
  ),
  'skipAppResign?': type(SkipAppResignSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
}).describe('Represents information about the remote access session.')

export type RemoteAccessSession = typeof RemoteAccessSessionSchema.infer

export const CreateRemoteAccessSessionResultSchema = type({
  'remoteAccessSession?': type(RemoteAccessSessionSchema).and(
    type('unknown').describe(
      'A container that describes the remote access session when the request to create a remote access session is sent.',
    ),
  ),
}).describe('Represents the server response from a request to create a remote access session.')

export type CreateRemoteAccessSessionResult = typeof CreateRemoteAccessSessionResultSchema.infer

export const SshPublicKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type SshPublicKey = typeof SshPublicKeySchema.infer

export const AmazonResourceNamesSchema = type(AmazonResourceNameSchema).array()

export type AmazonResourceNames = typeof AmazonResourceNamesSchema.infer

export const CreateRemoteAccessSessionConfigurationSchema = type({
  'billingMethod?': type(BillingMethodSchema).and(
    type('unknown').describe('The billing method for the remote access session.'),
  ),
  'vpceConfigurationArns?': type(AmazonResourceNamesSchema).and(
    type('unknown').describe('An array of ARNs included in the VPC endpoint configuration.'),
  ),
}).describe('Configuration settings for a remote access session, including billing method.')

export type CreateRemoteAccessSessionConfiguration =
  typeof CreateRemoteAccessSessionConfigurationSchema.infer

export const CreateRemoteAccessSessionRequestSchema = type({
  projectArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project for which you want to create a remote access session.',
    ),
  ),
  deviceArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the device for which you want to create a remote access session.',
    ),
  ),
  'instanceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the device instance for which you want to create a remote access session.',
    ),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      '<p>Ignored. The public key of the <code>ssh</code> key pair you want to use for connecting to remote devices in your remote debugging session. This key is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'remoteDebugEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Set to <code>true</code> if you want to access devices remotely for debugging in your remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'remoteRecordEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to enable remote recording for the remote access session.',
    ),
  ),
  'remoteRecordAppArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the app to be recorded in the remote access session.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the remote access session to create.'),
  ),
  'clientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      '<p>Unique identifier for the client. If you want access to multiple devices on the same client, you should pass the same <code>clientId</code> value in each call to <code>CreateRemoteAccessSession</code>. This identifier is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
    ),
  ),
  'configuration?': type(CreateRemoteAccessSessionConfigurationSchema).and(
    type('unknown').describe(
      'The configuration information for the remote access session request.',
    ),
  ),
  'interactionMode?': type(InteractionModeSchema).and(
    type('unknown').describe(
      '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
    ),
  ),
  'skipAppResign?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information on how Device Farm modifies your uploads during tests, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> </p>',
    ),
  ),
}).describe('Creates and submits a request to start a remote access session.')

export type CreateRemoteAccessSessionRequest = typeof CreateRemoteAccessSessionRequestSchema.infer

export const DeviceFarmArnSchema = type('string')
  .and(/^arn:aws:devicefarm:.+/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type DeviceFarmArn = typeof DeviceFarmArnSchema.infer

export const SecurityGroupIdsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const SubnetIdsSchema = type(type(NonEmptyStringSchema).array()).and(
  type('1 <= unknown[] <= 8'),
)

export type SubnetIds = typeof SubnetIdsSchema.infer

export const TestGridVpcConfigSchema = type({
  securityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe('A list of VPC security group IDs in your Amazon VPC.'),
  ),
  subnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe('A list of VPC subnet IDs in your Amazon VPC.'),
  ),
  vpcId: type(NonEmptyStringSchema).and(type('unknown').describe('The ID of the Amazon VPC.')),
}).describe('The VPC security groups and subnets that are attached to a project.')

export type TestGridVpcConfig = typeof TestGridVpcConfigSchema.infer

export const TestGridProjectSchema = type({
  'arn?': type(DeviceFarmArnSchema).and(type('unknown').describe('The ARN for the project.')),
  'name?': type(StringSchema).and(
    type('unknown').describe('A human-readable name for the project.'),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe('A human-readable description for the project.'),
  ),
  'vpcConfig?': type(TestGridVpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the project was created.')),
}).describe('A Selenium testing project. Projects are used to collect and collate sessions.')

export type TestGridProject = typeof TestGridProjectSchema.infer

export const CreateTestGridProjectResultSchema = type({
  'testGridProject?': type(TestGridProjectSchema).and(
    type('unknown').describe('ARN of the Selenium testing project that was created.'),
  ),
})

export type CreateTestGridProjectResult = typeof CreateTestGridProjectResultSchema.infer

export const ResourceNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const ResourceDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceDescription = typeof ResourceDescriptionSchema.infer

export const CreateTestGridProjectRequestSchema = type({
  name: type(ResourceNameSchema).and(
    type('unknown').describe('Human-readable name of the Selenium testing project.'),
  ),
  'description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Human-readable description of the project.'),
  ),
  'vpcConfig?': type(TestGridVpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
})

export type CreateTestGridProjectRequest = typeof CreateTestGridProjectRequestSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveString = typeof SensitiveStringSchema.infer

export const CreateTestGridUrlResultSchema = type({
  'url?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'A signed URL, expiring in <a>CreateTestGridUrlRequest$expiresInSeconds</a> seconds, to be passed to a <code>RemoteWebDriver</code>. ',
    ),
  ),
  'expires?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The number of seconds the URL from <a>CreateTestGridUrlResult$url</a> stays active.',
    ),
  ),
})

export type CreateTestGridUrlResult = typeof CreateTestGridUrlResultSchema.infer

export const TestGridUrlExpiresInSecondsInputSchema = type(
  'number.integer >= 60 & number.integer <= 86400',
)

export type TestGridUrlExpiresInSecondsInput = typeof TestGridUrlExpiresInSecondsInputSchema.infer

export const CreateTestGridUrlRequestSchema = type({
  projectArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'ARN (from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>) to associate with the short-term URL. ',
    ),
  ),
  expiresInSeconds: type(TestGridUrlExpiresInSecondsInputSchema).and(
    type('unknown').describe('Lifetime, in seconds, of the URL.'),
  ),
})

export type CreateTestGridUrlRequest = typeof CreateTestGridUrlRequestSchema.infer

export const UploadTypeSchema = type.enumerated(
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
)

export type UploadType = typeof UploadTypeSchema.infer

export const UploadStatusSchema = type("'INITIALIZED' | 'PROCESSING' | 'SUCCEEDED' | 'FAILED'")

export type UploadStatus = typeof UploadStatusSchema.infer

export const SensitiveURLSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SensitiveURL = typeof SensitiveURLSchema.infer

export const MetadataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Metadata = typeof MetadataSchema.infer

export const ContentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ContentType = typeof ContentTypeSchema.infer

export const UploadCategorySchema = type("'CURATED' | 'PRIVATE'")

export type UploadCategory = typeof UploadCategorySchema.infer

export const UploadSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The upload's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The upload's file name.")),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the upload was created.')),
  'type?': type(UploadTypeSchema).and(
    type('unknown').describe(
      "<p>The upload's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>",
    ),
  ),
  'status?': type(UploadStatusSchema).and(
    type('unknown').describe(
      "<p>The upload's status.</p> <p>Must be one of the following values:</p> <ul> <li> <p>FAILED</p> </li> <li> <p>INITIALIZED</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SUCCEEDED</p> </li> </ul>",
    ),
  ),
  'url?': type(SensitiveURLSchema).and(
    type('unknown').describe(
      'The presigned Amazon S3 URL that was used to store a file using a PUT request.',
    ),
  ),
  'metadata?': type(MetadataSchema).and(
    type('unknown').describe(
      "The upload's metadata. For example, for Android, this contains information that is parsed from the manifest and is displayed in the AWS Device Farm console after the associated app is uploaded.",
    ),
  ),
  'contentType?': type(ContentTypeSchema).and(
    type('unknown').describe(
      "The upload's content type (for example, <code>application/octet-stream</code>).",
    ),
  ),
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the upload's result."),
  ),
  'category?': type(UploadCategorySchema).and(
    type('unknown').describe(
      "<p>The upload's category. Allowed values include:</p> <ul> <li> <p>CURATED: An upload managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: An upload managed by the AWS Device Farm customer.</p> </li> </ul>",
    ),
  ),
}).describe('An app or a set of one or more tests to upload or that have been uploaded.')

export type Upload = typeof UploadSchema.infer

export const CreateUploadResultSchema = type({
  'upload?': type(UploadSchema).and(type('unknown').describe('The newly created upload.')),
}).describe('Represents the result of a create upload request.')

export type CreateUploadResult = typeof CreateUploadResultSchema.infer

export const CreateUploadRequestSchema = type({
  projectArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the project for the upload.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      "The upload's file name. The name should not contain any forward slashes (<code>/</code>). If you are uploading an iOS app, the file name must end with the <code>.ipa</code> extension. If you are uploading an Android app, the file name must end with the <code>.apk</code> extension. For all others, the file name must end with the <code>.zip</code> file extension.",
    ),
  ),
  type: type(UploadTypeSchema).and(
    type('unknown').describe(
      "<p>The upload's upload type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul> <p> If you call <code>CreateUpload</code> with <code>WEB_APP</code> specified, AWS Device Farm throws an <code>ArgumentException</code> error.</p>",
    ),
  ),
  'contentType?': type(ContentTypeSchema).and(
    type('unknown').describe(
      "The upload's content type (for example, <code>application/octet-stream</code>).",
    ),
  ),
}).describe('Represents a request to the create upload operation.')

export type CreateUploadRequest = typeof CreateUploadRequestSchema.infer

export const VPCEConfigurationNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type VPCEConfigurationName = typeof VPCEConfigurationNameSchema.infer

export const VPCEServiceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type VPCEServiceName = typeof VPCEServiceNameSchema.infer

export const ServiceDnsNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ServiceDnsName = typeof ServiceDnsNameSchema.infer

export const VPCEConfigurationDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type VPCEConfigurationDescription = typeof VPCEConfigurationDescriptionSchema.infer

export const VPCEConfigurationSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the VPC endpoint configuration.'),
  ),
  'vpceConfigurationName?': type(VPCEConfigurationNameSchema).and(
    type('unknown').describe(
      'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
    ),
  ),
  'vpceServiceName?': type(VPCEServiceNameSchema).and(
    type('unknown').describe(
      'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
    ),
  ),
  'serviceDnsName?': type(ServiceDnsNameSchema).and(
    type('unknown').describe(
      'The DNS name that maps to the private IP address of the service you want to access.',
    ),
  ),
  'vpceConfigurationDescription?': type(VPCEConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'An optional description that provides details about your VPC endpoint configuration.',
    ),
  ),
}).describe('Represents an Amazon Virtual Private Cloud (VPC) endpoint configuration.')

export type VPCEConfiguration = typeof VPCEConfigurationSchema.infer

export const CreateVPCEConfigurationResultSchema = type({
  'vpceConfiguration?': type(VPCEConfigurationSchema).and(
    type('unknown').describe(
      'An object that contains information about your VPC endpoint configuration.',
    ),
  ),
})

export type CreateVPCEConfigurationResult = typeof CreateVPCEConfigurationResultSchema.infer

export const CreateVPCEConfigurationRequestSchema = type({
  vpceConfigurationName: type(VPCEConfigurationNameSchema).and(
    type('unknown').describe(
      'The friendly name you give to your VPC endpoint configuration, to manage your configurations more easily.',
    ),
  ),
  vpceServiceName: type(VPCEServiceNameSchema).and(
    type('unknown').describe(
      'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
    ),
  ),
  serviceDnsName: type(ServiceDnsNameSchema).and(
    type('unknown').describe(
      'The DNS name of the service running in your VPC that you want Device Farm to test.',
    ),
  ),
  'vpceConfigurationDescription?': type(VPCEConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'An optional description that provides details about your VPC endpoint configuration.',
    ),
  ),
})

export type CreateVPCEConfigurationRequest = typeof CreateVPCEConfigurationRequestSchema.infer

export const DeleteDevicePoolResultSchema = type({}).describe(
  'Represents the result of a delete device pool request.',
)

export type DeleteDevicePoolResult = typeof DeleteDevicePoolResultSchema.infer

export const DeleteDevicePoolRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Represents the Amazon Resource Name (ARN) of the Device Farm device pool to delete.',
    ),
  ),
}).describe('Represents a request to the delete device pool operation.')

export type DeleteDevicePoolRequest = typeof DeleteDevicePoolRequestSchema.infer

export const DeleteInstanceProfileResultSchema = type({})

export type DeleteInstanceProfileResult = typeof DeleteInstanceProfileResultSchema.infer

export const DeleteInstanceProfileRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the instance profile you are requesting to delete.',
    ),
  ),
})

export type DeleteInstanceProfileRequest = typeof DeleteInstanceProfileRequestSchema.infer

export const DeleteNetworkProfileResultSchema = type({})

export type DeleteNetworkProfileResult = typeof DeleteNetworkProfileResultSchema.infer

export const DeleteNetworkProfileRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the network profile to delete.'),
  ),
})

export type DeleteNetworkProfileRequest = typeof DeleteNetworkProfileRequestSchema.infer

export const DeleteProjectResultSchema = type({}).describe(
  'Represents the result of a delete project request.',
)

export type DeleteProjectResult = typeof DeleteProjectResultSchema.infer

export const DeleteProjectRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Represents the Amazon Resource Name (ARN) of the Device Farm project to delete.',
    ),
  ),
}).describe('Represents a request to the delete project operation.')

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DeleteRemoteAccessSessionResultSchema = type({}).describe(
  'The response from the server when a request is made to delete the remote access session.',
)

export type DeleteRemoteAccessSessionResult = typeof DeleteRemoteAccessSessionResultSchema.infer

export const DeleteRemoteAccessSessionRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the session for which you want to delete remote access.',
    ),
  ),
}).describe('Represents the request to delete the specified remote access session.')

export type DeleteRemoteAccessSessionRequest = typeof DeleteRemoteAccessSessionRequestSchema.infer

export const DeleteRunResultSchema = type({}).describe(
  'Represents the result of a delete run request.',
)

export type DeleteRunResult = typeof DeleteRunResultSchema.infer

export const DeleteRunRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the run to delete.'),
  ),
}).describe('Represents a request to the delete run operation.')

export type DeleteRunRequest = typeof DeleteRunRequestSchema.infer

export const DeleteTestGridProjectResultSchema = type({})

export type DeleteTestGridProjectResult = typeof DeleteTestGridProjectResultSchema.infer

export const DeleteTestGridProjectRequestSchema = type({
  projectArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'The ARN of the project to delete, from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
    ),
  ),
})

export type DeleteTestGridProjectRequest = typeof DeleteTestGridProjectRequestSchema.infer

export const CannotDeleteExceptionSchema = type('unknown')

export type CannotDeleteException = typeof CannotDeleteExceptionSchema.infer

export const DeleteUploadResultSchema = type({}).describe(
  'Represents the result of a delete upload request.',
)

export type DeleteUploadResult = typeof DeleteUploadResultSchema.infer

export const DeleteUploadRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Represents the Amazon Resource Name (ARN) of the Device Farm upload to delete.',
    ),
  ),
}).describe('Represents a request to the delete upload operation.')

export type DeleteUploadRequest = typeof DeleteUploadRequestSchema.infer

export const DeleteVPCEConfigurationResultSchema = type({})

export type DeleteVPCEConfigurationResult = typeof DeleteVPCEConfigurationResultSchema.infer

export const DeleteVPCEConfigurationRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to delete.',
    ),
  ),
})

export type DeleteVPCEConfigurationRequest = typeof DeleteVPCEConfigurationRequestSchema.infer

export const InvalidOperationExceptionSchema = type('unknown')

export type InvalidOperationException = typeof InvalidOperationExceptionSchema.infer

export const AWSAccountNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type AWSAccountNumber = typeof AWSAccountNumberSchema.infer

export const PurchasedDevicesMapSchema = type({ '[string]': IntegerSchema })

export type PurchasedDevicesMap = typeof PurchasedDevicesMapSchema.infer

export const TrialMinutesSchema = type({
  'total?': type(DoubleSchema).and(
    type('unknown').describe(
      'The total number of free trial minutes that the account started with.',
    ),
  ),
  'remaining?': type(DoubleSchema).and(
    type('unknown').describe('The number of free trial minutes remaining in the account.'),
  ),
}).describe('Represents information about free trial device minutes for an AWS account.')

export type TrialMinutes = typeof TrialMinutesSchema.infer

export const MaxSlotMapSchema = type({ '[string]': IntegerSchema })

export type MaxSlotMap = typeof MaxSlotMapSchema.infer

export const AccountSettingsSchema = type({
  'awsAccountNumber?': type(AWSAccountNumberSchema).and(
    type('unknown').describe(
      'The AWS account number specified in the <code>AccountSettings</code> container.',
    ),
  ),
  'unmeteredDevices?': type(PurchasedDevicesMapSchema).and(
    type('unknown').describe(
      'Returns the unmetered devices you have purchased or want to purchase.',
    ),
  ),
  'unmeteredRemoteAccessDevices?': type(PurchasedDevicesMapSchema).and(
    type('unknown').describe(
      'Returns the unmetered remote access devices you have purchased or want to purchase.',
    ),
  ),
  'maxJobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe(
      'The maximum number of minutes a test run executes before it times out.',
    ),
  ),
  'trialMinutes?': type(TrialMinutesSchema).and(
    type('unknown').describe(
      "Information about an AWS account's usage of free trial device minutes.",
    ),
  ),
  'maxSlots?': type(MaxSlotMapSchema).and(
    type('unknown').describe(
      'The maximum number of device slots that the AWS account can purchase. Each maximum is expressed as an <code>offering-id:number</code> pair, where the <code>offering-id</code> represents one of the IDs returned by the <code>ListOfferings</code> command.',
    ),
  ),
  'defaultJobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe(
      'The default number of minutes (at the account level) a test run executes before it times out. The default value is 150 minutes.',
    ),
  ),
  'skipAppResign?': type(SkipAppResignSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
    ),
  ),
}).describe('A container for account-level settings in AWS Device Farm.')

export type AccountSettings = typeof AccountSettingsSchema.infer

export const GetAccountSettingsResultSchema = type({
  'accountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe('The account settings.'),
  ),
}).describe(
  'Represents the account settings return values from the <code>GetAccountSettings</code> request.',
)

export type GetAccountSettingsResult = typeof GetAccountSettingsResultSchema.infer

export const GetAccountSettingsRequestSchema = type({}).describe(
  'Represents the request sent to retrieve the account settings.',
)

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequestSchema.infer

export const GetDeviceResultSchema = type({
  'device?': type(DeviceSchema).and(
    type('unknown').describe('An object that contains information about the requested device.'),
  ),
}).describe('Represents the result of a get device request.')

export type GetDeviceResult = typeof GetDeviceResultSchema.infer

export const GetDeviceRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The device type's ARN.")),
}).describe('Represents a request to the get device request.')

export type GetDeviceRequest = typeof GetDeviceRequestSchema.infer

export const GetDeviceInstanceResultSchema = type({
  'deviceInstance?': type(DeviceInstanceSchema).and(
    type('unknown').describe('An object that contains information about your device instance.'),
  ),
})

export type GetDeviceInstanceResult = typeof GetDeviceInstanceResultSchema.infer

export const GetDeviceInstanceRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the instance you're requesting information about.",
    ),
  ),
})

export type GetDeviceInstanceRequest = typeof GetDeviceInstanceRequestSchema.infer

export const GetDevicePoolResultSchema = type({
  'devicePool?': type(DevicePoolSchema).and(
    type('unknown').describe(
      'An object that contains information about the requested device pool.',
    ),
  ),
}).describe('Represents the result of a get device pool request.')

export type GetDevicePoolResult = typeof GetDevicePoolResultSchema.infer

export const GetDevicePoolRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The device pool's ARN.")),
}).describe('Represents a request to the get device pool operation.')

export type GetDevicePoolRequest = typeof GetDevicePoolRequestSchema.infer

export const IncompatibilityMessageSchema = type({
  'message?': type(MessageSchema).and(
    type('unknown').describe('A message about the incompatibility.'),
  ),
  'type?': type(DeviceAttributeSchema).and(
    type('unknown').describe(
      '<p>The type of incompatibility.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN</p> </li> <li> <p>FORM_FACTOR (for example, phone or tablet)</p> </li> <li> <p>MANUFACTURER</p> </li> <li> <p>PLATFORM (for example, Android or iOS)</p> </li> <li> <p>REMOTE_ACCESS_ENABLED</p> </li> <li> <p>APPIUM_VERSION</p> </li> </ul>',
    ),
  ),
}).describe('Represents information about incompatibility.')

export type IncompatibilityMessage = typeof IncompatibilityMessageSchema.infer

export const IncompatibilityMessagesSchema = type(IncompatibilityMessageSchema).array()

export type IncompatibilityMessages = typeof IncompatibilityMessagesSchema.infer

export const DevicePoolCompatibilityResultSchema = type({
  'device?': type(DeviceSchema).and(
    type('unknown').describe('The device (phone or tablet) to return information about.'),
  ),
  'compatible?': type(BooleanSchema).and(
    type('unknown').describe('Whether the result was compatible with the device pool.'),
  ),
  'incompatibilityMessages?': type(IncompatibilityMessagesSchema).and(
    type('unknown').describe('Information about the compatibility.'),
  ),
}).describe('Represents a device pool compatibility result.')

export type DevicePoolCompatibilityResult = typeof DevicePoolCompatibilityResultSchema.infer

export const DevicePoolCompatibilityResultsSchema = type(
  DevicePoolCompatibilityResultSchema,
).array()

export type DevicePoolCompatibilityResults = typeof DevicePoolCompatibilityResultsSchema.infer

export const GetDevicePoolCompatibilityResultSchema = type({
  'compatibleDevices?': type(DevicePoolCompatibilityResultsSchema).and(
    type('unknown').describe('Information about compatible devices.'),
  ),
  'incompatibleDevices?': type(DevicePoolCompatibilityResultsSchema).and(
    type('unknown').describe('Information about incompatible devices.'),
  ),
}).describe('Represents the result of describe device pool compatibility request.')

export type GetDevicePoolCompatibilityResult = typeof GetDevicePoolCompatibilityResultSchema.infer

export const TestTypeSchema = type.enumerated(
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
)

export type TestType = typeof TestTypeSchema.infer

export const FilterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Filter = typeof FilterSchema.infer

export const TestParametersSchema = type({ '[string]': StringSchema })

export type TestParameters = typeof TestParametersSchema.infer

export const ScheduleRunTestSchema = type({
  type: type(TestTypeSchema).and(
    type('unknown').describe(
      "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
    ),
  ),
  'testPackageArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the uploaded test to be run.'),
  ),
  'testSpecArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the YAML-formatted test specification.'),
  ),
  'filter?': type(FilterSchema).and(type('unknown').describe("The test's filter.")),
  'parameters?': type(TestParametersSchema).and(
    type('unknown').describe(
      "<p>The test's parameters, such as test framework parameters and fixture settings. Parameters are represented by name-value pairs of strings.</p> <p>For all tests:</p> <ul> <li> <p> <code>app_performance_monitoring</code>: Performance monitoring is enabled by default. Set this parameter to false to disable it.</p> </li> </ul> <p>For Calabash tests:</p> <ul> <li> <p>profile: A cucumber profile (for example, <code>my_profile_name</code>).</p> </li> <li> <p>tags: You can limit execution to features or scenarios that have (or don't have) certain tags (for example, @smoke or @smoke,~@wip).</p> </li> </ul> <p>For Appium tests (all types):</p> <ul> <li> <p>appium_version: The Appium version. Currently supported values are 1.6.5 (and later), latest, and default.</p> <ul> <li> <p>latest runs the latest Appium version supported by Device Farm (1.9.1).</p> </li> <li> <p>For default, Device Farm selects a compatible version of Appium for the device. The current behavior is to run 1.7.2 on Android devices and iOS 9 and earlier and 1.7.2 for iOS 10 and later.</p> </li> <li> <p>This behavior is subject to change.</p> </li> </ul> </li> </ul> <p>For fuzz tests (Android only):</p> <ul> <li> <p>event_count: The number of events, between 1 and 10000, that the UI fuzz test should perform.</p> </li> <li> <p>throttle: The time, in ms, between 0 and 1000, that the UI fuzz test should wait between events.</p> </li> <li> <p>seed: A seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.</p> </li> </ul> <p>For Explorer tests:</p> <ul> <li> <p>username: A user name to use if the Explorer encounters a login form. If not supplied, no user name is inserted.</p> </li> <li> <p>password: A password to use if the Explorer encounters a login form. If not supplied, no password is inserted.</p> </li> </ul> <p>For Instrumentation:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul> <p>For XCTest and XCTestUI:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test class: <code>LoginTests</code> </p> </li> <li> <p>Running a multiple test classes: <code>LoginTests,SmokeTests</code> </p> </li> <li> <p>Running a single test: <code>LoginTests/testValid</code> </p> </li> <li> <p>Running multiple tests: <code>LoginTests/testValid,LoginTests/testInvalid</code> </p> </li> </ul> </li> </ul> <p>For UIAutomator:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul>",
    ),
  ),
}).describe(
  'Represents test settings. This data structure is passed in as the test parameter to ScheduleRun. For an example of the JSON request syntax, see <a>ScheduleRun</a>.',
)

export type ScheduleRunTest = typeof ScheduleRunTestSchema.infer

export const LocationSchema = type({
  latitude: type(DoubleSchema).and(type('unknown').describe('The latitude.')),
  longitude: type(DoubleSchema).and(type('unknown').describe('The longitude.')),
}).describe(
  '<p>Represents a latitude and longitude pair, expressed in geographic coordinate system degrees (for example, 47.6204, -122.3491).</p> <p>Elevation is currently not supported.</p>',
)

export type Location = typeof LocationSchema.infer

export const IosPathsSchema = type(StringSchema).array()

export type IosPaths = typeof IosPathsSchema.infer

export const AndroidPathsSchema = type(StringSchema).array()

export type AndroidPaths = typeof AndroidPathsSchema.infer

export const DeviceHostPathsSchema = type(StringSchema).array()

export type DeviceHostPaths = typeof DeviceHostPathsSchema.infer

export const CustomerArtifactPathsSchema = type({
  'iosPaths?': type(IosPathsSchema).and(
    type('unknown').describe(
      "Comma-separated list of paths on the iOS device where the artifacts generated by the customer's tests are pulled from.",
    ),
  ),
  'androidPaths?': type(AndroidPathsSchema).and(
    type('unknown').describe(
      "Comma-separated list of paths on the Android device where the artifacts generated by the customer's tests are pulled from.",
    ),
  ),
  'deviceHostPaths?': type(DeviceHostPathsSchema).and(
    type('unknown').describe(
      "Comma-separated list of paths in the test execution environment where the artifacts generated by the customer's tests are pulled from.",
    ),
  ),
}).describe(
  "<p>A JSON object that specifies the paths where the artifacts generated by the customer's tests, on the device or in the test environment, are pulled from.</p> <p>Specify <code>deviceHostPaths</code> and optionally specify either <code>iosPaths</code> or <code>androidPaths</code>.</p> <p>For web app tests, you can specify both <code>iosPaths</code> and <code>androidPaths</code>.</p>",
)

export type CustomerArtifactPaths = typeof CustomerArtifactPathsSchema.infer

export const RadiosSchema = type({
  'wifi?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if Wi-Fi is enabled at the beginning of the test. Otherwise, false.',
    ),
  ),
  'bluetooth?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if Bluetooth is enabled at the beginning of the test. Otherwise, false.',
    ),
  ),
  'nfc?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if NFC is enabled at the beginning of the test. Otherwise, false.',
    ),
  ),
  'gps?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if GPS is enabled at the beginning of the test. Otherwise, false.',
    ),
  ),
}).describe(
  'Represents the set of radios and their states on a device. Examples of radios include Wi-Fi, GPS, Bluetooth, and NFC.',
)

export type Radios = typeof RadiosSchema.infer

export const ScheduleRunConfigurationSchema = type({
  'extraDataPackageArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      "The ARN of the extra data for the run. The extra data is a .zip file that AWS Device Farm extracts to external data for Android or the app's sandbox for iOS.",
    ),
  ),
  'networkProfileArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('Reserved for internal use.'),
  ),
  'locale?': type(StringSchema).and(
    type('unknown').describe('Information about the locale that is used for the run.'),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe('Information about the location that is used for the run.'),
  ),
  'vpceConfigurationArns?': type(AmazonResourceNamesSchema).and(
    type('unknown').describe('An array of ARNs for your VPC endpoint configurations.'),
  ),
  'customerArtifactPaths?': type(CustomerArtifactPathsSchema).and(
    type('unknown').describe(
      'Input <code>CustomerArtifactPaths</code> object for the scheduled run configuration.',
    ),
  ),
  'radios?': type(RadiosSchema).and(
    type('unknown').describe('Information about the radio states for the run.'),
  ),
  'auxiliaryApps?': type(AmazonResourceNamesSchema).and(
    type('unknown').describe(
      'A list of upload ARNs for app packages to be installed with your app.',
    ),
  ),
  'billingMethod?': type(BillingMethodSchema).and(
    type('unknown').describe(
      '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have purchased unmetered device slots, you must set this parameter to <code>unmetered</code> to make use of them. Otherwise, your run counts against your metered time.</p> </note>',
    ),
  ),
}).describe(
  'Represents the settings for a run. Includes things like location, radio states, auxiliary apps, and network profiles.',
)

export type ScheduleRunConfiguration = typeof ScheduleRunConfigurationSchema.infer

export const GetDevicePoolCompatibilityRequestSchema = type({
  devicePoolArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe("The device pool's ARN."),
  ),
  'appArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the app that is associated with the specified device pool.',
    ),
  ),
  'testType?': type(TestTypeSchema).and(
    type('unknown').describe(
      '<p>The test type for the specified device pool.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ.</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_PYTHON.</p> </li> <li> <p>APPIUM_NODE.</p> </li> <li> <p>APPIUM_RUBY.</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_WEB_PYTHON.</p> </li> <li> <p>APPIUM_WEB_NODE.</p> </li> <li> <p>APPIUM_WEB_RUBY.</p> </li> <li> <p>CALABASH.</p> </li> <li> <p>INSTRUMENTATION.</p> </li> <li> <p>UIAUTOMATION.</p> </li> <li> <p>UIAUTOMATOR.</p> </li> <li> <p>XCTEST.</p> </li> <li> <p>XCTEST_UI.</p> </li> </ul>',
    ),
  ),
  'test?': type(ScheduleRunTestSchema).and(
    type('unknown').describe(
      'Information about the uploaded test to be run against the device pool.',
    ),
  ),
  'configuration?': type(ScheduleRunConfigurationSchema).and(
    type('unknown').describe('An object that contains information about the settings for a run.'),
  ),
}).describe('Represents a request to the get device pool compatibility operation.')

export type GetDevicePoolCompatibilityRequest = typeof GetDevicePoolCompatibilityRequestSchema.infer

export const GetInstanceProfileResultSchema = type({
  'instanceProfile?': type(InstanceProfileSchema).and(
    type('unknown').describe('An object that contains information about an instance profile.'),
  ),
})

export type GetInstanceProfileResult = typeof GetInstanceProfileResultSchema.infer

export const GetInstanceProfileRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an instance profile.'),
  ),
})

export type GetInstanceProfileRequest = typeof GetInstanceProfileRequestSchema.infer

export const CountersSchema = type({
  'total?': type(IntegerSchema).and(type('unknown').describe('The total number of entities.')),
  'passed?': type(IntegerSchema).and(type('unknown').describe('The number of passed entities.')),
  'failed?': type(IntegerSchema).and(type('unknown').describe('The number of failed entities.')),
  'warned?': type(IntegerSchema).and(type('unknown').describe('The number of warned entities.')),
  'errored?': type(IntegerSchema).and(type('unknown').describe('The number of errored entities.')),
  'stopped?': type(IntegerSchema).and(type('unknown').describe('The number of stopped entities.')),
  'skipped?': type(IntegerSchema).and(type('unknown').describe('The number of skipped entities.')),
}).describe('Represents entity counters.')

export type Counters = typeof CountersSchema.infer

export const VideoCaptureSchema = type('boolean')

export type VideoCapture = typeof VideoCaptureSchema.infer

export const JobSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The job's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The job's name.")),
  'type?': type(TestTypeSchema).and(
    type('unknown').describe(
      "<p>The job's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
    ),
  ),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the job was created.')),
  'status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      "<p>The job's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
    ),
  ),
  'result?': type(ExecutionResultSchema).and(
    type('unknown').describe(
      "<p>The job's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
    ),
  ),
  'started?': type(DateTimeSchema).and(type('unknown').describe("The job's start time.")),
  'stopped?': type(DateTimeSchema).and(type('unknown').describe("The job's stop time.")),
  'counters?': type(CountersSchema).and(type('unknown').describe("The job's result counters.")),
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the job's result."),
  ),
  'device?': type(DeviceSchema).and(type('unknown').describe('The device (phone or tablet).')),
  'instanceArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the instance.'),
  ),
  'deviceMinutes?': type(DeviceMinutesSchema).and(
    type('unknown').describe(
      'Represents the total (metered or unmetered) minutes used by the job.',
    ),
  ),
  'videoEndpoint?': type(StringSchema).and(
    type('unknown').describe('The endpoint for streaming device video.'),
  ),
  'videoCapture?': type(VideoCaptureSchema).and(
    type('unknown').describe(
      'This value is set to true if video capture is enabled. Otherwise, it is set to false.',
    ),
  ),
}).describe('Represents a device.')

export type Job = typeof JobSchema.infer

export const GetJobResultSchema = type({
  'job?': type(JobSchema).and(
    type('unknown').describe('An object that contains information about the requested job.'),
  ),
}).describe('Represents the result of a get job request.')

export type GetJobResult = typeof GetJobResultSchema.infer

export const GetJobRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The job's ARN.")),
}).describe('Represents a request to the get job operation.')

export type GetJobRequest = typeof GetJobRequestSchema.infer

export const GetNetworkProfileResultSchema = type({
  'networkProfile?': type(NetworkProfileSchema).and(
    type('unknown').describe('The network profile.'),
  ),
})

export type GetNetworkProfileResult = typeof GetNetworkProfileResultSchema.infer

export const GetNetworkProfileRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the network profile to return information about.'),
  ),
})

export type GetNetworkProfileRequest = typeof GetNetworkProfileRequestSchema.infer

export const OfferingTransactionTypeSchema = type("'PURCHASE' | 'RENEW' | 'SYSTEM'")

export type OfferingTransactionType = typeof OfferingTransactionTypeSchema.infer

export const OfferingIdentifierSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'),
)

export type OfferingIdentifier = typeof OfferingIdentifierSchema.infer

export const OfferingTypeSchema = type("'RECURRING'")

export type OfferingType = typeof OfferingTypeSchema.infer

export const CurrencyCodeSchema = type("'USD'")

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MonetaryAmountSchema = type({
  'amount?': type(DoubleSchema).and(
    type('unknown').describe('The numerical amount of an offering or transaction.'),
  ),
  'currencyCode?': type(CurrencyCodeSchema).and(
    type('unknown').describe(
      'The currency code of a monetary amount. For example, <code>USD</code> means U.S. dollars.',
    ),
  ),
}).describe('A number that represents the monetary amount for an offering or transaction.')

export type MonetaryAmount = typeof MonetaryAmountSchema.infer

export const RecurringChargeFrequencySchema = type("'MONTHLY'")

export type RecurringChargeFrequency = typeof RecurringChargeFrequencySchema.infer

export const RecurringChargeSchema = type({
  'cost?': type(MonetaryAmountSchema).and(
    type('unknown').describe('The cost of the recurring charge.'),
  ),
  'frequency?': type(RecurringChargeFrequencySchema).and(
    type('unknown').describe('The frequency in which charges recur.'),
  ),
}).describe('Specifies whether charges for devices are recurring.')

export type RecurringCharge = typeof RecurringChargeSchema.infer

export const RecurringChargesSchema = type(RecurringChargeSchema).array()

export type RecurringCharges = typeof RecurringChargesSchema.infer

export const OfferingSchema = type({
  'id?': type(OfferingIdentifierSchema).and(
    type('unknown').describe('The ID that corresponds to a device offering.'),
  ),
  'description?': type(MessageSchema).and(
    type('unknown').describe('A string that describes the offering.'),
  ),
  'type?': type(OfferingTypeSchema).and(
    type('unknown').describe(
      'The type of offering (for example, <code>RECURRING</code>) for a device.',
    ),
  ),
  'platform?': type(DevicePlatformSchema).and(
    type('unknown').describe(
      'The platform of the device (for example, <code>ANDROID</code> or <code>IOS</code>).',
    ),
  ),
  'recurringCharges?': type(RecurringChargesSchema).and(
    type('unknown').describe('Specifies whether there are recurring charges for the offering.'),
  ),
}).describe('Represents the metadata of a device offering.')

export type Offering = typeof OfferingSchema.infer

export const OfferingStatusSchema = type({
  'type?': type(OfferingTransactionTypeSchema).and(
    type('unknown').describe('The type specified for the offering status.'),
  ),
  'offering?': type(OfferingSchema).and(
    type('unknown').describe('Represents the metadata of an offering status.'),
  ),
  'quantity?': type(IntegerSchema).and(
    type('unknown').describe('The number of available devices in the offering.'),
  ),
  'effectiveOn?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which the offering is effective.'),
  ),
}).describe('The status of the offering.')

export type OfferingStatus = typeof OfferingStatusSchema.infer

export const OfferingStatusMapSchema = type({ '[string]': OfferingStatusSchema })

export type OfferingStatusMap = typeof OfferingStatusMapSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const GetOfferingStatusResultSchema = type({
  'current?': type(OfferingStatusMapSchema).and(
    type('unknown').describe('When specified, gets the offering status for the current period.'),
  ),
  'nextPeriod?': type(OfferingStatusMapSchema).and(
    type('unknown').describe('When specified, gets the offering status for the next period.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Returns the status result for a device offering.')

export type GetOfferingStatusResult = typeof GetOfferingStatusResultSchema.infer

export const GetOfferingStatusRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe(
  'Represents the request to retrieve the offering status for the specified customer or account.',
)

export type GetOfferingStatusRequest = typeof GetOfferingStatusRequestSchema.infer

export const NotEligibleExceptionSchema = type('unknown')

export type NotEligibleException = typeof NotEligibleExceptionSchema.infer

export const GetProjectResultSchema = type({
  'project?': type(ProjectSchema).and(
    type('unknown').describe('The project to get information about.'),
  ),
}).describe('Represents the result of a get project request.')

export type GetProjectResult = typeof GetProjectResultSchema.infer

export const GetProjectRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The project's ARN.")),
}).describe('Represents a request to the get project operation.')

export type GetProjectRequest = typeof GetProjectRequestSchema.infer

export const GetRemoteAccessSessionResultSchema = type({
  'remoteAccessSession?': type(RemoteAccessSessionSchema).and(
    type('unknown').describe(
      'A container that lists detailed information about the remote access session.',
    ),
  ),
}).describe(
  'Represents the response from the server that lists detailed information about the remote access session.',
)

export type GetRemoteAccessSessionResult = typeof GetRemoteAccessSessionResultSchema.infer

export const GetRemoteAccessSessionRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the remote access session about which you want to get session information.',
    ),
  ),
}).describe('Represents the request to get information about the specified remote access session.')

export type GetRemoteAccessSessionRequest = typeof GetRemoteAccessSessionRequestSchema.infer

export const ExecutionResultCodeSchema = type("'PARSING_FAILED' | 'VPC_ENDPOINT_SETUP_FAILED'")

export type ExecutionResultCode = typeof ExecutionResultCodeSchema.infer

export const DeviceFilterAttributeSchema = type(
  "'ARN' | 'PLATFORM' | 'OS_VERSION' | 'MODEL' | 'AVAILABILITY' | 'FORM_FACTOR' | 'MANUFACTURER' | 'REMOTE_ACCESS_ENABLED' | 'REMOTE_DEBUG_ENABLED' | 'INSTANCE_ARN' | 'INSTANCE_LABELS' | 'FLEET_TYPE'",
)

export type DeviceFilterAttribute = typeof DeviceFilterAttributeSchema.infer

export const DeviceFilterValuesSchema = type(StringSchema).array()

export type DeviceFilterValues = typeof DeviceFilterValuesSchema.infer

export const DeviceFilterSchema = type({
  attribute: type(DeviceFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model (for example, iPad 5th Gen).</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> </dl>',
    ),
  ),
  operator: type(RuleOperatorSchema).and(
    type('unknown').describe(
      "Specifies how Device Farm compares the filter's attribute to the value. See the attribute descriptions.",
    ),
  ),
  values: type(DeviceFilterValuesSchema).and(
    type('unknown').describe(
      '<p>An array of one or more filter values used in a device filter.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Represents a device filter used to select a set of devices to be included in a test run. This data structure is passed in as the <code>deviceSelectionConfiguration</code> parameter to <code>ScheduleRun</code>. For an example of the JSON request syntax, see <a>ScheduleRun</a>.</p> <p>It is also passed in as the <code>filters</code> parameter to <code>ListDevices</code>. For an example of the JSON request syntax, see <a>ListDevices</a>.</p>',
)

export type DeviceFilter = typeof DeviceFilterSchema.infer

export const DeviceFiltersSchema = type(DeviceFilterSchema).array()

export type DeviceFilters = typeof DeviceFiltersSchema.infer

export const DeviceSelectionResultSchema = type({
  'filters?': type(DeviceFiltersSchema).and(
    type('unknown').describe('The filters in a device selection result.'),
  ),
  'matchedDevicesCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of devices that matched the device filter selection criteria.',
    ),
  ),
  'maxDevices?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of devices to be selected by a device filter and included in a test run.',
    ),
  ),
}).describe(
  'Contains the run results requested by the device selection configuration and how many devices were returned. For an example of the JSON response syntax, see <a>ScheduleRun</a>.',
)

export type DeviceSelectionResult = typeof DeviceSelectionResultSchema.infer

export const RunSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The run's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The run's name.")),
  'type?': type(TestTypeSchema).and(
    type('unknown').describe(
      "<p>The run's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
    ),
  ),
  'platform?': type(DevicePlatformSchema).and(
    type('unknown').describe(
      "<p>The run's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
    ),
  ),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the run was created.')),
  'status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      "<p>The run's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
    ),
  ),
  'result?': type(ExecutionResultSchema).and(
    type('unknown').describe(
      "<p>The run's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
    ),
  ),
  'started?': type(DateTimeSchema).and(type('unknown').describe("The run's start time.")),
  'stopped?': type(DateTimeSchema).and(type('unknown').describe("The run's stop time.")),
  'counters?': type(CountersSchema).and(type('unknown').describe("The run's result counters.")),
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the run's result."),
  ),
  'totalJobs?': type(IntegerSchema).and(
    type('unknown').describe('The total number of jobs for the run.'),
  ),
  'completedJobs?': type(IntegerSchema).and(
    type('unknown').describe('The total number of completed jobs.'),
  ),
  'billingMethod?': type(BillingMethodSchema).and(
    type('unknown').describe(
      '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have unmetered device slots, you must set this to <code>unmetered</code> to use them. Otherwise, the run is counted toward metered device minutes.</p> </note>',
    ),
  ),
  'deviceMinutes?': type(DeviceMinutesSchema).and(
    type('unknown').describe(
      'Represents the total (metered or unmetered) minutes used by the test run.',
    ),
  ),
  'networkProfile?': type(NetworkProfileSchema).and(
    type('unknown').describe('The network profile being used for a test run.'),
  ),
  'parsingResultUrl?': type(StringSchema).and(
    type('unknown').describe(
      "Read-only URL for an object in an S3 bucket where you can get the parsing results of the test package. If the test package doesn't parse, the reason why it doesn't parse appears in the file that this URL points to.",
    ),
  ),
  'resultCode?': type(ExecutionResultCodeSchema).and(
    type('unknown').describe(
      'Supporting field for the result field. Set only if <code>result</code> is <code>SKIPPED</code>. <code>PARSING_FAILED</code> if the result is skipped because of test package parsing failure.',
    ),
  ),
  'seed?': type(IntegerSchema).and(
    type('unknown').describe(
      'For fuzz tests, this is a seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.',
    ),
  ),
  'appUpload?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('An app to upload or that has been uploaded.'),
  ),
  'eventCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'For fuzz tests, this is the number of events, between 1 and 10000, that the UI fuzz test should perform.',
    ),
  ),
  'jobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe('The number of minutes the job executes before it times out.'),
  ),
  'devicePoolArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the device pool for the run.'),
  ),
  'locale?': type(StringSchema).and(
    type('unknown').describe('Information about the locale that is used for the run.'),
  ),
  'radios?': type(RadiosSchema).and(
    type('unknown').describe('Information about the radio states for the run.'),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe('Information about the location that is used for the run.'),
  ),
  'customerArtifactPaths?': type(CustomerArtifactPathsSchema).and(
    type('unknown').describe('Output <code>CustomerArtifactPaths</code> object for the test run.'),
  ),
  'webUrl?': type(StringSchema).and(
    type('unknown').describe('The Device Farm console URL for the recording of the run.'),
  ),
  'skipAppResign?': type(SkipAppResignSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
    ),
  ),
  'testSpecArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the YAML-formatted test specification for the run.'),
  ),
  'deviceSelectionResult?': type(DeviceSelectionResultSchema).and(
    type('unknown').describe(
      'The results of a device filter used to select the devices for a test run.',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
}).describe(
  'Represents a test run on a set of devices with a given app package, test parameters, and so on.',
)

export type Run = typeof RunSchema.infer

export const GetRunResultSchema = type({
  'run?': type(RunSchema).and(type('unknown').describe('The run to get results from.')),
}).describe('Represents the result of a get run request.')

export type GetRunResult = typeof GetRunResultSchema.infer

export const GetRunRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The run's ARN.")),
}).describe('Represents a request to the get run operation.')

export type GetRunRequest = typeof GetRunRequestSchema.infer

export const SuiteSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The suite's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The suite's name.")),
  'type?': type(TestTypeSchema).and(
    type('unknown').describe(
      "<p>The suite's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER </p> <note> <p>Only available for Android; an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
    ),
  ),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the suite was created.')),
  'status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      "<p>The suite's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
    ),
  ),
  'result?': type(ExecutionResultSchema).and(
    type('unknown').describe(
      "<p>The suite's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
    ),
  ),
  'started?': type(DateTimeSchema).and(type('unknown').describe("The suite's start time.")),
  'stopped?': type(DateTimeSchema).and(type('unknown').describe("The suite's stop time.")),
  'counters?': type(CountersSchema).and(type('unknown').describe("The suite's result counters.")),
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the suite's result."),
  ),
  'deviceMinutes?': type(DeviceMinutesSchema).and(
    type('unknown').describe(
      'Represents the total (metered or unmetered) minutes used by the test suite.',
    ),
  ),
}).describe('Represents a collection of one or more tests.')

export type Suite = typeof SuiteSchema.infer

export const GetSuiteResultSchema = type({
  'suite?': type(SuiteSchema).and(type('unknown').describe('A collection of one or more tests.')),
}).describe('Represents the result of a get suite request.')

export type GetSuiteResult = typeof GetSuiteResultSchema.infer

export const GetSuiteRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The suite's ARN.")),
}).describe('Represents a request to the get suite operation.')

export type GetSuiteRequest = typeof GetSuiteRequestSchema.infer

export const TestSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The test's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The test's name.")),
  'type?': type(TestTypeSchema).and(
    type('unknown').describe(
      "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
    ),
  ),
  'created?': type(DateTimeSchema).and(type('unknown').describe('When the test was created.')),
  'status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      "<p>The test's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
    ),
  ),
  'result?': type(ExecutionResultSchema).and(
    type('unknown').describe(
      "<p>The test's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
    ),
  ),
  'started?': type(DateTimeSchema).and(type('unknown').describe("The test's start time.")),
  'stopped?': type(DateTimeSchema).and(type('unknown').describe("The test's stop time.")),
  'counters?': type(CountersSchema).and(type('unknown').describe("The test's result counters.")),
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the test's result."),
  ),
  'deviceMinutes?': type(DeviceMinutesSchema).and(
    type('unknown').describe(
      'Represents the total (metered or unmetered) minutes used by the test.',
    ),
  ),
}).describe('Represents a condition that is evaluated.')

export type Test = typeof TestSchema.infer

export const GetTestResultSchema = type({
  'test?': type(TestSchema).and(type('unknown').describe('A test condition that is evaluated.')),
}).describe('Represents the result of a get test request.')

export type GetTestResult = typeof GetTestResultSchema.infer

export const GetTestRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The test's ARN.")),
}).describe('Represents a request to the get test operation.')

export type GetTestRequest = typeof GetTestRequestSchema.infer

export const GetTestGridProjectResultSchema = type({
  'testGridProject?': type(TestGridProjectSchema).and(
    type('unknown').describe('A <a>TestGridProject</a>.'),
  ),
})

export type GetTestGridProjectResult = typeof GetTestGridProjectResultSchema.infer

export const GetTestGridProjectRequestSchema = type({
  projectArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'The ARN of the Selenium testing project, from either <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
    ),
  ),
})

export type GetTestGridProjectRequest = typeof GetTestGridProjectRequestSchema.infer

export const TestGridSessionStatusSchema = type("'ACTIVE' | 'CLOSED' | 'ERRORED'")

export type TestGridSessionStatus = typeof TestGridSessionStatusSchema.infer

export const TestGridSessionSchema = type({
  'arn?': type(DeviceFarmArnSchema).and(type('unknown').describe('The ARN of the session.')),
  'status?': type(TestGridSessionStatusSchema).and(
    type('unknown').describe('The state of the session.'),
  ),
  'created?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the session was started.'),
  ),
  'ended?': type(DateTimeSchema).and(type('unknown').describe('The time the session ended.')),
  'billingMinutes?': type(DoubleSchema).and(
    type('unknown').describe('The number of billed minutes that were used for this session. '),
  ),
  'seleniumProperties?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON object of options and parameters passed to the Selenium WebDriver.',
    ),
  ),
}).describe(
  'A <a>TestGridSession</a> is a single instance of a browser launched from the URL provided by a call to <a>CreateTestGridUrl</a>.',
)

export type TestGridSession = typeof TestGridSessionSchema.infer

export const GetTestGridSessionResultSchema = type({
  'testGridSession?': type(TestGridSessionSchema).and(
    type('unknown').describe('The <a>TestGridSession</a> that was requested.'),
  ),
})

export type GetTestGridSessionResult = typeof GetTestGridSessionResultSchema.infer

export const ResourceIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const GetTestGridSessionRequestSchema = type({
  'projectArn?': type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'The ARN for the project that this session belongs to. See <a>CreateTestGridProject</a> and <a>ListTestGridProjects</a>.',
    ),
  ),
  'sessionId?': type(ResourceIdSchema).and(
    type('unknown').describe('An ID associated with this session.'),
  ),
  'sessionArn?': type(DeviceFarmArnSchema).and(
    type('unknown').describe('An ARN that uniquely identifies a <a>TestGridSession</a>.'),
  ),
})

export type GetTestGridSessionRequest = typeof GetTestGridSessionRequestSchema.infer

export const GetUploadResultSchema = type({
  'upload?': type(UploadSchema).and(
    type('unknown').describe(
      'An app or a set of one or more tests to upload or that have been uploaded.',
    ),
  ),
}).describe('Represents the result of a get upload request.')

export type GetUploadResult = typeof GetUploadResultSchema.infer

export const GetUploadRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The upload's ARN.")),
}).describe('Represents a request to the get upload operation.')

export type GetUploadRequest = typeof GetUploadRequestSchema.infer

export const GetVPCEConfigurationResultSchema = type({
  'vpceConfiguration?': type(VPCEConfigurationSchema).and(
    type('unknown').describe(
      'An object that contains information about your VPC endpoint configuration.',
    ),
  ),
})

export type GetVPCEConfigurationResult = typeof GetVPCEConfigurationResultSchema.infer

export const GetVPCEConfigurationRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to describe.',
    ),
  ),
})

export type GetVPCEConfigurationRequest = typeof GetVPCEConfigurationRequestSchema.infer

export const InstallToRemoteAccessSessionResultSchema = type({
  'appUpload?': type(UploadSchema).and(
    type('unknown').describe('An app to upload or that has been uploaded.'),
  ),
}).describe(
  'Represents the response from the server after AWS Device Farm makes a request to install to a remote access session.',
)

export type InstallToRemoteAccessSessionResult =
  typeof InstallToRemoteAccessSessionResultSchema.infer

export const InstallToRemoteAccessSessionRequestSchema = type({
  remoteAccessSessionArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the remote access session about which you are requesting information.',
    ),
  ),
  appArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the app about which you are requesting information.'),
  ),
}).describe(
  'Represents the request to install an Android application (in .apk format) or an iOS application (in .ipa format) as part of a remote access session.',
)

export type InstallToRemoteAccessSessionRequest =
  typeof InstallToRemoteAccessSessionRequestSchema.infer

export const ArtifactTypeSchema = type.enumerated(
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
)

export type ArtifactType = typeof ArtifactTypeSchema.infer

export const URLSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type URL = typeof URLSchema.infer

export const ArtifactSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The artifact's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The artifact's name.")),
  'type?': type(ArtifactTypeSchema).and(
    type('unknown').describe(
      "<p>The artifact's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>UNKNOWN</p> </li> <li> <p>SCREENSHOT</p> </li> <li> <p>DEVICE_LOG</p> </li> <li> <p>MESSAGE_LOG</p> </li> <li> <p>VIDEO_LOG</p> </li> <li> <p>RESULT_LOG</p> </li> <li> <p>SERVICE_LOG</p> </li> <li> <p>WEBKIT_LOG</p> </li> <li> <p>INSTRUMENTATION_OUTPUT</p> </li> <li> <p>EXERCISER_MONKEY_OUTPUT: the artifact (log) generated by an Android fuzz test.</p> </li> <li> <p>CALABASH_JSON_OUTPUT</p> </li> <li> <p>CALABASH_PRETTY_OUTPUT</p> </li> <li> <p>CALABASH_STANDARD_OUTPUT</p> </li> <li> <p>CALABASH_JAVA_XML_OUTPUT</p> </li> <li> <p>AUTOMATION_OUTPUT</p> </li> <li> <p>APPIUM_SERVER_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_XML_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_XML_OUTPUT</p> </li> <li> <p>EXPLORER_EVENT_LOG</p> </li> <li> <p>EXPLORER_SUMMARY_LOG</p> </li> <li> <p>APPLICATION_CRASH_REPORT</p> </li> <li> <p>XCTEST_LOG</p> </li> <li> <p>VIDEO</p> </li> <li> <p>CUSTOMER_ARTIFACT</p> </li> <li> <p>CUSTOMER_ARTIFACT_LOG</p> </li> <li> <p>TESTSPEC_OUTPUT</p> </li> </ul>",
    ),
  ),
  'extension?': type(StringSchema).and(type('unknown').describe("The artifact's file extension.")),
  'url?': type(URLSchema).and(
    type('unknown').describe(
      "The presigned Amazon S3 URL that can be used with a GET request to download the artifact's file.",
    ),
  ),
}).describe('Represents the output of a test. Examples of artifacts include logs and screenshots.')

export type Artifact = typeof ArtifactSchema.infer

export const ArtifactsSchema = type(ArtifactSchema).array()

export type Artifacts = typeof ArtifactsSchema.infer

export const ListArtifactsResultSchema = type({
  'artifacts?': type(ArtifactsSchema).and(
    type('unknown').describe('Information about the artifacts.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list artifacts operation.')

export type ListArtifactsResult = typeof ListArtifactsResultSchema.infer

export const ArtifactCategorySchema = type("'SCREENSHOT' | 'FILE' | 'LOG'")

export type ArtifactCategory = typeof ArtifactCategorySchema.infer

export const ListArtifactsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The run, job, suite, or test ARN.'),
  ),
  type: type(ArtifactCategorySchema).and(
    type('unknown').describe(
      "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list artifacts operation.')

export type ListArtifactsRequest = typeof ListArtifactsRequestSchema.infer

export const ListDeviceInstancesResultSchema = type({
  'deviceInstances?': type(DeviceInstancesSchema).and(
    type('unknown').describe('An object that contains information about your device instances.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
    ),
  ),
})

export type ListDeviceInstancesResult = typeof ListDeviceInstancesResultSchema.infer

export const ListDeviceInstancesRequestSchema = type({
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'An integer that specifies the maximum number of items you want to return in the API response.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListDeviceInstancesRequest = typeof ListDeviceInstancesRequestSchema.infer

export const DevicePoolsSchema = type(DevicePoolSchema).array()

export type DevicePools = typeof DevicePoolsSchema.infer

export const ListDevicePoolsResultSchema = type({
  'devicePools?': type(DevicePoolsSchema).and(
    type('unknown').describe('Information about the device pools.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list device pools request.')

export type ListDevicePoolsResult = typeof ListDevicePoolsResultSchema.infer

export const ListDevicePoolsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe('The project ARN.')),
  'type?': type(DevicePoolTypeSchema).and(
    type('unknown').describe(
      "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list device pools request.')

export type ListDevicePoolsRequest = typeof ListDevicePoolsRequestSchema.infer

export const DevicesSchema = type(DeviceSchema).array()

export type Devices = typeof DevicesSchema.infer

export const ListDevicesResultSchema = type({
  'devices?': type(DevicesSchema).and(type('unknown').describe('Information about the devices.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list devices operation.')

export type ListDevicesResult = typeof ListDevicesResultSchema.infer

export const ListDevicesRequestSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
  'filters?': type(DeviceFiltersSchema).and(
    type('unknown').describe(
      '<p>Used to select a set of devices. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p>Attribute: The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this attribute is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p>Operator: The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p>Values: An array of one or more filter values.</p> <ul> <li> <p>The IN and NOT_IN operators take a values array that has one or more elements.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> <li> <p>In a request, the AVAILABILITY attribute takes the following values: AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> </ul> </li> </ul>',
    ),
  ),
}).describe('Represents the result of a list devices request.')

export type ListDevicesRequest = typeof ListDevicesRequestSchema.infer

export const InstanceProfilesSchema = type(InstanceProfileSchema).array()

export type InstanceProfiles = typeof InstanceProfilesSchema.infer

export const ListInstanceProfilesResultSchema = type({
  'instanceProfiles?': type(InstanceProfilesSchema).and(
    type('unknown').describe('An object that contains information about your instance profiles.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
    ),
  ),
})

export type ListInstanceProfilesResult = typeof ListInstanceProfilesResultSchema.infer

export const ListInstanceProfilesRequestSchema = type({
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'An integer that specifies the maximum number of items you want to return in the API response.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListInstanceProfilesRequest = typeof ListInstanceProfilesRequestSchema.infer

export const JobsSchema = type(JobSchema).array()

export type Jobs = typeof JobsSchema.infer

export const ListJobsResultSchema = type({
  'jobs?': type(JobsSchema).and(type('unknown').describe('Information about the jobs.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list jobs request.')

export type ListJobsResult = typeof ListJobsResultSchema.infer

export const ListJobsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe("The run's Amazon Resource Name (ARN)."),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list jobs operation.')

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const NetworkProfilesSchema = type(NetworkProfileSchema).array()

export type NetworkProfiles = typeof NetworkProfilesSchema.infer

export const ListNetworkProfilesResultSchema = type({
  'networkProfiles?': type(NetworkProfilesSchema).and(
    type('unknown').describe('A list of the available network profiles.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListNetworkProfilesResult = typeof ListNetworkProfilesResultSchema.infer

export const ListNetworkProfilesRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project for which you want to list network profiles.',
    ),
  ),
  'type?': type(NetworkProfileTypeSchema).and(
    type('unknown').describe(
      'The type of network profile to return information about. Valid values are listed here.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListNetworkProfilesRequest = typeof ListNetworkProfilesRequestSchema.infer

export const OfferingPromotionIdentifierSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
)

export type OfferingPromotionIdentifier = typeof OfferingPromotionIdentifierSchema.infer

export const OfferingPromotionSchema = type({
  'id?': type(OfferingPromotionIdentifierSchema).and(
    type('unknown').describe('The ID of the offering promotion.'),
  ),
  'description?': type(MessageSchema).and(
    type('unknown').describe('A string that describes the offering promotion.'),
  ),
}).describe('Represents information about an offering promotion.')

export type OfferingPromotion = typeof OfferingPromotionSchema.infer

export const OfferingPromotionsSchema = type(OfferingPromotionSchema).array()

export type OfferingPromotions = typeof OfferingPromotionsSchema.infer

export const ListOfferingPromotionsResultSchema = type({
  'offeringPromotions?': type(OfferingPromotionsSchema).and(
    type('unknown').describe('Information about the offering promotions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier to be used in the next call to this operation, to return the next set of items in the list.',
    ),
  ),
})

export type ListOfferingPromotionsResult = typeof ListOfferingPromotionsResultSchema.infer

export const ListOfferingPromotionsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListOfferingPromotionsRequest = typeof ListOfferingPromotionsRequestSchema.infer

export const TransactionIdentifierSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'),
)

export type TransactionIdentifier = typeof TransactionIdentifierSchema.infer

export const OfferingTransactionSchema = type({
  'offeringStatus?': type(OfferingStatusSchema).and(
    type('unknown').describe('The status of an offering transaction.'),
  ),
  'transactionId?': type(TransactionIdentifierSchema).and(
    type('unknown').describe('The transaction ID of the offering transaction.'),
  ),
  'offeringPromotionId?': type(OfferingPromotionIdentifierSchema).and(
    type('unknown').describe('The ID that corresponds to a device offering promotion.'),
  ),
  'createdOn?': type(DateTimeSchema).and(
    type('unknown').describe('The date on which an offering transaction was created.'),
  ),
  'cost?': type(MonetaryAmountSchema).and(
    type('unknown').describe('The cost of an offering transaction.'),
  ),
}).describe('Represents the metadata of an offering transaction.')

export type OfferingTransaction = typeof OfferingTransactionSchema.infer

export const OfferingTransactionsSchema = type(OfferingTransactionSchema).array()

export type OfferingTransactions = typeof OfferingTransactionsSchema.infer

export const ListOfferingTransactionsResultSchema = type({
  'offeringTransactions?': type(OfferingTransactionsSchema).and(
    type('unknown').describe(
      'The audit log of subscriptions you have purchased and modified through AWS Device Farm.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Returns the transaction log of the specified offerings.')

export type ListOfferingTransactionsResult = typeof ListOfferingTransactionsResultSchema.infer

export const ListOfferingTransactionsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the request to list the offering transaction history.')

export type ListOfferingTransactionsRequest = typeof ListOfferingTransactionsRequestSchema.infer

export const OfferingsSchema = type(OfferingSchema).array()

export type Offerings = typeof OfferingsSchema.infer

export const ListOfferingsResultSchema = type({
  'offerings?': type(OfferingsSchema).and(
    type('unknown').describe('A value that represents the list offering results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the return values of the list of offerings.')

export type ListOfferingsResult = typeof ListOfferingsResultSchema.infer

export const ListOfferingsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the request to list all offerings.')

export type ListOfferingsRequest = typeof ListOfferingsRequestSchema.infer

export const ProjectsSchema = type(ProjectSchema).array()

export type Projects = typeof ProjectsSchema.infer

export const ListProjectsResultSchema = type({
  'projects?': type(ProjectsSchema).and(
    type('unknown').describe('Information about the projects.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list projects request.')

export type ListProjectsResult = typeof ListProjectsResultSchema.infer

export const ListProjectsRequestSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list projects operation.')

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const RemoteAccessSessionsSchema = type(RemoteAccessSessionSchema).array()

export type RemoteAccessSessions = typeof RemoteAccessSessionsSchema.infer

export const ListRemoteAccessSessionsResultSchema = type({
  'remoteAccessSessions?': type(RemoteAccessSessionsSchema).and(
    type('unknown').describe(
      'A container that represents the metadata from the service about each remote access session you are requesting.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe(
  'Represents the response from the server after AWS Device Farm makes a request to return information about the remote access session.',
)

export type ListRemoteAccessSessionsResult = typeof ListRemoteAccessSessionsResultSchema.infer

export const ListRemoteAccessSessionsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project about which you are requesting information.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the request to return information about the remote access session.')

export type ListRemoteAccessSessionsRequest = typeof ListRemoteAccessSessionsRequestSchema.infer

export const RunsSchema = type(RunSchema).array()

export type Runs = typeof RunsSchema.infer

export const ListRunsResultSchema = type({
  'runs?': type(RunsSchema).and(type('unknown').describe('Information about the runs.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list runs request.')

export type ListRunsResult = typeof ListRunsResultSchema.infer

export const ListRunsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list runs operation.')

export type ListRunsRequest = typeof ListRunsRequestSchema.infer

export const SampleTypeSchema = type.enumerated(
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
)

export type SampleType = typeof SampleTypeSchema.infer

export const SampleSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The sample's ARN.")),
  'type?': type(SampleTypeSchema).and(
    type('unknown').describe(
      "<p>The sample's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>CPU: A CPU sample type. This is expressed as the app processing CPU time (including child processes) as reported by process, as a percentage.</p> </li> <li> <p>MEMORY: A memory usage sample type. This is expressed as the total proportional set size of an app process, in kilobytes.</p> </li> <li> <p>NATIVE_AVG_DRAWTIME</p> </li> <li> <p>NATIVE_FPS</p> </li> <li> <p>NATIVE_FRAMES</p> </li> <li> <p>NATIVE_MAX_DRAWTIME</p> </li> <li> <p>NATIVE_MIN_DRAWTIME</p> </li> <li> <p>OPENGL_AVG_DRAWTIME</p> </li> <li> <p>OPENGL_FPS</p> </li> <li> <p>OPENGL_FRAMES</p> </li> <li> <p>OPENGL_MAX_DRAWTIME</p> </li> <li> <p>OPENGL_MIN_DRAWTIME</p> </li> <li> <p>RX</p> </li> <li> <p>RX_RATE: The total number of bytes per second (TCP and UDP) that are sent, by app process.</p> </li> <li> <p>THREADS: A threads sample type. This is expressed as the total number of threads per app process.</p> </li> <li> <p>TX</p> </li> <li> <p>TX_RATE: The total number of bytes per second (TCP and UDP) that are received, by app process.</p> </li> </ul>",
    ),
  ),
  'url?': type(URLSchema).and(
    type('unknown').describe(
      "The presigned Amazon S3 URL that can be used with a GET request to download the sample's file.",
    ),
  ),
}).describe('Represents a sample of performance data.')

export type Sample = typeof SampleSchema.infer

export const SamplesSchema = type(SampleSchema).array()

export type Samples = typeof SamplesSchema.infer

export const ListSamplesResultSchema = type({
  'samples?': type(SamplesSchema).and(type('unknown').describe('Information about the samples.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list samples request.')

export type ListSamplesResult = typeof ListSamplesResultSchema.infer

export const ListSamplesRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the job used to list samples.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list samples operation.')

export type ListSamplesRequest = typeof ListSamplesRequestSchema.infer

export const SuitesSchema = type(SuiteSchema).array()

export type Suites = typeof SuitesSchema.infer

export const ListSuitesResultSchema = type({
  'suites?': type(SuitesSchema).and(type('unknown').describe('Information about the suites.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list suites request.')

export type ListSuitesResult = typeof ListSuitesResultSchema.infer

export const ListSuitesRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe("The job's Amazon Resource Name (ARN)."),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list suites operation.')

export type ListSuitesRequest = typeof ListSuitesRequestSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor in a tag category (key).',
    ),
  ),
}).describe(
  'The metadata that you apply to a resource to help you categorize and organize it. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters. ',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] <= 150'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource or resources for which to list tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TestGridProjectsSchema = type(TestGridProjectSchema).array()

export type TestGridProjects = typeof TestGridProjectsSchema.infer

export const ListTestGridProjectsResultSchema = type({
  'testGridProjects?': type(TestGridProjectsSchema).and(
    type('unknown').describe(
      'The list of TestGridProjects, based on a <a>ListTestGridProjectsRequest</a>.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Used for pagination. Pass into <a>ListTestGridProjects</a> to get more results in a paginated request.',
    ),
  ),
})

export type ListTestGridProjectsResult = typeof ListTestGridProjectsResultSchema.infer

export const MaxPageSizeSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxPageSize = typeof MaxPageSizeSchema.infer

export const ListTestGridProjectsRequestSchema = type({
  'maxResult?': type(MaxPageSizeSchema).and(
    type('unknown').describe('Return no more than this number of results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('From a response, used to continue a paginated listing. '),
  ),
})

export type ListTestGridProjectsRequest = typeof ListTestGridProjectsRequestSchema.infer

export const TestGridSessionActionSchema = type({
  'action?': type(StringSchema).and(type('unknown').describe('The action taken by the session.')),
  'started?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the session invoked the action.'),
  ),
  'duration?': type(LongSchema).and(
    type('unknown').describe(
      'The time, in milliseconds, that the action took to complete in the browser.',
    ),
  ),
  'statusCode?': type(StringSchema).and(
    type('unknown').describe('HTTP status code returned to the browser when the action was taken.'),
  ),
  'requestMethod?': type(StringSchema).and(
    type('unknown').describe('HTTP method that the browser used to make the request.'),
  ),
}).describe('An action taken by a <a>TestGridSession</a> browser instance.')

export type TestGridSessionAction = typeof TestGridSessionActionSchema.infer

export const TestGridSessionActionsSchema = type(TestGridSessionActionSchema).array()

export type TestGridSessionActions = typeof TestGridSessionActionsSchema.infer

export const ListTestGridSessionActionsResultSchema = type({
  'actions?': type(TestGridSessionActionsSchema).and(
    type('unknown').describe('The action taken by the session.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListTestGridSessionActionsResult = typeof ListTestGridSessionActionsResultSchema.infer

export const ListTestGridSessionActionsRequestSchema = type({
  sessionArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe('The ARN of the session to retrieve.'),
  ),
  'maxResult?': type(MaxPageSizeSchema).and(
    type('unknown').describe('The maximum number of sessions to return per response.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListTestGridSessionActionsRequest = typeof ListTestGridSessionActionsRequestSchema.infer

export const TestGridSessionArtifactTypeSchema = type("'UNKNOWN' | 'VIDEO' | 'SELENIUM_LOG'")

export type TestGridSessionArtifactType = typeof TestGridSessionArtifactTypeSchema.infer

export const TestGridSessionArtifactSchema = type({
  'filename?': type(StringSchema).and(type('unknown').describe('The file name of the artifact.')),
  'type?': type(TestGridSessionArtifactTypeSchema).and(
    type('unknown').describe('The kind of artifact.'),
  ),
  'url?': type(SensitiveStringSchema).and(
    type('unknown').describe('A semi-stable URL to the content of the object.'),
  ),
}).describe(
  '<p>Artifacts are video and other files that are produced in the process of running a browser in an automated context. </p> <note> <p>Video elements might be broken up into multiple artifacts as they grow in size during creation. </p> </note>',
)

export type TestGridSessionArtifact = typeof TestGridSessionArtifactSchema.infer

export const TestGridSessionArtifactsSchema = type(TestGridSessionArtifactSchema).array()

export type TestGridSessionArtifacts = typeof TestGridSessionArtifactsSchema.infer

export const ListTestGridSessionArtifactsResultSchema = type({
  'artifacts?': type(TestGridSessionArtifactsSchema).and(
    type('unknown').describe('A list of test grid session artifacts for a <a>TestGridSession</a>.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListTestGridSessionArtifactsResult =
  typeof ListTestGridSessionArtifactsResultSchema.infer

export const TestGridSessionArtifactCategorySchema = type("'VIDEO' | 'LOG'")

export type TestGridSessionArtifactCategory = typeof TestGridSessionArtifactCategorySchema.infer

export const ListTestGridSessionArtifactsRequestSchema = type({
  sessionArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe('The ARN of a <a>TestGridSession</a>. '),
  ),
  'type?': type(TestGridSessionArtifactCategorySchema).and(
    type('unknown').describe('Limit results to a specified type of artifact.'),
  ),
  'maxResult?': type(MaxPageSizeSchema).and(
    type('unknown').describe('The maximum number of results to be returned by a request.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListTestGridSessionArtifactsRequest =
  typeof ListTestGridSessionArtifactsRequestSchema.infer

export const TestGridSessionsSchema = type(TestGridSessionSchema).array()

export type TestGridSessions = typeof TestGridSessionsSchema.infer

export const ListTestGridSessionsResultSchema = type({
  'testGridSessions?': type(TestGridSessionsSchema).and(
    type('unknown').describe(
      'The sessions that match the criteria in a <a>ListTestGridSessionsRequest</a>. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListTestGridSessionsResult = typeof ListTestGridSessionsResultSchema.infer

export const ListTestGridSessionsRequestSchema = type({
  projectArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe('ARN of a <a>TestGridProject</a>.'),
  ),
  'status?': type(TestGridSessionStatusSchema).and(
    type('unknown').describe('Return only sessions in this state.'),
  ),
  'creationTimeAfter?': type(DateTimeSchema).and(
    type('unknown').describe('Return only sessions created after this time.'),
  ),
  'creationTimeBefore?': type(DateTimeSchema).and(
    type('unknown').describe('Return only sessions created before this time.'),
  ),
  'endTimeAfter?': type(DateTimeSchema).and(
    type('unknown').describe('Return only sessions that ended after this time.'),
  ),
  'endTimeBefore?': type(DateTimeSchema).and(
    type('unknown').describe('Return only sessions that ended before this time.'),
  ),
  'maxResult?': type(MaxPageSizeSchema).and(
    type('unknown').describe('Return only this many results at a time.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListTestGridSessionsRequest = typeof ListTestGridSessionsRequestSchema.infer

export const TestsSchema = type(TestSchema).array()

export type Tests = typeof TestsSchema.infer

export const ListTestsResultSchema = type({
  'tests?': type(TestsSchema).and(type('unknown').describe('Information about the tests.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list tests request.')

export type ListTestsResult = typeof ListTestsResultSchema.infer

export const ListTestsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe("The test suite's Amazon Resource Name (ARN)."),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list tests operation.')

export type ListTestsRequest = typeof ListTestsRequestSchema.infer

export const ProblemDetailSchema = type({
  'arn?': type(AmazonResourceNameSchema).and(type('unknown').describe("The problem detail's ARN.")),
  'name?': type(NameSchema).and(type('unknown').describe("The problem detail's name.")),
}).describe('Information about a problem detail.')

export type ProblemDetail = typeof ProblemDetailSchema.infer

export const ProblemSchema = type({
  'run?': type(ProblemDetailSchema).and(
    type('unknown').describe('Information about the associated run.'),
  ),
  'job?': type(ProblemDetailSchema).and(
    type('unknown').describe('Information about the associated job.'),
  ),
  'suite?': type(ProblemDetailSchema).and(
    type('unknown').describe('Information about the associated suite.'),
  ),
  'test?': type(ProblemDetailSchema).and(
    type('unknown').describe('Information about the associated test.'),
  ),
  'device?': type(DeviceSchema).and(
    type('unknown').describe('Information about the associated device.'),
  ),
  'result?': type(ExecutionResultSchema).and(
    type('unknown').describe(
      "<p>The problem's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
    ),
  ),
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the problem's result."),
  ),
}).describe('Represents a specific warning or failure.')

export type Problem = typeof ProblemSchema.infer

export const ProblemsSchema = type(ProblemSchema).array()

export type Problems = typeof ProblemsSchema.infer

export const UniqueProblemSchema = type({
  'message?': type(MessageSchema).and(
    type('unknown').describe("A message about the unique problems' result."),
  ),
  'problems?': type(ProblemsSchema).and(
    type('unknown').describe('Information about the problems.'),
  ),
}).describe('A collection of one or more problems, grouped by their result.')

export type UniqueProblem = typeof UniqueProblemSchema.infer

export const UniqueProblemsSchema = type(UniqueProblemSchema).array()

export type UniqueProblems = typeof UniqueProblemsSchema.infer

export const UniqueProblemsByExecutionResultMapSchema = type({ '[string]': UniqueProblemsSchema })

export type UniqueProblemsByExecutionResultMap =
  typeof UniqueProblemsByExecutionResultMapSchema.infer

export const ListUniqueProblemsResultSchema = type({
  'uniqueProblems?': type(UniqueProblemsByExecutionResultMapSchema).and(
    type('unknown').describe(
      '<p>Information about the unique problems.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list unique problems request.')

export type ListUniqueProblemsResult = typeof ListUniqueProblemsResultSchema.infer

export const ListUniqueProblemsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(type('unknown').describe("The unique problems' ARNs.")),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list unique problems operation.')

export type ListUniqueProblemsRequest = typeof ListUniqueProblemsRequestSchema.infer

export const UploadsSchema = type(UploadSchema).array()

export type Uploads = typeof UploadsSchema.infer

export const ListUploadsResultSchema = type({
  'uploads?': type(UploadsSchema).and(type('unknown').describe('Information about the uploads.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
    ),
  ),
}).describe('Represents the result of a list uploads request.')

export type ListUploadsResult = typeof ListUploadsResultSchema.infer

export const ListUploadsRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project for which you want to list uploads.',
    ),
  ),
  'type?': type(UploadTypeSchema).and(
    type('unknown').describe(
      '<p>The type of upload.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p> APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
}).describe('Represents a request to the list uploads operation.')

export type ListUploadsRequest = typeof ListUploadsRequestSchema.infer

export const VPCEConfigurationsSchema = type(VPCEConfigurationSchema).array()

export type VPCEConfigurations = typeof VPCEConfigurationsSchema.infer

export const ListVPCEConfigurationsResultSchema = type({
  'vpceConfigurations?': type(VPCEConfigurationsSchema).and(
    type('unknown').describe(
      'An array of <code>VPCEConfiguration</code> objects that contain information about your VPC endpoint configuration.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListVPCEConfigurationsResult = typeof ListVPCEConfigurationsResultSchema.infer

export const ListVPCEConfigurationsRequestSchema = type({
  'maxResults?': type(IntegerSchema).and(
    type('unknown').describe(
      'An integer that specifies the maximum number of items you want to return in the API response.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
    ),
  ),
})

export type ListVPCEConfigurationsRequest = typeof ListVPCEConfigurationsRequestSchema.infer

export const PurchaseOfferingResultSchema = type({
  'offeringTransaction?': type(OfferingTransactionSchema).and(
    type('unknown').describe('Represents the offering transaction for the purchase result.'),
  ),
}).describe('The result of the purchase offering (for example, success or failure).')

export type PurchaseOfferingResult = typeof PurchaseOfferingResultSchema.infer

export const PurchaseOfferingRequestSchema = type({
  offeringId: type(OfferingIdentifierSchema).and(
    type('unknown').describe('The ID of the offering.'),
  ),
  quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of device slots to purchase in an offering request.'),
  ),
  'offeringPromotionId?': type(OfferingPromotionIdentifierSchema).and(
    type('unknown').describe('The ID of the offering promotion to be applied to the purchase.'),
  ),
}).describe('Represents a request for a purchase offering.')

export type PurchaseOfferingRequest = typeof PurchaseOfferingRequestSchema.infer

export const RenewOfferingResultSchema = type({
  'offeringTransaction?': type(OfferingTransactionSchema).and(
    type('unknown').describe('Represents the status of the offering transaction for the renewal.'),
  ),
}).describe('The result of a renewal offering.')

export type RenewOfferingResult = typeof RenewOfferingResultSchema.infer

export const RenewOfferingRequestSchema = type({
  offeringId: type(OfferingIdentifierSchema).and(
    type('unknown').describe('The ID of a request to renew an offering.'),
  ),
  quantity: type(IntegerSchema).and(
    type('unknown').describe('The quantity requested in an offering renewal.'),
  ),
}).describe('A request that represents an offering renewal.')

export type RenewOfferingRequest = typeof RenewOfferingRequestSchema.infer

export const ScheduleRunResultSchema = type({
  'run?': type(RunSchema).and(type('unknown').describe('Information about the scheduled run.')),
}).describe('Represents the result of a schedule run request.')

export type ScheduleRunResult = typeof ScheduleRunResultSchema.infer

export const DeviceSelectionConfigurationSchema = type({
  filters: type(DeviceFiltersSchema).and(
    type('unknown').describe(
      '<p>Used to dynamically select a set of devices for a test run. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p> <b>Attribute</b> </p> <p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p> <b>Operator</b> </p> <p>The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p> <b>Values</b> </p> <p>An array of one or more filter values.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul> </li> </ul>',
    ),
  ),
  maxDevices: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of devices to be included in a test run.'),
  ),
}).describe(
  'Represents the device filters used in a test run and the maximum number of devices to be included in the run. It is passed in as the <code>deviceSelectionConfiguration</code> request parameter in <a>ScheduleRun</a>.',
)

export type DeviceSelectionConfiguration = typeof DeviceSelectionConfigurationSchema.infer

export const AccountsCleanupSchema = type('boolean')

export type AccountsCleanup = typeof AccountsCleanupSchema.infer

export const AppPackagesCleanupSchema = type('boolean')

export type AppPackagesCleanup = typeof AppPackagesCleanupSchema.infer

export const ExecutionConfigurationSchema = type({
  'jobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe('The number of minutes a test run executes before it times out.'),
  ),
  'accountsCleanup?': type(AccountsCleanupSchema).and(
    type('unknown').describe(
      'True if account cleanup is enabled at the beginning of the test. Otherwise, false.',
    ),
  ),
  'appPackagesCleanup?': type(AppPackagesCleanupSchema).and(
    type('unknown').describe(
      'True if app package cleanup is enabled at the beginning of the test. Otherwise, false.',
    ),
  ),
  'videoCapture?': type(VideoCaptureSchema).and(
    type('unknown').describe(
      'Set to true to enable video capture. Otherwise, set to false. The default is true.',
    ),
  ),
  'skipAppResign?': type(SkipAppResignSchema).and(
    type('unknown').describe(
      '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
    ),
  ),
}).describe(
  'Represents configuration information about a test run, such as the execution timeout (in minutes).',
)

export type ExecutionConfiguration = typeof ExecutionConfigurationSchema.infer

export const ScheduleRunRequestSchema = type({
  projectArn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the project for the run to be scheduled.'),
  ),
  'appArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of an application package to run tests against, created with <a>CreateUpload</a>. See <a>ListUploads</a>.',
    ),
  ),
  'devicePoolArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The ARN of the device pool for the run to be scheduled.'),
  ),
  'deviceSelectionConfiguration?': type(DeviceSelectionConfigurationSchema).and(
    type('unknown').describe(
      '<p>The filter criteria used to dynamically select a set of devices for a test run and the maximum number of devices to be included in the run.</p> <p>Either <b> <code>devicePoolArn</code> </b> or <b> <code>deviceSelectionConfiguration</code> </b> is required in a request.</p>',
    ),
  ),
  'name?': type(NameSchema).and(type('unknown').describe('The name for the run to be scheduled.')),
  test: type(ScheduleRunTestSchema).and(
    type('unknown').describe('Information about the test for the run to be scheduled.'),
  ),
  'configuration?': type(ScheduleRunConfigurationSchema).and(
    type('unknown').describe('Information about the settings for the run to be scheduled.'),
  ),
  'executionConfiguration?': type(ExecutionConfigurationSchema).and(
    type('unknown').describe(
      'Specifies configuration information about a test run, such as the execution timeout (in minutes).',
    ),
  ),
}).describe('Represents a request to the schedule run operation.')

export type ScheduleRunRequest = typeof ScheduleRunRequestSchema.infer

export const IdempotencyExceptionSchema = type('unknown')

export type IdempotencyException = typeof IdempotencyExceptionSchema.infer

export const StopJobResultSchema = type({
  'job?': type(JobSchema).and(type('unknown').describe('The job that was stopped.')),
})

export type StopJobResult = typeof StopJobResultSchema.infer

export const StopJobRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Represents the Amazon Resource Name (ARN) of the Device Farm job to stop.',
    ),
  ),
})

export type StopJobRequest = typeof StopJobRequestSchema.infer

export const StopRemoteAccessSessionResultSchema = type({
  'remoteAccessSession?': type(RemoteAccessSessionSchema).and(
    type('unknown').describe(
      'A container that represents the metadata from the service about the remote access session you are stopping.',
    ),
  ),
}).describe(
  'Represents the response from the server that describes the remote access session when AWS Device Farm stops the session.',
)

export type StopRemoteAccessSessionResult = typeof StopRemoteAccessSessionResultSchema.infer

export const StopRemoteAccessSessionRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the remote access session to stop.',
    ),
  ),
}).describe('Represents the request to stop the remote access session.')

export type StopRemoteAccessSessionRequest = typeof StopRemoteAccessSessionRequestSchema.infer

export const StopRunResultSchema = type({
  'run?': type(RunSchema).and(type('unknown').describe('The run that was stopped.')),
}).describe('Represents the results of your stop run attempt.')

export type StopRunResult = typeof StopRunResultSchema.infer

export const StopRunRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Represents the Amazon Resource Name (ARN) of the Device Farm run to stop.',
    ),
  ),
}).describe('Represents the request to stop a specific run.')

export type StopRunRequest = typeof StopRunRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource or resources to which to add tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const TagPolicyExceptionSchema = type('unknown')

export type TagPolicyException = typeof TagPolicyExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('unknown[] <= 150'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(DeviceFarmArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource or resources from which to delete tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The keys of the tags to be removed.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDeviceInstanceResultSchema = type({
  'deviceInstance?': type(DeviceInstanceSchema).and(
    type('unknown').describe('An object that contains information about your device instance.'),
  ),
})

export type UpdateDeviceInstanceResult = typeof UpdateDeviceInstanceResultSchema.infer

export const UpdateDeviceInstanceRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the device instance.'),
  ),
  'profileArn?': type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The ARN of the profile that you want to associate with the device instance.',
    ),
  ),
  'labels?': type(InstanceLabelsSchema).and(
    type('unknown').describe(
      'An array of strings that you want to associate with the device instance.',
    ),
  ),
})

export type UpdateDeviceInstanceRequest = typeof UpdateDeviceInstanceRequestSchema.infer

export const UpdateDevicePoolResultSchema = type({
  'devicePool?': type(DevicePoolSchema).and(
    type('unknown').describe('The device pool you just updated.'),
  ),
}).describe('Represents the result of an update device pool request.')

export type UpdateDevicePoolResult = typeof UpdateDevicePoolResultSchema.infer

export const UpdateDevicePoolRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Device Farm device pool to update.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('A string that represents the name of the device pool to update.'),
  ),
  'description?': type(MessageSchema).and(
    type('unknown').describe('A description of the device pool to update.'),
  ),
  'rules?': type(RulesSchema).and(
    type('unknown').describe(
      'Represents the rules to modify for the device pool. Updating rules is optional. If you update rules for your request, the update replaces the existing rules.',
    ),
  ),
  'maxDevices?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and that meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p> <p>If you use this parameter in your request, you cannot use the <code>clearMaxDevices</code> parameter in the same request.</p>',
    ),
  ),
  'clearMaxDevices?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Sets whether the <code>maxDevices</code> parameter applies to your device pool. If you set this parameter to <code>true</code>, the <code>maxDevices</code> parameter does not apply, and Device Farm does not limit the number of devices that it adds to your device pool. In this case, Device Farm adds all available devices that meet the criteria specified in the <code>rules</code> parameter.</p> <p>If you use this parameter in your request, you cannot use the <code>maxDevices</code> parameter in the same request.</p>',
    ),
  ),
}).describe('Represents a request to the update device pool operation.')

export type UpdateDevicePoolRequest = typeof UpdateDevicePoolRequestSchema.infer

export const UpdateInstanceProfileResultSchema = type({
  'instanceProfile?': type(InstanceProfileSchema).and(
    type('unknown').describe('An object that contains information about your instance profile.'),
  ),
})

export type UpdateInstanceProfileResult = typeof UpdateInstanceProfileResultSchema.infer

export const UpdateInstanceProfileRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the instance profile.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('The updated name for your instance profile.'),
  ),
  'description?': type(MessageSchema).and(
    type('unknown').describe('The updated description for your instance profile.'),
  ),
  'packageCleanup?': type(BooleanSchema).and(
    type('unknown').describe(
      'The updated choice for whether you want to specify package cleanup. The default value is <code>false</code> for private devices.',
    ),
  ),
  'excludeAppPackagesFromCleanup?': type(PackageIdsSchema).and(
    type('unknown').describe(
      '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run is over.</p> <p>The list of packages is only considered if you set <code>packageCleanup</code> to <code>true</code>.</p>',
    ),
  ),
  'rebootAfterUse?': type(BooleanSchema).and(
    type('unknown').describe(
      'The updated choice for whether you want to reboot the device after use. The default value is <code>true</code>.',
    ),
  ),
})

export type UpdateInstanceProfileRequest = typeof UpdateInstanceProfileRequestSchema.infer

export const UpdateNetworkProfileResultSchema = type({
  'networkProfile?': type(NetworkProfileSchema).and(
    type('unknown').describe('A list of the available network profiles.'),
  ),
})

export type UpdateNetworkProfileResult = typeof UpdateNetworkProfileResultSchema.infer

export const UpdateNetworkProfileRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the project for which you want to update network profile settings.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the network profile about which you are returning information.',
    ),
  ),
  'description?': type(MessageSchema).and(
    type('unknown').describe(
      'The description of the network profile about which you are returning information.',
    ),
  ),
  'type?': type(NetworkProfileTypeSchema).and(
    type('unknown').describe(
      'The type of network profile to return information about. Valid values are listed here.',
    ),
  ),
  'uplinkBandwidthBits?': type(LongSchema).and(
    type('unknown').describe(
      'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
    ),
  ),
  'downlinkBandwidthBits?': type(LongSchema).and(
    type('unknown').describe(
      'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
    ),
  ),
  'uplinkDelayMs?': type(LongSchema).and(
    type('unknown').describe(
      'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'downlinkDelayMs?': type(LongSchema).and(
    type('unknown').describe(
      'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'uplinkJitterMs?': type(LongSchema).and(
    type('unknown').describe(
      'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'downlinkJitterMs?': type(LongSchema).and(
    type('unknown').describe(
      'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
    ),
  ),
  'uplinkLossPercent?': type(PercentIntegerSchema).and(
    type('unknown').describe(
      'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
    ),
  ),
  'downlinkLossPercent?': type(PercentIntegerSchema).and(
    type('unknown').describe(
      'Proportion of received packets that fail to arrive from 0 to 100 percent.',
    ),
  ),
})

export type UpdateNetworkProfileRequest = typeof UpdateNetworkProfileRequestSchema.infer

export const UpdateProjectResultSchema = type({
  'project?': type(ProjectSchema).and(type('unknown').describe('The project to update.')),
}).describe('Represents the result of an update project request.')

export type UpdateProjectResult = typeof UpdateProjectResultSchema.infer

export const UpdateProjectRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project whose name to update.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'A string that represents the new name of the project that you are updating.',
    ),
  ),
  'defaultJobTimeoutMinutes?': type(JobTimeoutMinutesSchema).and(
    type('unknown').describe(
      'The number of minutes a test run in the project executes before it times out.',
    ),
  ),
  'vpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
}).describe('Represents a request to the update project operation.')

export type UpdateProjectRequest = typeof UpdateProjectRequestSchema.infer

export const UpdateTestGridProjectResultSchema = type({
  'testGridProject?': type(TestGridProjectSchema).and(
    type('unknown').describe('The project, including updated information.'),
  ),
})

export type UpdateTestGridProjectResult = typeof UpdateTestGridProjectResultSchema.infer

export const UpdateTestGridProjectRequestSchema = type({
  projectArn: type(DeviceFarmArnSchema).and(
    type('unknown').describe('ARN of the project to update.'),
  ),
  'name?': type(ResourceNameSchema).and(
    type('unknown').describe('Human-readable name for the project.'),
  ),
  'description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Human-readable description for the project.'),
  ),
  'vpcConfig?': type(TestGridVpcConfigSchema).and(
    type('unknown').describe('The VPC security groups and subnets that are attached to a project.'),
  ),
})

export type UpdateTestGridProjectRequest = typeof UpdateTestGridProjectRequestSchema.infer

export const UpdateUploadResultSchema = type({
  'upload?': type(UploadSchema).and(
    type('unknown').describe('A test spec uploaded to Device Farm.'),
  ),
})

export type UpdateUploadResult = typeof UpdateUploadResultSchema.infer

export const UpdateUploadRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the uploaded test spec.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      "The upload's test spec file name. The name must not contain any forward slashes (/). The test spec file name must end with the <code>.yaml</code> or <code>.yml</code> file extension.",
    ),
  ),
  'contentType?': type(ContentTypeSchema).and(
    type('unknown').describe(
      "The upload's content type (for example, <code>application/x-yaml</code>).",
    ),
  ),
  'editContent?': type(BooleanSchema).and(
    type('unknown').describe(
      'Set to true if the YAML file has changed and must be updated. Otherwise, set to false.',
    ),
  ),
})

export type UpdateUploadRequest = typeof UpdateUploadRequestSchema.infer

export const UpdateVPCEConfigurationResultSchema = type({
  'vpceConfiguration?': type(VPCEConfigurationSchema).and(
    type('unknown').describe(
      'An object that contains information about your VPC endpoint configuration.',
    ),
  ),
})

export type UpdateVPCEConfigurationResult = typeof UpdateVPCEConfigurationResultSchema.infer

export const UpdateVPCEConfigurationRequestSchema = type({
  arn: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to update.',
    ),
  ),
  'vpceConfigurationName?': type(VPCEConfigurationNameSchema).and(
    type('unknown').describe(
      'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
    ),
  ),
  'vpceServiceName?': type(VPCEServiceNameSchema).and(
    type('unknown').describe(
      'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
    ),
  ),
  'serviceDnsName?': type(ServiceDnsNameSchema).and(
    type('unknown').describe(
      'The DNS (domain) name used to connect to your private service in your VPC. The DNS name must not already be in use on the internet.',
    ),
  ),
  'vpceConfigurationDescription?': type(VPCEConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'An optional description that provides details about your VPC endpoint configuration.',
    ),
  ),
})

export type UpdateVPCEConfigurationRequest = typeof UpdateVPCEConfigurationRequestSchema.infer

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

export const postXAmzTargetDeviceFarm20150623CreateDevicePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateDevicePool'",
    })['~standard'],
  },
  json: { '~standard': CreateDevicePoolRequestSchema['~standard'] },
  response: { '~standard': CreateDevicePoolResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateInstanceProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateInstanceProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateInstanceProfileRequestSchema['~standard'] },
  response: { '~standard': CreateInstanceProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': CreateNetworkProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateProject'",
    })['~standard'],
  },
  json: { '~standard': CreateProjectRequestSchema['~standard'] },
  response: { '~standard': CreateProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateRemoteAccessSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateRemoteAccessSession'",
    })['~standard'],
  },
  json: { '~standard': CreateRemoteAccessSessionRequestSchema['~standard'] },
  response: { '~standard': CreateRemoteAccessSessionResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateTestGridProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateTestGridProject'",
    })['~standard'],
  },
  json: { '~standard': CreateTestGridProjectRequestSchema['~standard'] },
  response: { '~standard': CreateTestGridProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateTestGridUrlHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateTestGridUrl'",
    })['~standard'],
  },
  json: { '~standard': CreateTestGridUrlRequestSchema['~standard'] },
  response: { '~standard': CreateTestGridUrlResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateUploadHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateUpload'",
    })['~standard'],
  },
  json: { '~standard': CreateUploadRequestSchema['~standard'] },
  response: { '~standard': CreateUploadResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623CreateVPCEConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateVPCEConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateVPCEConfigurationRequestSchema['~standard'] },
  response: { '~standard': CreateVPCEConfigurationResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteDevicePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteDevicePool'",
    })['~standard'],
  },
  json: { '~standard': DeleteDevicePoolRequestSchema['~standard'] },
  response: { '~standard': DeleteDevicePoolResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteInstanceProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteInstanceProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteInstanceProfileRequestSchema['~standard'] },
  response: { '~standard': DeleteInstanceProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': DeleteNetworkProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteProject'",
    })['~standard'],
  },
  json: { '~standard': DeleteProjectRequestSchema['~standard'] },
  response: { '~standard': DeleteProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteRemoteAccessSession'",
    })['~standard'],
  },
  json: { '~standard': DeleteRemoteAccessSessionRequestSchema['~standard'] },
  response: { '~standard': DeleteRemoteAccessSessionResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteRunHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteRun'",
    })['~standard'],
  },
  json: { '~standard': DeleteRunRequestSchema['~standard'] },
  response: { '~standard': DeleteRunResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteTestGridProject'",
    })['~standard'],
  },
  json: { '~standard': DeleteTestGridProjectRequestSchema['~standard'] },
  response: { '~standard': DeleteTestGridProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteUploadHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteUpload'",
    })['~standard'],
  },
  json: { '~standard': DeleteUploadRequestSchema['~standard'] },
  response: { '~standard': DeleteUploadResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623DeleteVPCEConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.DeleteVPCEConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteVPCEConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteVPCEConfigurationResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetAccountSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetAccountSettings'",
    })['~standard'],
  },
  json: { '~standard': GetAccountSettingsRequestSchema['~standard'] },
  response: { '~standard': GetAccountSettingsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetDevice'",
    })['~standard'],
  },
  json: { '~standard': GetDeviceRequestSchema['~standard'] },
  response: { '~standard': GetDeviceResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetDeviceInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetDeviceInstance'",
    })['~standard'],
  },
  json: { '~standard': GetDeviceInstanceRequestSchema['~standard'] },
  response: { '~standard': GetDeviceInstanceResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetDevicePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetDevicePool'",
    })['~standard'],
  },
  json: { '~standard': GetDevicePoolRequestSchema['~standard'] },
  response: { '~standard': GetDevicePoolResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibilityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetDevicePoolCompatibility'",
    })['~standard'],
  },
  json: { '~standard': GetDevicePoolCompatibilityRequestSchema['~standard'] },
  response: { '~standard': GetDevicePoolCompatibilityResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetInstanceProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetInstanceProfile'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceProfileRequestSchema['~standard'] },
  response: { '~standard': GetInstanceProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetJob'",
    })['~standard'],
  },
  json: { '~standard': GetJobRequestSchema['~standard'] },
  response: { '~standard': GetJobResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': GetNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': GetNetworkProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetOfferingStatusHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetOfferingStatus'",
    })['~standard'],
  },
  json: { '~standard': GetOfferingStatusRequestSchema['~standard'] },
  response: { '~standard': GetOfferingStatusResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetProject'",
    })['~standard'],
  },
  json: { '~standard': GetProjectRequestSchema['~standard'] },
  response: { '~standard': GetProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetRemoteAccessSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetRemoteAccessSession'",
    })['~standard'],
  },
  json: { '~standard': GetRemoteAccessSessionRequestSchema['~standard'] },
  response: { '~standard': GetRemoteAccessSessionResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetRunHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetRun'",
    })['~standard'],
  },
  json: { '~standard': GetRunRequestSchema['~standard'] },
  response: { '~standard': GetRunResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetSuiteHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetSuite'",
    })['~standard'],
  },
  json: { '~standard': GetSuiteRequestSchema['~standard'] },
  response: { '~standard': GetSuiteResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetTestHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetTest'",
    })['~standard'],
  },
  json: { '~standard': GetTestRequestSchema['~standard'] },
  response: { '~standard': GetTestResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetTestGridProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetTestGridProject'",
    })['~standard'],
  },
  json: { '~standard': GetTestGridProjectRequestSchema['~standard'] },
  response: { '~standard': GetTestGridProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetTestGridSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetTestGridSession'",
    })['~standard'],
  },
  json: { '~standard': GetTestGridSessionRequestSchema['~standard'] },
  response: { '~standard': GetTestGridSessionResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetUploadHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetUpload'",
    })['~standard'],
  },
  json: { '~standard': GetUploadRequestSchema['~standard'] },
  response: { '~standard': GetUploadResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623GetVPCEConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.GetVPCEConfiguration'",
    })['~standard'],
  },
  json: { '~standard': GetVPCEConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetVPCEConfigurationResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.InstallToRemoteAccessSession'",
    })['~standard'],
  },
  json: { '~standard': InstallToRemoteAccessSessionRequestSchema['~standard'] },
  response: { '~standard': InstallToRemoteAccessSessionResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListArtifactsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListArtifacts'",
    })['~standard'],
  },
  json: { '~standard': ListArtifactsRequestSchema['~standard'] },
  response: { '~standard': ListArtifactsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListDeviceInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListDeviceInstances'",
    })['~standard'],
  },
  json: { '~standard': ListDeviceInstancesRequestSchema['~standard'] },
  response: { '~standard': ListDeviceInstancesResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListDevicePoolsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListDevicePools'",
    })['~standard'],
  },
  json: { '~standard': ListDevicePoolsRequestSchema['~standard'] },
  response: { '~standard': ListDevicePoolsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListDevicesHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListDevices'",
    })['~standard'],
  },
  json: { '~standard': ListDevicesRequestSchema['~standard'] },
  response: { '~standard': ListDevicesResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListInstanceProfilesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListInstanceProfiles'",
    })['~standard'],
  },
  json: { '~standard': ListInstanceProfilesRequestSchema['~standard'] },
  response: { '~standard': ListInstanceProfilesResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListJobsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListJobs'",
    })['~standard'],
  },
  json: { '~standard': ListJobsRequestSchema['~standard'] },
  response: { '~standard': ListJobsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListNetworkProfilesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListNetworkProfiles'",
    })['~standard'],
  },
  json: { '~standard': ListNetworkProfilesRequestSchema['~standard'] },
  response: { '~standard': ListNetworkProfilesResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListOfferingPromotionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListOfferingPromotions'",
    })['~standard'],
  },
  json: { '~standard': ListOfferingPromotionsRequestSchema['~standard'] },
  response: { '~standard': ListOfferingPromotionsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListOfferingTransactionsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListOfferingTransactions'",
    })['~standard'],
  },
  json: { '~standard': ListOfferingTransactionsRequestSchema['~standard'] },
  response: { '~standard': ListOfferingTransactionsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListOfferingsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListOfferings'",
    })['~standard'],
  },
  json: { '~standard': ListOfferingsRequestSchema['~standard'] },
  response: { '~standard': ListOfferingsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListProjectsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListProjects'",
    })['~standard'],
  },
  json: { '~standard': ListProjectsRequestSchema['~standard'] },
  response: { '~standard': ListProjectsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListRemoteAccessSessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListRemoteAccessSessions'",
    })['~standard'],
  },
  json: { '~standard': ListRemoteAccessSessionsRequestSchema['~standard'] },
  response: { '~standard': ListRemoteAccessSessionsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListRunsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListRuns'",
    })['~standard'],
  },
  json: { '~standard': ListRunsRequestSchema['~standard'] },
  response: { '~standard': ListRunsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListSamplesHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListSamples'",
    })['~standard'],
  },
  json: { '~standard': ListSamplesRequestSchema['~standard'] },
  response: { '~standard': ListSamplesResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListSuitesHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListSuites'",
    })['~standard'],
  },
  json: { '~standard': ListSuitesRequestSchema['~standard'] },
  response: { '~standard': ListSuitesResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListTestGridProjectsHandler = defineHandler({
  query: { '~standard': type({ 'maxResult?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListTestGridProjects'",
    })['~standard'],
  },
  json: { '~standard': ListTestGridProjectsRequestSchema['~standard'] },
  response: { '~standard': ListTestGridProjectsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionActionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResult?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListTestGridSessionActions'",
    })['~standard'],
  },
  json: { '~standard': ListTestGridSessionActionsRequestSchema['~standard'] },
  response: { '~standard': ListTestGridSessionActionsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler = defineHandler({
  query: { '~standard': type({ 'maxResult?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListTestGridSessionArtifacts'",
    })['~standard'],
  },
  json: { '~standard': ListTestGridSessionArtifactsRequestSchema['~standard'] },
  response: { '~standard': ListTestGridSessionArtifactsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListTestGridSessionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResult?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListTestGridSessions'",
    })['~standard'],
  },
  json: { '~standard': ListTestGridSessionsRequestSchema['~standard'] },
  response: { '~standard': ListTestGridSessionsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListTestsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListTests'",
    })['~standard'],
  },
  json: { '~standard': ListTestsRequestSchema['~standard'] },
  response: { '~standard': ListTestsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListUniqueProblemsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListUniqueProblems'",
    })['~standard'],
  },
  json: { '~standard': ListUniqueProblemsRequestSchema['~standard'] },
  response: { '~standard': ListUniqueProblemsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListUploadsHandler = defineHandler({
  query: { '~standard': type({ 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListUploads'",
    })['~standard'],
  },
  json: { '~standard': ListUploadsRequestSchema['~standard'] },
  response: { '~standard': ListUploadsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ListVPCEConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ListVPCEConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListVPCEConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListVPCEConfigurationsResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623PurchaseOfferingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.PurchaseOffering'",
    })['~standard'],
  },
  json: { '~standard': PurchaseOfferingRequestSchema['~standard'] },
  response: { '~standard': PurchaseOfferingResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623RenewOfferingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.RenewOffering'",
    })['~standard'],
  },
  json: { '~standard': RenewOfferingRequestSchema['~standard'] },
  response: { '~standard': RenewOfferingResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623ScheduleRunHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.ScheduleRun'",
    })['~standard'],
  },
  json: { '~standard': ScheduleRunRequestSchema['~standard'] },
  response: { '~standard': ScheduleRunResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623StopJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.StopJob'",
    })['~standard'],
  },
  json: { '~standard': StopJobRequestSchema['~standard'] },
  response: { '~standard': StopJobResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623StopRemoteAccessSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.StopRemoteAccessSession'",
    })['~standard'],
  },
  json: { '~standard': StopRemoteAccessSessionRequestSchema['~standard'] },
  response: { '~standard': StopRemoteAccessSessionResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623StopRunHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.StopRun'",
    })['~standard'],
  },
  json: { '~standard': StopRunRequestSchema['~standard'] },
  response: { '~standard': StopRunResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateDeviceInstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateDeviceInstance'",
    })['~standard'],
  },
  json: { '~standard': UpdateDeviceInstanceRequestSchema['~standard'] },
  response: { '~standard': UpdateDeviceInstanceResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateDevicePoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateDevicePool'",
    })['~standard'],
  },
  json: { '~standard': UpdateDevicePoolRequestSchema['~standard'] },
  response: { '~standard': UpdateDevicePoolResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateInstanceProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateInstanceProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateInstanceProfileRequestSchema['~standard'] },
  response: { '~standard': UpdateInstanceProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateNetworkProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateNetworkProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateNetworkProfileRequestSchema['~standard'] },
  response: { '~standard': UpdateNetworkProfileResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateProject'",
    })['~standard'],
  },
  json: { '~standard': UpdateProjectRequestSchema['~standard'] },
  response: { '~standard': UpdateProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateTestGridProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateTestGridProject'",
    })['~standard'],
  },
  json: { '~standard': UpdateTestGridProjectRequestSchema['~standard'] },
  response: { '~standard': UpdateTestGridProjectResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateUploadHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateUpload'",
    })['~standard'],
  },
  json: { '~standard': UpdateUploadRequestSchema['~standard'] },
  response: { '~standard': UpdateUploadResultSchema['~standard'] },
})

export const postXAmzTargetDeviceFarm20150623UpdateVPCEConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.UpdateVPCEConfiguration'",
    })['~standard'],
  },
  json: { '~standard': UpdateVPCEConfigurationRequestSchema['~standard'] },
  response: { '~standard': UpdateVPCEConfigurationResultSchema['~standard'] },
})
