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

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  pattern: '^arn:.+',
  minLength: 32,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 0, maxLength: 256 })

export type Name = Static<typeof NameSchema>

export const MessageSchema = Type.String({ ref: 'Message', minLength: 0, maxLength: 16384 })

export type Message = Static<typeof MessageSchema>

export const DevicePoolTypeSchema = Type.Union([Type.Literal('CURATED'), Type.Literal('PRIVATE')], {
  ref: 'DevicePoolType',
})

export type DevicePoolType = Static<typeof DevicePoolTypeSchema>

export const DeviceAttributeSchema = Type.Union(
  [
    Type.Literal('ARN'),
    Type.Literal('PLATFORM'),
    Type.Literal('FORM_FACTOR'),
    Type.Literal('MANUFACTURER'),
    Type.Literal('REMOTE_ACCESS_ENABLED'),
    Type.Literal('REMOTE_DEBUG_ENABLED'),
    Type.Literal('APPIUM_VERSION'),
    Type.Literal('INSTANCE_ARN'),
    Type.Literal('INSTANCE_LABELS'),
    Type.Literal('FLEET_TYPE'),
    Type.Literal('OS_VERSION'),
    Type.Literal('MODEL'),
    Type.Literal('AVAILABILITY'),
  ],
  { ref: 'DeviceAttribute' },
)

export type DeviceAttribute = Static<typeof DeviceAttributeSchema>

export const RuleOperatorSchema = Type.Union(
  [
    Type.Literal('EQUALS'),
    Type.Literal('LESS_THAN'),
    Type.Literal('LESS_THAN_OR_EQUALS'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('GREATER_THAN_OR_EQUALS'),
    Type.Literal('IN'),
    Type.Literal('NOT_IN'),
    Type.Literal('CONTAINS'),
  ],
  { ref: 'RuleOperator' },
)

export type RuleOperator = Static<typeof RuleOperatorSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const RuleSchema = Type.Object(
  {
    attribute: Type.Optional(
      Type.Intersect([
        DeviceAttributeSchema,
        Type.Any({
          description:
            '<p>The rule\'s stringified attribute. For example, specify the value as <code>"\\"abc\\""</code>.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>APPIUM_VERSION</dt> <dd> <p>The Appium version for the test.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model, such as Apple iPad Air 2 or Google Pixel.</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> </dl>',
        }),
      ]),
    ),
    operator: Type.Optional(
      Type.Intersect([
        RuleOperatorSchema,
        Type.Any({
          description:
            "Specifies how Device Farm compares the rule's attribute to the value. For the operators that are supported by each attribute, see the attribute descriptions.",
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The rule's value." })]),
    ),
  },
  { ref: 'Rule', description: 'Represents a condition for a device pool.' },
)

export type Rule = Static<typeof RuleSchema>

export const RulesSchema = Type.Array(RuleSchema, { ref: 'Rules' })

export type Rules = Static<typeof RulesSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DevicePoolSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: "The device pool's ARN." }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The device pool's name." })]),
    ),
    description: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: "The device pool's description." })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DevicePoolTypeSchema,
        Type.Any({
          description:
            "<p>The device pool's type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
        }),
      ]),
    ),
    rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({ description: "Information about the device pool's rules." }),
      ]),
    ),
    maxDevices: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DevicePool', description: 'Represents a collection of device types.' },
)

export type DevicePool = Static<typeof DevicePoolSchema>

export const CreateDevicePoolResultSchema = Type.Object(
  {
    devicePool: Type.Optional(
      Type.Intersect([
        DevicePoolSchema,
        Type.Any({ description: 'The newly created device pool.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDevicePoolResult',
    description: 'Represents the result of a create device pool request.',
    examples: [{ devicePool: {} }],
  },
)

export type CreateDevicePoolResult = Static<typeof CreateDevicePoolResultSchema>

export const CreateDevicePoolRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the project for the device pool.' }),
    ]),
    name: Type.Intersect([NameSchema, Type.Any({ description: "The device pool's name." })]),
    description: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: "The device pool's description." })]),
    ),
    rules: Type.Intersect([RulesSchema, Type.Any({ description: "The device pool's rules." })]),
    maxDevices: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDevicePoolRequest',
    description: 'Represents a request to the create device pool operation.',
  },
)

export type CreateDevicePoolRequest = Static<typeof CreateDevicePoolRequestSchema>

export const ArgumentExceptionSchema = Type.Any({ ref: 'ArgumentException' })

export type ArgumentException = Static<typeof ArgumentExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ServiceAccountExceptionSchema = Type.Any({ ref: 'ServiceAccountException' })

export type ServiceAccountException = Static<typeof ServiceAccountExceptionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const PackageIdsSchema = Type.Array(StringSchema, { ref: 'PackageIds' })

export type PackageIds = Static<typeof PackageIdsSchema>

export const InstanceProfileSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
      ]),
    ),
    packageCleanup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
        }),
      ]),
    ),
    excludeAppPackagesFromCleanup: Type.Optional(
      Type.Intersect([
        PackageIdsSchema,
        Type.Any({
          description:
            '<p>An array of strings containing the list of app packages that should not be cleaned up from the device after a test run completes.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    rebootAfterUse: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the instance profile.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The description of the instance profile.' }),
      ]),
    ),
  },
  { ref: 'InstanceProfile', description: 'Represents the instance profile.' },
)

export type InstanceProfile = Static<typeof InstanceProfileSchema>

export const CreateInstanceProfileResultSchema = Type.Object(
  {
    instanceProfile: Type.Optional(
      Type.Intersect([
        InstanceProfileSchema,
        Type.Any({
          description: 'An object that contains information about your instance profile.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstanceProfileResult' },
)

export type CreateInstanceProfileResult = Static<typeof CreateInstanceProfileResultSchema>

export const CreateInstanceProfileRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of your instance profile.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The description of your instance profile.' }),
      ]),
    ),
    packageCleanup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, Device Farm removes app packages after a test run. The default value is <code>false</code> for private devices.',
        }),
      ]),
    ),
    excludeAppPackagesFromCleanup: Type.Optional(
      Type.Intersect([
        PackageIdsSchema,
        Type.Any({
          description:
            '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run.</p> <p>The list of packages is considered only if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    rebootAfterUse: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, Device Farm reboots the instance after a test run. The default value is <code>true</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateInstanceProfileRequest' },
)

export type CreateInstanceProfileRequest = Static<typeof CreateInstanceProfileRequestSchema>

export const NetworkProfileTypeSchema = Type.Union(
  [Type.Literal('CURATED'), Type.Literal('PRIVATE')],
  { ref: 'NetworkProfileType' },
)

export type NetworkProfileType = Static<typeof NetworkProfileTypeSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const PercentIntegerSchema = Type.Integer({
  ref: 'PercentInteger',
  minimum: 0,
  maximum: 100,
})

export type PercentInteger = Static<typeof PercentIntegerSchema>

export const NetworkProfileSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the network profile.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the network profile.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The description of the network profile.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        NetworkProfileTypeSchema,
        Type.Any({ description: 'The type of network profile. Valid values are listed here.' }),
      ]),
    ),
    uplinkBandwidthBits: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
      ]),
    ),
    downlinkBandwidthBits: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
      ]),
    ),
    uplinkDelayMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    downlinkDelayMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    uplinkJitterMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    downlinkJitterMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    uplinkLossPercent: Type.Optional(
      Type.Intersect([
        PercentIntegerSchema,
        Type.Any({
          description:
            'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        }),
      ]),
    ),
    downlinkLossPercent: Type.Optional(
      Type.Intersect([
        PercentIntegerSchema,
        Type.Any({
          description: 'Proportion of received packets that fail to arrive from 0 to 100 percent.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkProfile',
    description: 'An array of settings that describes characteristics of a network profile.',
  },
)

export type NetworkProfile = Static<typeof NetworkProfileSchema>

export const CreateNetworkProfileResultSchema = Type.Object(
  {
    networkProfile: Type.Optional(
      Type.Intersect([
        NetworkProfileSchema,
        Type.Any({
          description:
            'The network profile that is returned by the create network profile request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateNetworkProfileResult' },
)

export type CreateNetworkProfileResult = Static<typeof CreateNetworkProfileResultSchema>

export const CreateNetworkProfileRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to create a network profile.',
      }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name for the new network profile.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The description of the network profile.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        NetworkProfileTypeSchema,
        Type.Any({
          description: 'The type of network profile to create. Valid values are listed here.',
        }),
      ]),
    ),
    uplinkBandwidthBits: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
      ]),
    ),
    downlinkBandwidthBits: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
      ]),
    ),
    uplinkDelayMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    downlinkDelayMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    uplinkJitterMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    downlinkJitterMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    uplinkLossPercent: Type.Optional(
      Type.Intersect([
        PercentIntegerSchema,
        Type.Any({
          description:
            'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        }),
      ]),
    ),
    downlinkLossPercent: Type.Optional(
      Type.Intersect([
        PercentIntegerSchema,
        Type.Any({
          description: 'Proportion of received packets that fail to arrive from 0 to 100 percent.',
        }),
      ]),
    ),
  },
  { ref: 'CreateNetworkProfileRequest' },
)

export type CreateNetworkProfileRequest = Static<typeof CreateNetworkProfileRequestSchema>

export const JobTimeoutMinutesSchema = Type.Integer({ ref: 'JobTimeoutMinutes' })

export type JobTimeoutMinutes = Static<typeof JobTimeoutMinutesSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^sg-[0-9a-fA-F]{8,}$',
  minLength: 1,
  maxLength: 4096,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const VpcSecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'VpcSecurityGroupIds',
  minItems: 1,
  maxItems: 5,
})

export type VpcSecurityGroupIds = Static<typeof VpcSecurityGroupIdsSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^subnet-[0-9a-fA-F]{8,}$',
  minLength: 1,
  maxLength: 4096,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const VpcSubnetIdsSchema = Type.Array(SubnetIdSchema, {
  ref: 'VpcSubnetIds',
  minItems: 1,
  maxItems: 8,
})

export type VpcSubnetIds = Static<typeof VpcSubnetIdsSchema>

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 4096,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const VpcConfigSchema = Type.Object(
  {
    securityGroupIds: Type.Intersect([
      VpcSecurityGroupIdsSchema,
      Type.Any({ description: 'An array of one or more security groups IDs in your Amazon VPC.' }),
    ]),
    subnetIds: Type.Intersect([
      VpcSubnetIdsSchema,
      Type.Any({ description: 'An array of one or more subnet IDs in your Amazon VPC.' }),
    ]),
    vpcId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The ID of the Amazon VPC.' }),
    ]),
  },
  {
    ref: 'VpcConfig',
    description:
      "Contains the VPC configuration data necessary to interface with AWS Device Farm's services.",
  },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const ProjectSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The project's ARN." })]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The project's name." })]),
    ),
    defaultJobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({
          description:
            'The default number of minutes (at the project level) a test run executes before it times out. The default value is 150 minutes.',
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the project was created.' })]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  {
    ref: 'Project',
    description: 'Represents an operating-system neutral workspace for running and managing tests.',
  },
)

export type Project = Static<typeof ProjectSchema>

export const CreateProjectResultSchema = Type.Object(
  {
    project: Type.Optional(
      Type.Intersect([ProjectSchema, Type.Any({ description: 'The newly created project.' })]),
    ),
  },
  {
    ref: 'CreateProjectResult',
    description: 'Represents the result of a create project request.',
    examples: [
      {
        project: {
          name: 'MyProject',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
          created: '1472660939.152',
        },
      },
    ],
  },
)

export type CreateProjectResult = Static<typeof CreateProjectResultSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: "The project's name." })]),
    defaultJobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({
          description:
            'Sets the execution timeout value (in minutes) for a project. All test runs in this project use the specified execution timeout value unless overridden when scheduling a run.',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateProjectRequest',
    description: 'Represents a request to the create project operation.',
  },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const TagOperationExceptionSchema = Type.Any({ ref: 'TagOperationException' })

export type TagOperationException = Static<typeof TagOperationExceptionSchema>

export const ExecutionStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PENDING_CONCURRENCY'),
    Type.Literal('PENDING_DEVICE'),
    Type.Literal('PROCESSING'),
    Type.Literal('SCHEDULING'),
    Type.Literal('PREPARING'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('STOPPING'),
  ],
  { ref: 'ExecutionStatus' },
)

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const ExecutionResultSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PASSED'),
    Type.Literal('WARNED'),
    Type.Literal('FAILED'),
    Type.Literal('SKIPPED'),
    Type.Literal('ERRORED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'ExecutionResult' },
)

export type ExecutionResult = Static<typeof ExecutionResultSchema>

export const DeviceFormFactorSchema = Type.Union([Type.Literal('PHONE'), Type.Literal('TABLET')], {
  ref: 'DeviceFormFactor',
})

export type DeviceFormFactor = Static<typeof DeviceFormFactorSchema>

export const DevicePlatformSchema = Type.Union([Type.Literal('ANDROID'), Type.Literal('IOS')], {
  ref: 'DevicePlatform',
})

export type DevicePlatform = Static<typeof DevicePlatformSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const CPUSchema = Type.Object(
  {
    frequency: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The CPU's frequency." })]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The CPU's architecture (for example, x86 or ARM)." }),
      ]),
    ),
    clock: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "The clock speed of the device's CPU, expressed in hertz (Hz). For example, a 1.2 GHz CPU is expressed as 1200000000.",
        }),
      ]),
    ),
  },
  {
    ref: 'CPU',
    description:
      'Represents the amount of CPU that an app is using on a physical device. Does not represent system-wide CPU usage.',
  },
)

export type CPU = Static<typeof CPUSchema>

export const ResolutionSchema = Type.Object(
  {
    width: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: "The screen resolution's width, expressed in pixels." }),
      ]),
    ),
    height: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: "The screen resolution's height, expressed in pixels." }),
      ]),
    ),
  },
  {
    ref: 'Resolution',
    description:
      'Represents the screen resolution of a device in height and width, expressed in pixels.',
  },
)

export type Resolution = Static<typeof ResolutionSchema>

export const InstanceLabelsSchema = Type.Array(StringSchema, { ref: 'InstanceLabels' })

export type InstanceLabels = Static<typeof InstanceLabelsSchema>

export const InstanceStatusSchema = Type.Union(
  [
    Type.Literal('IN_USE'),
    Type.Literal('PREPARING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('NOT_AVAILABLE'),
  ],
  { ref: 'InstanceStatus' },
)

export type InstanceStatus = Static<typeof InstanceStatusSchema>

export const DeviceInstanceSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the device instance.' }),
      ]),
    ),
    deviceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the device.' }),
      ]),
    ),
    labels: Type.Optional(
      Type.Intersect([
        InstanceLabelsSchema,
        Type.Any({ description: 'An array of strings that describe the device instance.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        InstanceStatusSchema,
        Type.Any({
          description: 'The status of the device instance. Valid values are listed here.',
        }),
      ]),
    ),
    udid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique device identifier for the device instance.' }),
      ]),
    ),
    instanceProfile: Type.Optional(
      Type.Intersect([
        InstanceProfileSchema,
        Type.Any({ description: 'A object that contains information about the instance profile.' }),
      ]),
    ),
  },
  { ref: 'DeviceInstance', description: 'Represents the device instance.' },
)

export type DeviceInstance = Static<typeof DeviceInstanceSchema>

export const DeviceInstancesSchema = Type.Array(DeviceInstanceSchema, { ref: 'DeviceInstances' })

export type DeviceInstances = Static<typeof DeviceInstancesSchema>

export const DeviceAvailabilitySchema = Type.Union(
  [
    Type.Literal('TEMPORARY_NOT_AVAILABLE'),
    Type.Literal('BUSY'),
    Type.Literal('AVAILABLE'),
    Type.Literal('HIGHLY_AVAILABLE'),
  ],
  { ref: 'DeviceAvailability' },
)

export type DeviceAvailability = Static<typeof DeviceAvailabilitySchema>

export const DeviceSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The device's ARN." })]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The device's display name." })]),
    ),
    manufacturer: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The device's manufacturer name." })]),
    ),
    model: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The device's model name." })]),
    ),
    modelId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The device's model ID." })]),
    ),
    formFactor: Type.Optional(
      Type.Intersect([
        DeviceFormFactorSchema,
        Type.Any({
          description:
            "<p>The device's form factor.</p> <p>Allowed values include:</p> <ul> <li> <p>PHONE</p> </li> <li> <p>TABLET</p> </li> </ul>",
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        DevicePlatformSchema,
        Type.Any({
          description:
            "<p>The device's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
        }),
      ]),
    ),
    os: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The device's operating system type." }),
      ]),
    ),
    cpu: Type.Optional(
      Type.Intersect([CPUSchema, Type.Any({ description: "Information about the device's CPU." })]),
    ),
    resolution: Type.Optional(
      Type.Intersect([
        ResolutionSchema,
        Type.Any({ description: 'The resolution of the device.' }),
      ]),
    ),
    heapSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: "The device's heap size, expressed in bytes." }),
      ]),
    ),
    memory: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: "The device's total memory size, expressed in bytes." }),
      ]),
    ),
    image: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The device's image name." })]),
    ),
    carrier: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The device's carrier." })]),
    ),
    radio: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The device's radio." })]),
    ),
    remoteAccessEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether remote access has been enabled for the specified device.',
        }),
      ]),
    ),
    remoteDebugEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>This flag is set to <code>true</code> if remote debugging is enabled for the device.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    fleetType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The type of fleet to which this device belongs. Possible values are PRIVATE and PUBLIC.',
        }),
      ]),
    ),
    fleetName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the fleet to which this device belongs.' }),
      ]),
    ),
    instances: Type.Optional(
      Type.Intersect([
        DeviceInstancesSchema,
        Type.Any({ description: 'The instances that belong to this device.' }),
      ]),
    ),
    availability: Type.Optional(
      Type.Intersect([
        DeviceAvailabilitySchema,
        Type.Any({
          description:
            'Indicates how likely a device is available for a test run. Currently available in the <a>ListDevices</a> and GetDevice API methods.',
        }),
      ]),
    ),
  },
  { ref: 'Device', description: 'Represents a device type that an app is tested against.' },
)

export type Device = Static<typeof DeviceSchema>

export const HostAddressSchema = Type.String({ ref: 'HostAddress', maxLength: 1024 })

export type HostAddress = Static<typeof HostAddressSchema>

export const ClientIdSchema = Type.String({ ref: 'ClientId', minLength: 0, maxLength: 64 })

export type ClientId = Static<typeof ClientIdSchema>

export const BillingMethodSchema = Type.Union(
  [Type.Literal('METERED'), Type.Literal('UNMETERED')],
  { ref: 'BillingMethod' },
)

export type BillingMethod = Static<typeof BillingMethodSchema>

export const DeviceMinutesSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'When specified, represents the total minutes used by the resource to run tests.',
        }),
      ]),
    ),
    metered: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'When specified, represents only the sum of metered minutes used by the resource to run tests.',
        }),
      ]),
    ),
    unmetered: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'When specified, represents only the sum of unmetered minutes used by the resource to run tests.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceMinutes',
    description:
      'Represents the total (metered or unmetered) minutes used by the resource to run tests. Contains the sum of minutes consumed by all children.',
  },
)

export type DeviceMinutes = Static<typeof DeviceMinutesSchema>

export const InteractionModeSchema = Type.Union(
  [Type.Literal('INTERACTIVE'), Type.Literal('NO_VIDEO'), Type.Literal('VIDEO_ONLY')],
  { ref: 'InteractionMode' },
)

export type InteractionMode = Static<typeof InteractionModeSchema>

export const SkipAppResignSchema = Type.Boolean({ ref: 'SkipAppResign' })

export type SkipAppResign = Static<typeof SkipAppResignSchema>

export const RemoteAccessSessionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the remote access session.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the remote access session.' }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the remote access session was created.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PENDING_CONCURRENCY.</p> </li> <li> <p>PENDING_DEVICE.</p> </li> <li> <p>PROCESSING.</p> </li> <li> <p>SCHEDULING.</p> </li> <li> <p>PREPARING.</p> </li> <li> <p>RUNNING.</p> </li> <li> <p>COMPLETED.</p> </li> <li> <p>STOPPING.</p> </li> </ul>',
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({
          description:
            '<p>The result of the remote access session. Can be any of the following:</p> <ul> <li> <p>PENDING.</p> </li> <li> <p>PASSED.</p> </li> <li> <p>WARNED.</p> </li> <li> <p>FAILED.</p> </li> <li> <p>SKIPPED.</p> </li> <li> <p>ERRORED.</p> </li> <li> <p>STOPPED.</p> </li> </ul>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message about the remote access session.' }),
      ]),
    ),
    started: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the remote access session was started.' }),
      ]),
    ),
    stopped: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date and time the remote access session was stopped.' }),
      ]),
    ),
    device: Type.Optional(
      Type.Intersect([
        DeviceSchema,
        Type.Any({
          description: 'The device (phone or tablet) used in the remote access session.',
        }),
      ]),
    ),
    instanceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the instance.' }),
      ]),
    ),
    remoteDebugEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>This flag is set to <code>true</code> if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    remoteRecordEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This flag is set to <code>true</code> if remote recording is enabled for the remote access session.',
        }),
      ]),
    ),
    remoteRecordAppArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description: 'The ARN for the app to be recorded in the remote access session.',
        }),
      ]),
    ),
    hostAddress: Type.Optional(
      Type.Intersect([
        HostAddressSchema,
        Type.Any({
          description:
            '<p>IP address of the EC2 host where you need to connect to remotely debug devices. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    clientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            '<p>Unique identifier of your client for the remote access session. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    billingMethod: Type.Optional(
      Type.Intersect([
        BillingMethodSchema,
        Type.Any({
          description:
            'The billing method of the remote access session. Possible values include <code>METERED</code> or <code>UNMETERED</code>. For more information about metered devices, see <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome-terminology">AWS Device Farm terminology</a>.',
        }),
      ]),
    ),
    deviceMinutes: Type.Optional(
      Type.Intersect([
        DeviceMinutesSchema,
        Type.Any({
          description:
            'The number of minutes a device is used in a remote access session (including setup and teardown minutes).',
        }),
      ]),
    ),
    endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint for the remote access sesssion.' }),
      ]),
    ),
    deviceUdid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Unique device identifier for the remote device. Only returned if remote debugging is enabled for the remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    interactionMode: Type.Optional(
      Type.Intersect([
        InteractionModeSchema,
        Type.Any({
          description:
            '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
        }),
      ]),
    ),
    skipAppResign: Type.Optional(
      Type.Intersect([
        SkipAppResignSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemoteAccessSession',
    description: 'Represents information about the remote access session.',
  },
)

export type RemoteAccessSession = Static<typeof RemoteAccessSessionSchema>

export const CreateRemoteAccessSessionResultSchema = Type.Object(
  {
    remoteAccessSession: Type.Optional(
      Type.Intersect([
        RemoteAccessSessionSchema,
        Type.Any({
          description:
            'A container that describes the remote access session when the request to create a remote access session is sent.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRemoteAccessSessionResult',
    description: 'Represents the server response from a request to create a remote access session.',
    examples: [{ remoteAccessSession: {} }],
  },
)

export type CreateRemoteAccessSessionResult = Static<typeof CreateRemoteAccessSessionResultSchema>

export const SshPublicKeySchema = Type.String({
  ref: 'SshPublicKey',
  minLength: 0,
  maxLength: 8192,
})

export type SshPublicKey = Static<typeof SshPublicKeySchema>

export const AmazonResourceNamesSchema = Type.Array(AmazonResourceNameSchema, {
  ref: 'AmazonResourceNames',
})

export type AmazonResourceNames = Static<typeof AmazonResourceNamesSchema>

export const CreateRemoteAccessSessionConfigurationSchema = Type.Object(
  {
    billingMethod: Type.Optional(
      Type.Intersect([
        BillingMethodSchema,
        Type.Any({ description: 'The billing method for the remote access session.' }),
      ]),
    ),
    vpceConfigurationArns: Type.Optional(
      Type.Intersect([
        AmazonResourceNamesSchema,
        Type.Any({ description: 'An array of ARNs included in the VPC endpoint configuration.' }),
      ]),
    ),
  },
  {
    ref: 'CreateRemoteAccessSessionConfiguration',
    description: 'Configuration settings for a remote access session, including billing method.',
  },
)

export type CreateRemoteAccessSessionConfiguration = Static<
  typeof CreateRemoteAccessSessionConfigurationSchema
>

export const CreateRemoteAccessSessionRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to create a remote access session.',
      }),
    ]),
    deviceArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The ARN of the device for which you want to create a remote access session.',
      }),
    ]),
    instanceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the device instance for which you want to create a remote access session.',
        }),
      ]),
    ),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            '<p>Ignored. The public key of the <code>ssh</code> key pair you want to use for connecting to remote devices in your remote debugging session. This key is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    remoteDebugEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> if you want to access devices remotely for debugging in your remote access session.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    remoteRecordEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to enable remote recording for the remote access session.',
        }),
      ]),
    ),
    remoteRecordAppArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the app to be recorded in the remote access session.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the remote access session to create.' }),
      ]),
    ),
    clientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            '<p>Unique identifier for the client. If you want access to multiple devices on the same client, you should pass the same <code>clientId</code> value in each call to <code>CreateRemoteAccessSession</code>. This identifier is required only if <code>remoteDebugEnabled</code> is set to <code>true</code>.</p> <p>Remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>.</p>',
        }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        CreateRemoteAccessSessionConfigurationSchema,
        Type.Any({
          description: 'The configuration information for the remote access session request.',
        }),
      ]),
    ),
    interactionMode: Type.Optional(
      Type.Intersect([
        InteractionModeSchema,
        Type.Any({
          description:
            '<p>The interaction mode of the remote access session. Valid values are:</p> <ul> <li> <p>INTERACTIVE: You can interact with the iOS device by viewing, touching, and rotating the screen. You cannot run XCUITest framework-based tests in this mode.</p> </li> <li> <p>NO_VIDEO: You are connected to the device, but cannot interact with it or view the screen. This mode has the fastest test execution speed. You can run XCUITest framework-based tests in this mode.</p> </li> <li> <p>VIDEO_ONLY: You can view the screen, but cannot touch or rotate it. You can run XCUITest framework-based tests and watch the screen in this mode.</p> </li> </ul>',
        }),
      ]),
    ),
    skipAppResign: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information on how Device Farm modifies your uploads during tests, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateRemoteAccessSessionRequest',
    description: 'Creates and submits a request to start a remote access session.',
  },
)

export type CreateRemoteAccessSessionRequest = Static<typeof CreateRemoteAccessSessionRequestSchema>

export const DeviceFarmArnSchema = Type.String({
  ref: 'DeviceFarmArn',
  pattern: '^arn:aws:devicefarm:.+',
  minLength: 32,
  maxLength: 1011,
})

export type DeviceFarmArn = Static<typeof DeviceFarmArnSchema>

export const SecurityGroupIdsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'SecurityGroupIds',
  minItems: 1,
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const SubnetIdsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'SubnetIds',
  minItems: 1,
  maxItems: 8,
})

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const TestGridVpcConfigSchema = Type.Object(
  {
    securityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({ description: 'A list of VPC security group IDs in your Amazon VPC.' }),
    ]),
    subnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({ description: 'A list of VPC subnet IDs in your Amazon VPC.' }),
    ]),
    vpcId: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({ description: 'The ID of the Amazon VPC.' }),
    ]),
  },
  {
    ref: 'TestGridVpcConfig',
    description: 'The VPC security groups and subnets that are attached to a project.',
  },
)

export type TestGridVpcConfig = Static<typeof TestGridVpcConfigSchema>

export const TestGridProjectSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([DeviceFarmArnSchema, Type.Any({ description: 'The ARN for the project.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A human-readable name for the project.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A human-readable description for the project.' }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        TestGridVpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the project was created.' })]),
    ),
  },
  {
    ref: 'TestGridProject',
    description: 'A Selenium testing project. Projects are used to collect and collate sessions.',
  },
)

export type TestGridProject = Static<typeof TestGridProjectSchema>

export const CreateTestGridProjectResultSchema = Type.Object(
  {
    testGridProject: Type.Optional(
      Type.Intersect([
        TestGridProjectSchema,
        Type.Any({ description: 'ARN of the Selenium testing project that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateTestGridProjectResult' },
)

export type CreateTestGridProjectResult = Static<typeof CreateTestGridProjectResultSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 64,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const ResourceDescriptionSchema = Type.String({
  ref: 'ResourceDescription',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const CreateTestGridProjectRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'Human-readable name of the Selenium testing project.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Human-readable description of the project.' }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        TestGridVpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTestGridProjectRequest' },
)

export type CreateTestGridProjectRequest = Static<typeof CreateTestGridProjectRequestSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const CreateTestGridUrlResultSchema = Type.Object(
  {
    url: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'A signed URL, expiring in <a>CreateTestGridUrlRequest$expiresInSeconds</a> seconds, to be passed to a <code>RemoteWebDriver</code>. ',
        }),
      ]),
    ),
    expires: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The number of seconds the URL from <a>CreateTestGridUrlResult$url</a> stays active.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTestGridUrlResult' },
)

export type CreateTestGridUrlResult = Static<typeof CreateTestGridUrlResultSchema>

export const TestGridUrlExpiresInSecondsInputSchema = Type.Integer({
  ref: 'TestGridUrlExpiresInSecondsInput',
  minimum: 60,
  maximum: 86400,
})

export type TestGridUrlExpiresInSecondsInput = Static<typeof TestGridUrlExpiresInSecondsInputSchema>

export const CreateTestGridUrlRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({
        description:
          'ARN (from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>) to associate with the short-term URL. ',
      }),
    ]),
    expiresInSeconds: Type.Intersect([
      TestGridUrlExpiresInSecondsInputSchema,
      Type.Any({ description: 'Lifetime, in seconds, of the URL.' }),
    ]),
  },
  { ref: 'CreateTestGridUrlRequest' },
)

export type CreateTestGridUrlRequest = Static<typeof CreateTestGridUrlRequestSchema>

export const UploadTypeSchema = Type.Union(
  [
    Type.Literal('ANDROID_APP'),
    Type.Literal('IOS_APP'),
    Type.Literal('WEB_APP'),
    Type.Literal('EXTERNAL_DATA'),
    Type.Literal('APPIUM_JAVA_JUNIT_TEST_PACKAGE'),
    Type.Literal('APPIUM_JAVA_TESTNG_TEST_PACKAGE'),
    Type.Literal('APPIUM_PYTHON_TEST_PACKAGE'),
    Type.Literal('APPIUM_NODE_TEST_PACKAGE'),
    Type.Literal('APPIUM_RUBY_TEST_PACKAGE'),
    Type.Literal('APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE'),
    Type.Literal('APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE'),
    Type.Literal('APPIUM_WEB_PYTHON_TEST_PACKAGE'),
    Type.Literal('APPIUM_WEB_NODE_TEST_PACKAGE'),
    Type.Literal('APPIUM_WEB_RUBY_TEST_PACKAGE'),
    Type.Literal('CALABASH_TEST_PACKAGE'),
    Type.Literal('INSTRUMENTATION_TEST_PACKAGE'),
    Type.Literal('UIAUTOMATION_TEST_PACKAGE'),
    Type.Literal('UIAUTOMATOR_TEST_PACKAGE'),
    Type.Literal('XCTEST_TEST_PACKAGE'),
    Type.Literal('XCTEST_UI_TEST_PACKAGE'),
    Type.Literal('APPIUM_JAVA_JUNIT_TEST_SPEC'),
    Type.Literal('APPIUM_JAVA_TESTNG_TEST_SPEC'),
    Type.Literal('APPIUM_PYTHON_TEST_SPEC'),
    Type.Literal('APPIUM_NODE_TEST_SPEC'),
    Type.Literal('APPIUM_RUBY_TEST_SPEC'),
    Type.Literal('APPIUM_WEB_JAVA_JUNIT_TEST_SPEC'),
    Type.Literal('APPIUM_WEB_JAVA_TESTNG_TEST_SPEC'),
    Type.Literal('APPIUM_WEB_PYTHON_TEST_SPEC'),
    Type.Literal('APPIUM_WEB_NODE_TEST_SPEC'),
    Type.Literal('APPIUM_WEB_RUBY_TEST_SPEC'),
    Type.Literal('INSTRUMENTATION_TEST_SPEC'),
    Type.Literal('XCTEST_UI_TEST_SPEC'),
  ],
  { ref: 'UploadType' },
)

export type UploadType = Static<typeof UploadTypeSchema>

export const UploadStatusSchema = Type.Union(
  [
    Type.Literal('INITIALIZED'),
    Type.Literal('PROCESSING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'UploadStatus' },
)

export type UploadStatus = Static<typeof UploadStatusSchema>

export const SensitiveURLSchema = Type.String({
  ref: 'SensitiveURL',
  minLength: 0,
  maxLength: 2048,
})

export type SensitiveURL = Static<typeof SensitiveURLSchema>

export const MetadataSchema = Type.String({ ref: 'Metadata', minLength: 0, maxLength: 8192 })

export type Metadata = Static<typeof MetadataSchema>

export const ContentTypeSchema = Type.String({ ref: 'ContentType', minLength: 0, maxLength: 64 })

export type ContentType = Static<typeof ContentTypeSchema>

export const UploadCategorySchema = Type.Union([Type.Literal('CURATED'), Type.Literal('PRIVATE')], {
  ref: 'UploadCategory',
})

export type UploadCategory = Static<typeof UploadCategorySchema>

export const UploadSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The upload's ARN." })]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The upload's file name." })]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the upload was created.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        UploadTypeSchema,
        Type.Any({
          description:
            "<p>The upload's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>",
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        UploadStatusSchema,
        Type.Any({
          description:
            "<p>The upload's status.</p> <p>Must be one of the following values:</p> <ul> <li> <p>FAILED</p> </li> <li> <p>INITIALIZED</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SUCCEEDED</p> </li> </ul>",
        }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        SensitiveURLSchema,
        Type.Any({
          description:
            'The presigned Amazon S3 URL that was used to store a file using a PUT request.',
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            "The upload's metadata. For example, for Android, this contains information that is parsed from the manifest and is displayed in the AWS Device Farm console after the associated app is uploaded.",
        }),
      ]),
    ),
    contentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({
          description:
            "The upload's content type (for example, <code>application/octet-stream</code>).",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the upload's result." }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        UploadCategorySchema,
        Type.Any({
          description:
            "<p>The upload's category. Allowed values include:</p> <ul> <li> <p>CURATED: An upload managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: An upload managed by the AWS Device Farm customer.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'Upload',
    description: 'An app or a set of one or more tests to upload or that have been uploaded.',
  },
)

export type Upload = Static<typeof UploadSchema>

export const CreateUploadResultSchema = Type.Object(
  {
    upload: Type.Optional(
      Type.Intersect([UploadSchema, Type.Any({ description: 'The newly created upload.' })]),
    ),
  },
  {
    ref: 'CreateUploadResult',
    description: 'Represents the result of a create upload request.',
    examples: [
      {
        upload: {
          name: 'MyAppiumPythonUpload',
          type: 'APPIUM_PYTHON_TEST_PACKAGE',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:upload:5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/b5340a65-3da7-4da6-a26e-12345EXAMPLE',
          created: '1472661404.186',
          status: 'INITIALIZED',
          url: 'https://prod-us-west-2-uploads.s3-us-west-2.amazonaws.com/arn%3Aaws%3Adevicefarm%3Aus-west-2%3A123456789101%3Aproject%3A5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE/uploads/arn%3Aaws%3Adevicefarm%3Aus-west-2%3A123456789101%3Aupload%3A5e01a8c7-c861-4c0a-b1d5-5ec6e6c6dd23/b5340a65-3da7-4da6-a26e-12345EXAMPLE/MyAppiumPythonUpload?AWSAccessKeyId=1234567891011EXAMPLE&Expires=1472747804&Signature=1234567891011EXAMPLE',
        },
      },
    ],
  },
)

export type CreateUploadResult = Static<typeof CreateUploadResultSchema>

export const CreateUploadRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the project for the upload.' }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          "The upload's file name. The name should not contain any forward slashes (<code>/</code>). If you are uploading an iOS app, the file name must end with the <code>.ipa</code> extension. If you are uploading an Android app, the file name must end with the <code>.apk</code> extension. For all others, the file name must end with the <code>.zip</code> file extension.",
      }),
    ]),
    type: Type.Intersect([
      UploadTypeSchema,
      Type.Any({
        description:
          "<p>The upload's upload type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul> <p> If you call <code>CreateUpload</code> with <code>WEB_APP</code> specified, AWS Device Farm throws an <code>ArgumentException</code> error.</p>",
      }),
    ]),
    contentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({
          description:
            "The upload's content type (for example, <code>application/octet-stream</code>).",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateUploadRequest',
    description: 'Represents a request to the create upload operation.',
  },
)

export type CreateUploadRequest = Static<typeof CreateUploadRequestSchema>

export const VPCEConfigurationNameSchema = Type.String({
  ref: 'VPCEConfigurationName',
  minLength: 0,
  maxLength: 1024,
})

export type VPCEConfigurationName = Static<typeof VPCEConfigurationNameSchema>

export const VPCEServiceNameSchema = Type.String({
  ref: 'VPCEServiceName',
  minLength: 0,
  maxLength: 2048,
})

export type VPCEServiceName = Static<typeof VPCEServiceNameSchema>

export const ServiceDnsNameSchema = Type.String({
  ref: 'ServiceDnsName',
  minLength: 0,
  maxLength: 2048,
})

export type ServiceDnsName = Static<typeof ServiceDnsNameSchema>

export const VPCEConfigurationDescriptionSchema = Type.String({
  ref: 'VPCEConfigurationDescription',
  minLength: 0,
  maxLength: 2048,
})

export type VPCEConfigurationDescription = Static<typeof VPCEConfigurationDescriptionSchema>

export const VPCEConfigurationSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the VPC endpoint configuration.',
        }),
      ]),
    ),
    vpceConfigurationName: Type.Optional(
      Type.Intersect([
        VPCEConfigurationNameSchema,
        Type.Any({
          description:
            'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
        }),
      ]),
    ),
    vpceServiceName: Type.Optional(
      Type.Intersect([
        VPCEServiceNameSchema,
        Type.Any({
          description:
            'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
        }),
      ]),
    ),
    serviceDnsName: Type.Optional(
      Type.Intersect([
        ServiceDnsNameSchema,
        Type.Any({
          description:
            'The DNS name that maps to the private IP address of the service you want to access.',
        }),
      ]),
    ),
    vpceConfigurationDescription: Type.Optional(
      Type.Intersect([
        VPCEConfigurationDescriptionSchema,
        Type.Any({
          description:
            'An optional description that provides details about your VPC endpoint configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'VPCEConfiguration',
    description: 'Represents an Amazon Virtual Private Cloud (VPC) endpoint configuration.',
  },
)

export type VPCEConfiguration = Static<typeof VPCEConfigurationSchema>

export const CreateVPCEConfigurationResultSchema = Type.Object(
  {
    vpceConfiguration: Type.Optional(
      Type.Intersect([
        VPCEConfigurationSchema,
        Type.Any({
          description: 'An object that contains information about your VPC endpoint configuration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVPCEConfigurationResult' },
)

export type CreateVPCEConfigurationResult = Static<typeof CreateVPCEConfigurationResultSchema>

export const CreateVPCEConfigurationRequestSchema = Type.Object(
  {
    vpceConfigurationName: Type.Intersect([
      VPCEConfigurationNameSchema,
      Type.Any({
        description:
          'The friendly name you give to your VPC endpoint configuration, to manage your configurations more easily.',
      }),
    ]),
    vpceServiceName: Type.Intersect([
      VPCEServiceNameSchema,
      Type.Any({
        description:
          'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
      }),
    ]),
    serviceDnsName: Type.Intersect([
      ServiceDnsNameSchema,
      Type.Any({
        description:
          'The DNS name of the service running in your VPC that you want Device Farm to test.',
      }),
    ]),
    vpceConfigurationDescription: Type.Optional(
      Type.Intersect([
        VPCEConfigurationDescriptionSchema,
        Type.Any({
          description:
            'An optional description that provides details about your VPC endpoint configuration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVPCEConfigurationRequest' },
)

export type CreateVPCEConfigurationRequest = Static<typeof CreateVPCEConfigurationRequestSchema>

export const DeleteDevicePoolResultSchema = Type.Object(
  {},
  {
    ref: 'DeleteDevicePoolResult',
    description: 'Represents the result of a delete device pool request.',
    examples: [{}],
  },
)

export type DeleteDevicePoolResult = Static<typeof DeleteDevicePoolResultSchema>

export const DeleteDevicePoolRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'Represents the Amazon Resource Name (ARN) of the Device Farm device pool to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteDevicePoolRequest',
    description: 'Represents a request to the delete device pool operation.',
  },
)

export type DeleteDevicePoolRequest = Static<typeof DeleteDevicePoolRequestSchema>

export const DeleteInstanceProfileResultSchema = Type.Object(
  {},
  { ref: 'DeleteInstanceProfileResult' },
)

export type DeleteInstanceProfileResult = Static<typeof DeleteInstanceProfileResultSchema>

export const DeleteInstanceProfileRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the instance profile you are requesting to delete.',
      }),
    ]),
  },
  { ref: 'DeleteInstanceProfileRequest' },
)

export type DeleteInstanceProfileRequest = Static<typeof DeleteInstanceProfileRequestSchema>

export const DeleteNetworkProfileResultSchema = Type.Object(
  {},
  { ref: 'DeleteNetworkProfileResult' },
)

export type DeleteNetworkProfileResult = Static<typeof DeleteNetworkProfileResultSchema>

export const DeleteNetworkProfileRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the network profile to delete.' }),
    ]),
  },
  { ref: 'DeleteNetworkProfileRequest' },
)

export type DeleteNetworkProfileRequest = Static<typeof DeleteNetworkProfileRequestSchema>

export const DeleteProjectResultSchema = Type.Object(
  {},
  {
    ref: 'DeleteProjectResult',
    description: 'Represents the result of a delete project request.',
    examples: [{}],
  },
)

export type DeleteProjectResult = Static<typeof DeleteProjectResultSchema>

export const DeleteProjectRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'Represents the Amazon Resource Name (ARN) of the Device Farm project to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteProjectRequest',
    description: 'Represents a request to the delete project operation.',
  },
)

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DeleteRemoteAccessSessionResultSchema = Type.Object(
  {},
  {
    ref: 'DeleteRemoteAccessSessionResult',
    description:
      'The response from the server when a request is made to delete the remote access session.',
    examples: [{}],
  },
)

export type DeleteRemoteAccessSessionResult = Static<typeof DeleteRemoteAccessSessionResultSchema>

export const DeleteRemoteAccessSessionRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the session for which you want to delete remote access.',
      }),
    ]),
  },
  {
    ref: 'DeleteRemoteAccessSessionRequest',
    description: 'Represents the request to delete the specified remote access session.',
  },
)

export type DeleteRemoteAccessSessionRequest = Static<typeof DeleteRemoteAccessSessionRequestSchema>

export const DeleteRunResultSchema = Type.Object(
  {},
  {
    ref: 'DeleteRunResult',
    description: 'Represents the result of a delete run request.',
    examples: [{}],
  },
)

export type DeleteRunResult = Static<typeof DeleteRunResultSchema>

export const DeleteRunRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the run to delete.' }),
    ]),
  },
  { ref: 'DeleteRunRequest', description: 'Represents a request to the delete run operation.' },
)

export type DeleteRunRequest = Static<typeof DeleteRunRequestSchema>

export const DeleteTestGridProjectResultSchema = Type.Object(
  {},
  { ref: 'DeleteTestGridProjectResult' },
)

export type DeleteTestGridProjectResult = Static<typeof DeleteTestGridProjectResultSchema>

export const DeleteTestGridProjectRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({
        description:
          'The ARN of the project to delete, from <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
      }),
    ]),
  },
  { ref: 'DeleteTestGridProjectRequest' },
)

export type DeleteTestGridProjectRequest = Static<typeof DeleteTestGridProjectRequestSchema>

export const CannotDeleteExceptionSchema = Type.Any({ ref: 'CannotDeleteException' })

export type CannotDeleteException = Static<typeof CannotDeleteExceptionSchema>

export const DeleteUploadResultSchema = Type.Object(
  {},
  {
    ref: 'DeleteUploadResult',
    description: 'Represents the result of a delete upload request.',
    examples: [{}],
  },
)

export type DeleteUploadResult = Static<typeof DeleteUploadResultSchema>

export const DeleteUploadRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'Represents the Amazon Resource Name (ARN) of the Device Farm upload to delete.',
      }),
    ]),
  },
  {
    ref: 'DeleteUploadRequest',
    description: 'Represents a request to the delete upload operation.',
  },
)

export type DeleteUploadRequest = Static<typeof DeleteUploadRequestSchema>

export const DeleteVPCEConfigurationResultSchema = Type.Object(
  {},
  { ref: 'DeleteVPCEConfigurationResult' },
)

export type DeleteVPCEConfigurationResult = Static<typeof DeleteVPCEConfigurationResultSchema>

export const DeleteVPCEConfigurationRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteVPCEConfigurationRequest' },
)

export type DeleteVPCEConfigurationRequest = Static<typeof DeleteVPCEConfigurationRequestSchema>

export const InvalidOperationExceptionSchema = Type.Any({ ref: 'InvalidOperationException' })

export type InvalidOperationException = Static<typeof InvalidOperationExceptionSchema>

export const AWSAccountNumberSchema = Type.String({
  ref: 'AWSAccountNumber',
  minLength: 2,
  maxLength: 16,
})

export type AWSAccountNumber = Static<typeof AWSAccountNumberSchema>

export const PurchasedDevicesMapSchema = Type.Record(Type.String(), IntegerSchema, {
  ref: 'PurchasedDevicesMap',
})

export type PurchasedDevicesMap = Static<typeof PurchasedDevicesMapSchema>

export const TrialMinutesSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The total number of free trial minutes that the account started with.',
        }),
      ]),
    ),
    remaining: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The number of free trial minutes remaining in the account.' }),
      ]),
    ),
  },
  {
    ref: 'TrialMinutes',
    description: 'Represents information about free trial device minutes for an AWS account.',
  },
)

export type TrialMinutes = Static<typeof TrialMinutesSchema>

export const MaxSlotMapSchema = Type.Record(Type.String(), IntegerSchema, { ref: 'MaxSlotMap' })

export type MaxSlotMap = Static<typeof MaxSlotMapSchema>

export const AccountSettingsSchema = Type.Object(
  {
    awsAccountNumber: Type.Optional(
      Type.Intersect([
        AWSAccountNumberSchema,
        Type.Any({
          description:
            'The AWS account number specified in the <code>AccountSettings</code> container.',
        }),
      ]),
    ),
    unmeteredDevices: Type.Optional(
      Type.Intersect([
        PurchasedDevicesMapSchema,
        Type.Any({
          description: 'Returns the unmetered devices you have purchased or want to purchase.',
        }),
      ]),
    ),
    unmeteredRemoteAccessDevices: Type.Optional(
      Type.Intersect([
        PurchasedDevicesMapSchema,
        Type.Any({
          description:
            'Returns the unmetered remote access devices you have purchased or want to purchase.',
        }),
      ]),
    ),
    maxJobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({
          description: 'The maximum number of minutes a test run executes before it times out.',
        }),
      ]),
    ),
    trialMinutes: Type.Optional(
      Type.Intersect([
        TrialMinutesSchema,
        Type.Any({
          description: "Information about an AWS account's usage of free trial device minutes.",
        }),
      ]),
    ),
    maxSlots: Type.Optional(
      Type.Intersect([
        MaxSlotMapSchema,
        Type.Any({
          description:
            'The maximum number of device slots that the AWS account can purchase. Each maximum is expressed as an <code>offering-id:number</code> pair, where the <code>offering-id</code> represents one of the IDs returned by the <code>ListOfferings</code> command.',
        }),
      ]),
    ),
    defaultJobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({
          description:
            'The default number of minutes (at the account level) a test run executes before it times out. The default value is 150 minutes.',
        }),
      ]),
    ),
    skipAppResign: Type.Optional(
      Type.Intersect([
        SkipAppResignSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AccountSettings',
    description: 'A container for account-level settings in AWS Device Farm.',
  },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const GetAccountSettingsResultSchema = Type.Object(
  {
    accountSettings: Type.Optional(
      Type.Intersect([AccountSettingsSchema, Type.Any({ description: 'The account settings.' })]),
    ),
  },
  {
    ref: 'GetAccountSettingsResult',
    description:
      'Represents the account settings return values from the <code>GetAccountSettings</code> request.',
    examples: [
      {
        accountSettings: {
          awsAccountNumber: '123456789101',
          unmeteredDevices: { ANDROID: 1, IOS: 2 },
        },
      },
    ],
  },
)

export type GetAccountSettingsResult = Static<typeof GetAccountSettingsResultSchema>

export const GetAccountSettingsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAccountSettingsRequest',
    description: 'Represents the request sent to retrieve the account settings.',
  },
)

export type GetAccountSettingsRequest = Static<typeof GetAccountSettingsRequestSchema>

export const GetDeviceResultSchema = Type.Object(
  {
    device: Type.Optional(
      Type.Intersect([
        DeviceSchema,
        Type.Any({
          description: 'An object that contains information about the requested device.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDeviceResult',
    description: 'Represents the result of a get device request.',
    examples: [
      {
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
    ],
  },
)

export type GetDeviceResult = Static<typeof GetDeviceResultSchema>

export const GetDeviceRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The device type's ARN." }),
    ]),
  },
  { ref: 'GetDeviceRequest', description: 'Represents a request to the get device request.' },
)

export type GetDeviceRequest = Static<typeof GetDeviceRequestSchema>

export const GetDeviceInstanceResultSchema = Type.Object(
  {
    deviceInstance: Type.Optional(
      Type.Intersect([
        DeviceInstanceSchema,
        Type.Any({
          description: 'An object that contains information about your device instance.',
        }),
      ]),
    ),
  },
  { ref: 'GetDeviceInstanceResult' },
)

export type GetDeviceInstanceResult = Static<typeof GetDeviceInstanceResultSchema>

export const GetDeviceInstanceRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of the instance you're requesting information about.",
      }),
    ]),
  },
  { ref: 'GetDeviceInstanceRequest' },
)

export type GetDeviceInstanceRequest = Static<typeof GetDeviceInstanceRequestSchema>

export const GetDevicePoolResultSchema = Type.Object(
  {
    devicePool: Type.Optional(
      Type.Intersect([
        DevicePoolSchema,
        Type.Any({
          description: 'An object that contains information about the requested device pool.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDevicePoolResult',
    description: 'Represents the result of a get device pool request.',
    examples: [{ devicePool: {} }],
  },
)

export type GetDevicePoolResult = Static<typeof GetDevicePoolResultSchema>

export const GetDevicePoolRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The device pool's ARN." }),
    ]),
  },
  {
    ref: 'GetDevicePoolRequest',
    description: 'Represents a request to the get device pool operation.',
  },
)

export type GetDevicePoolRequest = Static<typeof GetDevicePoolRequestSchema>

export const IncompatibilityMessageSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A message about the incompatibility.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        DeviceAttributeSchema,
        Type.Any({
          description:
            '<p>The type of incompatibility.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN</p> </li> <li> <p>FORM_FACTOR (for example, phone or tablet)</p> </li> <li> <p>MANUFACTURER</p> </li> <li> <p>PLATFORM (for example, Android or iOS)</p> </li> <li> <p>REMOTE_ACCESS_ENABLED</p> </li> <li> <p>APPIUM_VERSION</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'IncompatibilityMessage', description: 'Represents information about incompatibility.' },
)

export type IncompatibilityMessage = Static<typeof IncompatibilityMessageSchema>

export const IncompatibilityMessagesSchema = Type.Array(IncompatibilityMessageSchema, {
  ref: 'IncompatibilityMessages',
})

export type IncompatibilityMessages = Static<typeof IncompatibilityMessagesSchema>

export const DevicePoolCompatibilityResultSchema = Type.Object(
  {
    device: Type.Optional(
      Type.Intersect([
        DeviceSchema,
        Type.Any({ description: 'The device (phone or tablet) to return information about.' }),
      ]),
    ),
    compatible: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the result was compatible with the device pool.' }),
      ]),
    ),
    incompatibilityMessages: Type.Optional(
      Type.Intersect([
        IncompatibilityMessagesSchema,
        Type.Any({ description: 'Information about the compatibility.' }),
      ]),
    ),
  },
  {
    ref: 'DevicePoolCompatibilityResult',
    description: 'Represents a device pool compatibility result.',
  },
)

export type DevicePoolCompatibilityResult = Static<typeof DevicePoolCompatibilityResultSchema>

export const DevicePoolCompatibilityResultsSchema = Type.Array(
  DevicePoolCompatibilityResultSchema,
  { ref: 'DevicePoolCompatibilityResults' },
)

export type DevicePoolCompatibilityResults = Static<typeof DevicePoolCompatibilityResultsSchema>

export const GetDevicePoolCompatibilityResultSchema = Type.Object(
  {
    compatibleDevices: Type.Optional(
      Type.Intersect([
        DevicePoolCompatibilityResultsSchema,
        Type.Any({ description: 'Information about compatible devices.' }),
      ]),
    ),
    incompatibleDevices: Type.Optional(
      Type.Intersect([
        DevicePoolCompatibilityResultsSchema,
        Type.Any({ description: 'Information about incompatible devices.' }),
      ]),
    ),
  },
  {
    ref: 'GetDevicePoolCompatibilityResult',
    description: 'Represents the result of describe device pool compatibility request.',
    examples: [{ compatibleDevices: [], incompatibleDevices: [] }],
  },
)

export type GetDevicePoolCompatibilityResult = Static<typeof GetDevicePoolCompatibilityResultSchema>

export const TestTypeSchema = Type.Union(
  [
    Type.Literal('BUILTIN_FUZZ'),
    Type.Literal('BUILTIN_EXPLORER'),
    Type.Literal('WEB_PERFORMANCE_PROFILE'),
    Type.Literal('APPIUM_JAVA_JUNIT'),
    Type.Literal('APPIUM_JAVA_TESTNG'),
    Type.Literal('APPIUM_PYTHON'),
    Type.Literal('APPIUM_NODE'),
    Type.Literal('APPIUM_RUBY'),
    Type.Literal('APPIUM_WEB_JAVA_JUNIT'),
    Type.Literal('APPIUM_WEB_JAVA_TESTNG'),
    Type.Literal('APPIUM_WEB_PYTHON'),
    Type.Literal('APPIUM_WEB_NODE'),
    Type.Literal('APPIUM_WEB_RUBY'),
    Type.Literal('CALABASH'),
    Type.Literal('INSTRUMENTATION'),
    Type.Literal('UIAUTOMATION'),
    Type.Literal('UIAUTOMATOR'),
    Type.Literal('XCTEST'),
    Type.Literal('XCTEST_UI'),
    Type.Literal('REMOTE_ACCESS_RECORD'),
    Type.Literal('REMOTE_ACCESS_REPLAY'),
  ],
  { ref: 'TestType' },
)

export type TestType = Static<typeof TestTypeSchema>

export const FilterSchema = Type.String({ ref: 'Filter', minLength: 0, maxLength: 8192 })

export type Filter = Static<typeof FilterSchema>

export const TestParametersSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'TestParameters',
})

export type TestParameters = Static<typeof TestParametersSchema>

export const ScheduleRunTestSchema = Type.Object(
  {
    type: Type.Intersect([
      TestTypeSchema,
      Type.Any({
        description:
          "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
      }),
    ]),
    testPackageArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the uploaded test to be run.' }),
      ]),
    ),
    testSpecArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the YAML-formatted test specification.' }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([FilterSchema, Type.Any({ description: "The test's filter." })]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        TestParametersSchema,
        Type.Any({
          description:
            "<p>The test's parameters, such as test framework parameters and fixture settings. Parameters are represented by name-value pairs of strings.</p> <p>For all tests:</p> <ul> <li> <p> <code>app_performance_monitoring</code>: Performance monitoring is enabled by default. Set this parameter to false to disable it.</p> </li> </ul> <p>For Calabash tests:</p> <ul> <li> <p>profile: A cucumber profile (for example, <code>my_profile_name</code>).</p> </li> <li> <p>tags: You can limit execution to features or scenarios that have (or don't have) certain tags (for example, @smoke or @smoke,~@wip).</p> </li> </ul> <p>For Appium tests (all types):</p> <ul> <li> <p>appium_version: The Appium version. Currently supported values are 1.6.5 (and later), latest, and default.</p> <ul> <li> <p>latest runs the latest Appium version supported by Device Farm (1.9.1).</p> </li> <li> <p>For default, Device Farm selects a compatible version of Appium for the device. The current behavior is to run 1.7.2 on Android devices and iOS 9 and earlier and 1.7.2 for iOS 10 and later.</p> </li> <li> <p>This behavior is subject to change.</p> </li> </ul> </li> </ul> <p>For fuzz tests (Android only):</p> <ul> <li> <p>event_count: The number of events, between 1 and 10000, that the UI fuzz test should perform.</p> </li> <li> <p>throttle: The time, in ms, between 0 and 1000, that the UI fuzz test should wait between events.</p> </li> <li> <p>seed: A seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.</p> </li> </ul> <p>For Explorer tests:</p> <ul> <li> <p>username: A user name to use if the Explorer encounters a login form. If not supplied, no user name is inserted.</p> </li> <li> <p>password: A password to use if the Explorer encounters a login form. If not supplied, no password is inserted.</p> </li> </ul> <p>For Instrumentation:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul> <p>For XCTest and XCTestUI:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test class: <code>LoginTests</code> </p> </li> <li> <p>Running a multiple test classes: <code>LoginTests,SmokeTests</code> </p> </li> <li> <p>Running a single test: <code>LoginTests/testValid</code> </p> </li> <li> <p>Running multiple tests: <code>LoginTests/testValid,LoginTests/testInvalid</code> </p> </li> </ul> </li> </ul> <p>For UIAutomator:</p> <ul> <li> <p>filter: A test filter string. Examples:</p> <ul> <li> <p>Running a single test case: <code>com.android.abc.Test1</code> </p> </li> <li> <p>Running a single test: <code>com.android.abc.Test1#smoke</code> </p> </li> <li> <p>Running multiple tests: <code>com.android.abc.Test1,com.android.abc.Test2</code> </p> </li> </ul> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduleRunTest',
    description:
      'Represents test settings. This data structure is passed in as the test parameter to ScheduleRun. For an example of the JSON request syntax, see <a>ScheduleRun</a>.',
  },
)

export type ScheduleRunTest = Static<typeof ScheduleRunTestSchema>

export const LocationSchema = Type.Object(
  {
    latitude: Type.Intersect([DoubleSchema, Type.Any({ description: 'The latitude.' })]),
    longitude: Type.Intersect([DoubleSchema, Type.Any({ description: 'The longitude.' })]),
  },
  {
    ref: 'Location',
    description:
      '<p>Represents a latitude and longitude pair, expressed in geographic coordinate system degrees (for example, 47.6204, -122.3491).</p> <p>Elevation is currently not supported.</p>',
  },
)

export type Location = Static<typeof LocationSchema>

export const IosPathsSchema = Type.Array(StringSchema, { ref: 'IosPaths' })

export type IosPaths = Static<typeof IosPathsSchema>

export const AndroidPathsSchema = Type.Array(StringSchema, { ref: 'AndroidPaths' })

export type AndroidPaths = Static<typeof AndroidPathsSchema>

export const DeviceHostPathsSchema = Type.Array(StringSchema, { ref: 'DeviceHostPaths' })

export type DeviceHostPaths = Static<typeof DeviceHostPathsSchema>

export const CustomerArtifactPathsSchema = Type.Object(
  {
    iosPaths: Type.Optional(
      Type.Intersect([
        IosPathsSchema,
        Type.Any({
          description:
            "Comma-separated list of paths on the iOS device where the artifacts generated by the customer's tests are pulled from.",
        }),
      ]),
    ),
    androidPaths: Type.Optional(
      Type.Intersect([
        AndroidPathsSchema,
        Type.Any({
          description:
            "Comma-separated list of paths on the Android device where the artifacts generated by the customer's tests are pulled from.",
        }),
      ]),
    ),
    deviceHostPaths: Type.Optional(
      Type.Intersect([
        DeviceHostPathsSchema,
        Type.Any({
          description:
            "Comma-separated list of paths in the test execution environment where the artifacts generated by the customer's tests are pulled from.",
        }),
      ]),
    ),
  },
  {
    ref: 'CustomerArtifactPaths',
    description:
      "<p>A JSON object that specifies the paths where the artifacts generated by the customer's tests, on the device or in the test environment, are pulled from.</p> <p>Specify <code>deviceHostPaths</code> and optionally specify either <code>iosPaths</code> or <code>androidPaths</code>.</p> <p>For web app tests, you can specify both <code>iosPaths</code> and <code>androidPaths</code>.</p>",
  },
)

export type CustomerArtifactPaths = Static<typeof CustomerArtifactPathsSchema>

export const RadiosSchema = Type.Object(
  {
    wifi: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'True if Wi-Fi is enabled at the beginning of the test. Otherwise, false.',
        }),
      ]),
    ),
    bluetooth: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if Bluetooth is enabled at the beginning of the test. Otherwise, false.',
        }),
      ]),
    ),
    nfc: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'True if NFC is enabled at the beginning of the test. Otherwise, false.',
        }),
      ]),
    ),
    gps: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'True if GPS is enabled at the beginning of the test. Otherwise, false.',
        }),
      ]),
    ),
  },
  {
    ref: 'Radios',
    description:
      'Represents the set of radios and their states on a device. Examples of radios include Wi-Fi, GPS, Bluetooth, and NFC.',
  },
)

export type Radios = Static<typeof RadiosSchema>

export const ScheduleRunConfigurationSchema = Type.Object(
  {
    extraDataPackageArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            "The ARN of the extra data for the run. The extra data is a .zip file that AWS Device Farm extracts to external data for Android or the app's sandbox for iOS.",
        }),
      ]),
    ),
    networkProfileArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'Reserved for internal use.' }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Information about the locale that is used for the run.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({ description: 'Information about the location that is used for the run.' }),
      ]),
    ),
    vpceConfigurationArns: Type.Optional(
      Type.Intersect([
        AmazonResourceNamesSchema,
        Type.Any({ description: 'An array of ARNs for your VPC endpoint configurations.' }),
      ]),
    ),
    customerArtifactPaths: Type.Optional(
      Type.Intersect([
        CustomerArtifactPathsSchema,
        Type.Any({
          description:
            'Input <code>CustomerArtifactPaths</code> object for the scheduled run configuration.',
        }),
      ]),
    ),
    radios: Type.Optional(
      Type.Intersect([
        RadiosSchema,
        Type.Any({ description: 'Information about the radio states for the run.' }),
      ]),
    ),
    auxiliaryApps: Type.Optional(
      Type.Intersect([
        AmazonResourceNamesSchema,
        Type.Any({
          description: 'A list of upload ARNs for app packages to be installed with your app.',
        }),
      ]),
    ),
    billingMethod: Type.Optional(
      Type.Intersect([
        BillingMethodSchema,
        Type.Any({
          description:
            '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have purchased unmetered device slots, you must set this parameter to <code>unmetered</code> to make use of them. Otherwise, your run counts against your metered time.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduleRunConfiguration',
    description:
      'Represents the settings for a run. Includes things like location, radio states, auxiliary apps, and network profiles.',
  },
)

export type ScheduleRunConfiguration = Static<typeof ScheduleRunConfigurationSchema>

export const GetDevicePoolCompatibilityRequestSchema = Type.Object(
  {
    devicePoolArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The device pool's ARN." }),
    ]),
    appArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description: 'The ARN of the app that is associated with the specified device pool.',
        }),
      ]),
    ),
    testType: Type.Optional(
      Type.Intersect([
        TestTypeSchema,
        Type.Any({
          description:
            '<p>The test type for the specified device pool.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ.</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_PYTHON.</p> </li> <li> <p>APPIUM_NODE.</p> </li> <li> <p>APPIUM_RUBY.</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT.</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG.</p> </li> <li> <p>APPIUM_WEB_PYTHON.</p> </li> <li> <p>APPIUM_WEB_NODE.</p> </li> <li> <p>APPIUM_WEB_RUBY.</p> </li> <li> <p>CALABASH.</p> </li> <li> <p>INSTRUMENTATION.</p> </li> <li> <p>UIAUTOMATION.</p> </li> <li> <p>UIAUTOMATOR.</p> </li> <li> <p>XCTEST.</p> </li> <li> <p>XCTEST_UI.</p> </li> </ul>',
        }),
      ]),
    ),
    test: Type.Optional(
      Type.Intersect([
        ScheduleRunTestSchema,
        Type.Any({
          description: 'Information about the uploaded test to be run against the device pool.',
        }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        ScheduleRunConfigurationSchema,
        Type.Any({
          description: 'An object that contains information about the settings for a run.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDevicePoolCompatibilityRequest',
    description: 'Represents a request to the get device pool compatibility operation.',
  },
)

export type GetDevicePoolCompatibilityRequest = Static<
  typeof GetDevicePoolCompatibilityRequestSchema
>

export const GetInstanceProfileResultSchema = Type.Object(
  {
    instanceProfile: Type.Optional(
      Type.Intersect([
        InstanceProfileSchema,
        Type.Any({ description: 'An object that contains information about an instance profile.' }),
      ]),
    ),
  },
  { ref: 'GetInstanceProfileResult' },
)

export type GetInstanceProfileResult = Static<typeof GetInstanceProfileResultSchema>

export const GetInstanceProfileRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of an instance profile.' }),
    ]),
  },
  { ref: 'GetInstanceProfileRequest' },
)

export type GetInstanceProfileRequest = Static<typeof GetInstanceProfileRequestSchema>

export const CountersSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The total number of entities.' })]),
    ),
    passed: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of passed entities.' })]),
    ),
    failed: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of failed entities.' })]),
    ),
    warned: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of warned entities.' })]),
    ),
    errored: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of errored entities.' })]),
    ),
    stopped: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of stopped entities.' })]),
    ),
    skipped: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of skipped entities.' })]),
    ),
  },
  { ref: 'Counters', description: 'Represents entity counters.' },
)

export type Counters = Static<typeof CountersSchema>

export const VideoCaptureSchema = Type.Boolean({ ref: 'VideoCapture' })

export type VideoCapture = Static<typeof VideoCaptureSchema>

export const JobSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The job's ARN." })]),
    ),
    name: Type.Optional(Type.Intersect([NameSchema, Type.Any({ description: "The job's name." })])),
    type: Type.Optional(
      Type.Intersect([
        TestTypeSchema,
        Type.Any({
          description:
            "<p>The job's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER. For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the job was created.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            "<p>The job's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({
          description:
            "<p>The job's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
        }),
      ]),
    ),
    started: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The job's start time." })]),
    ),
    stopped: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The job's stop time." })]),
    ),
    counters: Type.Optional(
      Type.Intersect([CountersSchema, Type.Any({ description: "The job's result counters." })]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the job's result." }),
      ]),
    ),
    device: Type.Optional(
      Type.Intersect([DeviceSchema, Type.Any({ description: 'The device (phone or tablet).' })]),
    ),
    instanceArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the instance.' }),
      ]),
    ),
    deviceMinutes: Type.Optional(
      Type.Intersect([
        DeviceMinutesSchema,
        Type.Any({
          description: 'Represents the total (metered or unmetered) minutes used by the job.',
        }),
      ]),
    ),
    videoEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint for streaming device video.' }),
      ]),
    ),
    videoCapture: Type.Optional(
      Type.Intersect([
        VideoCaptureSchema,
        Type.Any({
          description:
            'This value is set to true if video capture is enabled. Otherwise, it is set to false.',
        }),
      ]),
    ),
  },
  { ref: 'Job', description: 'Represents a device.' },
)

export type Job = Static<typeof JobSchema>

export const GetJobResultSchema = Type.Object(
  {
    job: Type.Optional(
      Type.Intersect([
        JobSchema,
        Type.Any({ description: 'An object that contains information about the requested job.' }),
      ]),
    ),
  },
  {
    ref: 'GetJobResult',
    description: 'Represents the result of a get job request.',
    examples: [{ job: {} }],
  },
)

export type GetJobResult = Static<typeof GetJobResultSchema>

export const GetJobRequestSchema = Type.Object(
  { arn: Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The job's ARN." })]) },
  { ref: 'GetJobRequest', description: 'Represents a request to the get job operation.' },
)

export type GetJobRequest = Static<typeof GetJobRequestSchema>

export const GetNetworkProfileResultSchema = Type.Object(
  {
    networkProfile: Type.Optional(
      Type.Intersect([NetworkProfileSchema, Type.Any({ description: 'The network profile.' })]),
    ),
  },
  { ref: 'GetNetworkProfileResult' },
)

export type GetNetworkProfileResult = Static<typeof GetNetworkProfileResultSchema>

export const GetNetworkProfileRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the network profile to return information about.' }),
    ]),
  },
  { ref: 'GetNetworkProfileRequest' },
)

export type GetNetworkProfileRequest = Static<typeof GetNetworkProfileRequestSchema>

export const OfferingTransactionTypeSchema = Type.Union(
  [Type.Literal('PURCHASE'), Type.Literal('RENEW'), Type.Literal('SYSTEM')],
  { ref: 'OfferingTransactionType' },
)

export type OfferingTransactionType = Static<typeof OfferingTransactionTypeSchema>

export const OfferingIdentifierSchema = Type.String({ ref: 'OfferingIdentifier', minLength: 32 })

export type OfferingIdentifier = Static<typeof OfferingIdentifierSchema>

export const OfferingTypeSchema = Type.Literal('RECURRING', { ref: 'OfferingType' })

export type OfferingType = Static<typeof OfferingTypeSchema>

export const CurrencyCodeSchema = Type.Literal('USD', { ref: 'CurrencyCode' })

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const MonetaryAmountSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The numerical amount of an offering or transaction.' }),
      ]),
    ),
    currencyCode: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({
          description:
            'The currency code of a monetary amount. For example, <code>USD</code> means U.S. dollars.',
        }),
      ]),
    ),
  },
  {
    ref: 'MonetaryAmount',
    description: 'A number that represents the monetary amount for an offering or transaction.',
  },
)

export type MonetaryAmount = Static<typeof MonetaryAmountSchema>

export const RecurringChargeFrequencySchema = Type.Literal('MONTHLY', {
  ref: 'RecurringChargeFrequency',
})

export type RecurringChargeFrequency = Static<typeof RecurringChargeFrequencySchema>

export const RecurringChargeSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.Intersect([
        MonetaryAmountSchema,
        Type.Any({ description: 'The cost of the recurring charge.' }),
      ]),
    ),
    frequency: Type.Optional(
      Type.Intersect([
        RecurringChargeFrequencySchema,
        Type.Any({ description: 'The frequency in which charges recur.' }),
      ]),
    ),
  },
  { ref: 'RecurringCharge', description: 'Specifies whether charges for devices are recurring.' },
)

export type RecurringCharge = Static<typeof RecurringChargeSchema>

export const RecurringChargesSchema = Type.Array(RecurringChargeSchema, { ref: 'RecurringCharges' })

export type RecurringCharges = Static<typeof RecurringChargesSchema>

export const OfferingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        OfferingIdentifierSchema,
        Type.Any({ description: 'The ID that corresponds to a device offering.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A string that describes the offering.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        OfferingTypeSchema,
        Type.Any({
          description: 'The type of offering (for example, <code>RECURRING</code>) for a device.',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        DevicePlatformSchema,
        Type.Any({
          description:
            'The platform of the device (for example, <code>ANDROID</code> or <code>IOS</code>).',
        }),
      ]),
    ),
    recurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargesSchema,
        Type.Any({
          description: 'Specifies whether there are recurring charges for the offering.',
        }),
      ]),
    ),
  },
  { ref: 'Offering', description: 'Represents the metadata of a device offering.' },
)

export type Offering = Static<typeof OfferingSchema>

export const OfferingStatusSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        OfferingTransactionTypeSchema,
        Type.Any({ description: 'The type specified for the offering status.' }),
      ]),
    ),
    offering: Type.Optional(
      Type.Intersect([
        OfferingSchema,
        Type.Any({ description: 'Represents the metadata of an offering status.' }),
      ]),
    ),
    quantity: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of available devices in the offering.' }),
      ]),
    ),
    effectiveOn: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which the offering is effective.' }),
      ]),
    ),
  },
  { ref: 'OfferingStatus', description: 'The status of the offering.' },
)

export type OfferingStatus = Static<typeof OfferingStatusSchema>

export const OfferingStatusMapSchema = Type.Record(Type.String(), OfferingStatusSchema, {
  ref: 'OfferingStatusMap',
})

export type OfferingStatusMap = Static<typeof OfferingStatusMapSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 4,
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetOfferingStatusResultSchema = Type.Object(
  {
    current: Type.Optional(
      Type.Intersect([
        OfferingStatusMapSchema,
        Type.Any({
          description: 'When specified, gets the offering status for the current period.',
        }),
      ]),
    ),
    nextPeriod: Type.Optional(
      Type.Intersect([
        OfferingStatusMapSchema,
        Type.Any({ description: 'When specified, gets the offering status for the next period.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetOfferingStatusResult',
    description: 'Returns the status result for a device offering.',
    examples: [
      {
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
    ],
  },
)

export type GetOfferingStatusResult = Static<typeof GetOfferingStatusResultSchema>

export const GetOfferingStatusRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetOfferingStatusRequest',
    description:
      'Represents the request to retrieve the offering status for the specified customer or account.',
  },
)

export type GetOfferingStatusRequest = Static<typeof GetOfferingStatusRequestSchema>

export const NotEligibleExceptionSchema = Type.Any({ ref: 'NotEligibleException' })

export type NotEligibleException = Static<typeof NotEligibleExceptionSchema>

export const GetProjectResultSchema = Type.Object(
  {
    project: Type.Optional(
      Type.Intersect([
        ProjectSchema,
        Type.Any({ description: 'The project to get information about.' }),
      ]),
    ),
  },
  {
    ref: 'GetProjectResult',
    description: 'Represents the result of a get project request.',
    examples: [
      {
        project: {
          name: 'My Project',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:5e01a8c7-c861-4c0a-b1d5-12345EXAMPLE',
          created: '1472660939.152',
        },
      },
    ],
  },
)

export type GetProjectResult = Static<typeof GetProjectResultSchema>

export const GetProjectRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The project's ARN." }),
    ]),
  },
  { ref: 'GetProjectRequest', description: 'Represents a request to the get project operation.' },
)

export type GetProjectRequest = Static<typeof GetProjectRequestSchema>

export const GetRemoteAccessSessionResultSchema = Type.Object(
  {
    remoteAccessSession: Type.Optional(
      Type.Intersect([
        RemoteAccessSessionSchema,
        Type.Any({
          description:
            'A container that lists detailed information about the remote access session.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetRemoteAccessSessionResult',
    description:
      'Represents the response from the server that lists detailed information about the remote access session.',
    examples: [{ remoteAccessSession: {} }],
  },
)

export type GetRemoteAccessSessionResult = Static<typeof GetRemoteAccessSessionResultSchema>

export const GetRemoteAccessSessionRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the remote access session about which you want to get session information.',
      }),
    ]),
  },
  {
    ref: 'GetRemoteAccessSessionRequest',
    description:
      'Represents the request to get information about the specified remote access session.',
  },
)

export type GetRemoteAccessSessionRequest = Static<typeof GetRemoteAccessSessionRequestSchema>

export const ExecutionResultCodeSchema = Type.Union(
  [Type.Literal('PARSING_FAILED'), Type.Literal('VPC_ENDPOINT_SETUP_FAILED')],
  { ref: 'ExecutionResultCode' },
)

export type ExecutionResultCode = Static<typeof ExecutionResultCodeSchema>

export const DeviceFilterAttributeSchema = Type.Union(
  [
    Type.Literal('ARN'),
    Type.Literal('PLATFORM'),
    Type.Literal('OS_VERSION'),
    Type.Literal('MODEL'),
    Type.Literal('AVAILABILITY'),
    Type.Literal('FORM_FACTOR'),
    Type.Literal('MANUFACTURER'),
    Type.Literal('REMOTE_ACCESS_ENABLED'),
    Type.Literal('REMOTE_DEBUG_ENABLED'),
    Type.Literal('INSTANCE_ARN'),
    Type.Literal('INSTANCE_LABELS'),
    Type.Literal('FLEET_TYPE'),
  ],
  { ref: 'DeviceFilterAttribute' },
)

export type DeviceFilterAttribute = Static<typeof DeviceFilterAttributeSchema>

export const DeviceFilterValuesSchema = Type.Array(StringSchema, { ref: 'DeviceFilterValues' })

export type DeviceFilterValues = Static<typeof DeviceFilterValuesSchema>

export const DeviceFilterSchema = Type.Object(
  {
    attribute: Type.Intersect([
      DeviceFilterAttributeSchema,
      Type.Any({
        description:
          '<p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>The supported operators for each attribute are provided in the following list.</p> <dl> <dt>ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>PLATFORM</dt> <dd> <p>The device platform. Valid values are ANDROID or IOS.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>OS_VERSION</dt> <dd> <p>The operating system version (for example, 10.3.2).</p> <p>Supported operators: <code>EQUALS</code>, <code>GREATER_THAN</code>, <code>GREATER_THAN_OR_EQUALS</code>, <code>IN</code>, <code>LESS_THAN</code>, <code>LESS_THAN_OR_EQUALS</code>, <code>NOT_IN</code> </p> </dd> <dt>MODEL</dt> <dd> <p>The device model (for example, iPad 5th Gen).</p> <p>Supported operators: <code>CONTAINS</code>, <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>AVAILABILITY</dt> <dd> <p>The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>FORM_FACTOR</dt> <dd> <p>The device form factor. Valid values are PHONE or TABLET.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>MANUFACTURER</dt> <dd> <p>The device manufacturer (for example, Apple).</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>REMOTE_ACCESS_ENABLED</dt> <dd> <p>Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> <dt>REMOTE_DEBUG_ENABLED</dt> <dd> <p>Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE.</p> <p>Supported operators: <code>EQUALS</code> </p> <p>Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </dd> <dt>INSTANCE_ARN</dt> <dd> <p>The Amazon Resource Name (ARN) of the device instance.</p> <p>Supported operators: <code>EQUALS</code>, <code>IN</code>, <code>NOT_IN</code> </p> </dd> <dt>INSTANCE_LABELS</dt> <dd> <p>The label of the device instance.</p> <p>Supported operators: <code>CONTAINS</code> </p> </dd> <dt>FLEET_TYPE</dt> <dd> <p>The fleet type. Valid values are PUBLIC or PRIVATE.</p> <p>Supported operators: <code>EQUALS</code> </p> </dd> </dl>',
      }),
    ]),
    operator: Type.Intersect([
      RuleOperatorSchema,
      Type.Any({
        description:
          "Specifies how Device Farm compares the filter's attribute to the value. See the attribute descriptions.",
      }),
    ]),
    values: Type.Intersect([
      DeviceFilterValuesSchema,
      Type.Any({
        description:
          '<p>An array of one or more filter values used in a device filter.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'DeviceFilter',
    description:
      '<p>Represents a device filter used to select a set of devices to be included in a test run. This data structure is passed in as the <code>deviceSelectionConfiguration</code> parameter to <code>ScheduleRun</code>. For an example of the JSON request syntax, see <a>ScheduleRun</a>.</p> <p>It is also passed in as the <code>filters</code> parameter to <code>ListDevices</code>. For an example of the JSON request syntax, see <a>ListDevices</a>.</p>',
  },
)

export type DeviceFilter = Static<typeof DeviceFilterSchema>

export const DeviceFiltersSchema = Type.Array(DeviceFilterSchema, { ref: 'DeviceFilters' })

export type DeviceFilters = Static<typeof DeviceFiltersSchema>

export const DeviceSelectionResultSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        DeviceFiltersSchema,
        Type.Any({ description: 'The filters in a device selection result.' }),
      ]),
    ),
    matchedDevicesCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of devices that matched the device filter selection criteria.',
        }),
      ]),
    ),
    maxDevices: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The maximum number of devices to be selected by a device filter and included in a test run.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeviceSelectionResult',
    description:
      'Contains the run results requested by the device selection configuration and how many devices were returned. For an example of the JSON response syntax, see <a>ScheduleRun</a>.',
  },
)

export type DeviceSelectionResult = Static<typeof DeviceSelectionResultSchema>

export const RunSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The run's ARN." })]),
    ),
    name: Type.Optional(Type.Intersect([NameSchema, Type.Any({ description: "The run's name." })])),
    type: Type.Optional(
      Type.Intersect([
        TestTypeSchema,
        Type.Any({
          description:
            "<p>The run's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        DevicePlatformSchema,
        Type.Any({
          description:
            "<p>The run's platform.</p> <p>Allowed values include:</p> <ul> <li> <p>ANDROID</p> </li> <li> <p>IOS</p> </li> </ul>",
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the run was created.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            "<p>The run's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({
          description:
            "<p>The run's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
        }),
      ]),
    ),
    started: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The run's start time." })]),
    ),
    stopped: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The run's stop time." })]),
    ),
    counters: Type.Optional(
      Type.Intersect([CountersSchema, Type.Any({ description: "The run's result counters." })]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the run's result." }),
      ]),
    ),
    totalJobs: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of jobs for the run.' }),
      ]),
    ),
    completedJobs: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The total number of completed jobs.' }),
      ]),
    ),
    billingMethod: Type.Optional(
      Type.Intersect([
        BillingMethodSchema,
        Type.Any({
          description:
            '<p>Specifies the billing method for a test run: <code>metered</code> or <code>unmetered</code>. If the parameter is not specified, the default value is <code>metered</code>.</p> <note> <p>If you have unmetered device slots, you must set this to <code>unmetered</code> to use them. Otherwise, the run is counted toward metered device minutes.</p> </note>',
        }),
      ]),
    ),
    deviceMinutes: Type.Optional(
      Type.Intersect([
        DeviceMinutesSchema,
        Type.Any({
          description: 'Represents the total (metered or unmetered) minutes used by the test run.',
        }),
      ]),
    ),
    networkProfile: Type.Optional(
      Type.Intersect([
        NetworkProfileSchema,
        Type.Any({ description: 'The network profile being used for a test run.' }),
      ]),
    ),
    parsingResultUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Read-only URL for an object in an S3 bucket where you can get the parsing results of the test package. If the test package doesn't parse, the reason why it doesn't parse appears in the file that this URL points to.",
        }),
      ]),
    ),
    resultCode: Type.Optional(
      Type.Intersect([
        ExecutionResultCodeSchema,
        Type.Any({
          description:
            'Supporting field for the result field. Set only if <code>result</code> is <code>SKIPPED</code>. <code>PARSING_FAILED</code> if the result is skipped because of test package parsing failure.',
        }),
      ]),
    ),
    seed: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'For fuzz tests, this is a seed to use for randomizing the UI fuzz test. Using the same seed value between tests ensures identical event sequences.',
        }),
      ]),
    ),
    appUpload: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'An app to upload or that has been uploaded.' }),
      ]),
    ),
    eventCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'For fuzz tests, this is the number of events, between 1 and 10000, that the UI fuzz test should perform.',
        }),
      ]),
    ),
    jobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({ description: 'The number of minutes the job executes before it times out.' }),
      ]),
    ),
    devicePoolArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the device pool for the run.' }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Information about the locale that is used for the run.' }),
      ]),
    ),
    radios: Type.Optional(
      Type.Intersect([
        RadiosSchema,
        Type.Any({ description: 'Information about the radio states for the run.' }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({ description: 'Information about the location that is used for the run.' }),
      ]),
    ),
    customerArtifactPaths: Type.Optional(
      Type.Intersect([
        CustomerArtifactPathsSchema,
        Type.Any({
          description: 'Output <code>CustomerArtifactPaths</code> object for the test run.',
        }),
      ]),
    ),
    webUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Device Farm console URL for the recording of the run.' }),
      ]),
    ),
    skipAppResign: Type.Optional(
      Type.Intersect([
        SkipAppResignSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
        }),
      ]),
    ),
    testSpecArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the YAML-formatted test specification for the run.' }),
      ]),
    ),
    deviceSelectionResult: Type.Optional(
      Type.Intersect([
        DeviceSelectionResultSchema,
        Type.Any({
          description: 'The results of a device filter used to select the devices for a test run.',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  {
    ref: 'Run',
    description:
      'Represents a test run on a set of devices with a given app package, test parameters, and so on.',
  },
)

export type Run = Static<typeof RunSchema>

export const GetRunResultSchema = Type.Object(
  {
    run: Type.Optional(
      Type.Intersect([RunSchema, Type.Any({ description: 'The run to get results from.' })]),
    ),
  },
  {
    ref: 'GetRunResult',
    description: 'Represents the result of a get run request.',
    examples: [
      {
        run: {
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
      },
    ],
  },
)

export type GetRunResult = Static<typeof GetRunResultSchema>

export const GetRunRequestSchema = Type.Object(
  { arn: Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The run's ARN." })]) },
  { ref: 'GetRunRequest', description: 'Represents a request to the get run operation.' },
)

export type GetRunRequest = Static<typeof GetRunRequestSchema>

export const SuiteSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The suite's ARN." })]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The suite's name." })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TestTypeSchema,
        Type.Any({
          description:
            "<p>The suite's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER </p> <note> <p>Only available for Android; an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the suite was created.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            "<p>The suite's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({
          description:
            "<p>The suite's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
        }),
      ]),
    ),
    started: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The suite's start time." })]),
    ),
    stopped: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The suite's stop time." })]),
    ),
    counters: Type.Optional(
      Type.Intersect([CountersSchema, Type.Any({ description: "The suite's result counters." })]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the suite's result." }),
      ]),
    ),
    deviceMinutes: Type.Optional(
      Type.Intersect([
        DeviceMinutesSchema,
        Type.Any({
          description:
            'Represents the total (metered or unmetered) minutes used by the test suite.',
        }),
      ]),
    ),
  },
  { ref: 'Suite', description: 'Represents a collection of one or more tests.' },
)

export type Suite = Static<typeof SuiteSchema>

export const GetSuiteResultSchema = Type.Object(
  {
    suite: Type.Optional(
      Type.Intersect([
        SuiteSchema,
        Type.Any({ description: 'A collection of one or more tests.' }),
      ]),
    ),
  },
  {
    ref: 'GetSuiteResult',
    description: 'Represents the result of a get suite request.',
    examples: [{ suite: {} }],
  },
)

export type GetSuiteResult = Static<typeof GetSuiteResultSchema>

export const GetSuiteRequestSchema = Type.Object(
  {
    arn: Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The suite's ARN." })]),
  },
  { ref: 'GetSuiteRequest', description: 'Represents a request to the get suite operation.' },
)

export type GetSuiteRequest = Static<typeof GetSuiteRequestSchema>

export const TestSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The test's ARN." })]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The test's name." })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TestTypeSchema,
        Type.Any({
          description:
            "<p>The test's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>BUILTIN_FUZZ</p> </li> <li> <p>BUILTIN_EXPLORER</p> <note> <p>For Android, an app explorer that traverses an Android app, interacting with it and capturing screenshots at the same time.</p> </note> </li> <li> <p>APPIUM_JAVA_JUNIT</p> </li> <li> <p>APPIUM_JAVA_TESTNG</p> </li> <li> <p>APPIUM_PYTHON</p> </li> <li> <p>APPIUM_NODE</p> </li> <li> <p>APPIUM_RUBY</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG</p> </li> <li> <p>APPIUM_WEB_PYTHON</p> </li> <li> <p>APPIUM_WEB_NODE</p> </li> <li> <p>APPIUM_WEB_RUBY</p> </li> <li> <p>CALABASH</p> </li> <li> <p>INSTRUMENTATION</p> </li> <li> <p>UIAUTOMATION</p> </li> <li> <p>UIAUTOMATOR</p> </li> <li> <p>XCTEST</p> </li> <li> <p>XCTEST_UI</p> </li> </ul>",
        }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'When the test was created.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            "<p>The test's status.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PENDING_CONCURRENCY</p> </li> <li> <p>PENDING_DEVICE</p> </li> <li> <p>PROCESSING</p> </li> <li> <p>SCHEDULING</p> </li> <li> <p>PREPARING</p> </li> <li> <p>RUNNING</p> </li> <li> <p>COMPLETED</p> </li> <li> <p>STOPPING</p> </li> </ul>",
        }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({
          description:
            "<p>The test's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
        }),
      ]),
    ),
    started: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The test's start time." })]),
    ),
    stopped: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: "The test's stop time." })]),
    ),
    counters: Type.Optional(
      Type.Intersect([CountersSchema, Type.Any({ description: "The test's result counters." })]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the test's result." }),
      ]),
    ),
    deviceMinutes: Type.Optional(
      Type.Intersect([
        DeviceMinutesSchema,
        Type.Any({
          description: 'Represents the total (metered or unmetered) minutes used by the test.',
        }),
      ]),
    ),
  },
  { ref: 'Test', description: 'Represents a condition that is evaluated.' },
)

export type Test = Static<typeof TestSchema>

export const GetTestResultSchema = Type.Object(
  {
    test: Type.Optional(
      Type.Intersect([
        TestSchema,
        Type.Any({ description: 'A test condition that is evaluated.' }),
      ]),
    ),
  },
  {
    ref: 'GetTestResult',
    description: 'Represents the result of a get test request.',
    examples: [{ test: {} }],
  },
)

export type GetTestResult = Static<typeof GetTestResultSchema>

export const GetTestRequestSchema = Type.Object(
  { arn: Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The test's ARN." })]) },
  { ref: 'GetTestRequest', description: 'Represents a request to the get test operation.' },
)

export type GetTestRequest = Static<typeof GetTestRequestSchema>

export const GetTestGridProjectResultSchema = Type.Object(
  {
    testGridProject: Type.Optional(
      Type.Intersect([
        TestGridProjectSchema,
        Type.Any({ description: 'A <a>TestGridProject</a>.' }),
      ]),
    ),
  },
  { ref: 'GetTestGridProjectResult' },
)

export type GetTestGridProjectResult = Static<typeof GetTestGridProjectResultSchema>

export const GetTestGridProjectRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({
        description:
          'The ARN of the Selenium testing project, from either <a>CreateTestGridProject</a> or <a>ListTestGridProjects</a>.',
      }),
    ]),
  },
  { ref: 'GetTestGridProjectRequest' },
)

export type GetTestGridProjectRequest = Static<typeof GetTestGridProjectRequestSchema>

export const TestGridSessionStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('CLOSED'), Type.Literal('ERRORED')],
  { ref: 'TestGridSessionStatus' },
)

export type TestGridSessionStatus = Static<typeof TestGridSessionStatusSchema>

export const TestGridSessionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([DeviceFarmArnSchema, Type.Any({ description: 'The ARN of the session.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        TestGridSessionStatusSchema,
        Type.Any({ description: 'The state of the session.' }),
      ]),
    ),
    created: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the session was started.' }),
      ]),
    ),
    ended: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'The time the session ended.' })]),
    ),
    billingMinutes: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The number of billed minutes that were used for this session. ' }),
      ]),
    ),
    seleniumProperties: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A JSON object of options and parameters passed to the Selenium WebDriver.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestGridSession',
    description:
      'A <a>TestGridSession</a> is a single instance of a browser launched from the URL provided by a call to <a>CreateTestGridUrl</a>.',
  },
)

export type TestGridSession = Static<typeof TestGridSessionSchema>

export const GetTestGridSessionResultSchema = Type.Object(
  {
    testGridSession: Type.Optional(
      Type.Intersect([
        TestGridSessionSchema,
        Type.Any({ description: 'The <a>TestGridSession</a> that was requested.' }),
      ]),
    ),
  },
  { ref: 'GetTestGridSessionResult' },
)

export type GetTestGridSessionResult = Static<typeof GetTestGridSessionResultSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 128,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const GetTestGridSessionRequestSchema = Type.Object(
  {
    projectArn: Type.Optional(
      Type.Intersect([
        DeviceFarmArnSchema,
        Type.Any({
          description:
            'The ARN for the project that this session belongs to. See <a>CreateTestGridProject</a> and <a>ListTestGridProjects</a>.',
        }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'An ID associated with this session.' }),
      ]),
    ),
    sessionArn: Type.Optional(
      Type.Intersect([
        DeviceFarmArnSchema,
        Type.Any({ description: 'An ARN that uniquely identifies a <a>TestGridSession</a>.' }),
      ]),
    ),
  },
  { ref: 'GetTestGridSessionRequest' },
)

export type GetTestGridSessionRequest = Static<typeof GetTestGridSessionRequestSchema>

export const GetUploadResultSchema = Type.Object(
  {
    upload: Type.Optional(
      Type.Intersect([
        UploadSchema,
        Type.Any({
          description: 'An app or a set of one or more tests to upload or that have been uploaded.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetUploadResult',
    description: 'Represents the result of a get upload request.',
    examples: [{ upload: {} }],
  },
)

export type GetUploadResult = Static<typeof GetUploadResultSchema>

export const GetUploadRequestSchema = Type.Object(
  {
    arn: Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The upload's ARN." })]),
  },
  { ref: 'GetUploadRequest', description: 'Represents a request to the get upload operation.' },
)

export type GetUploadRequest = Static<typeof GetUploadRequestSchema>

export const GetVPCEConfigurationResultSchema = Type.Object(
  {
    vpceConfiguration: Type.Optional(
      Type.Intersect([
        VPCEConfigurationSchema,
        Type.Any({
          description: 'An object that contains information about your VPC endpoint configuration.',
        }),
      ]),
    ),
  },
  { ref: 'GetVPCEConfigurationResult' },
)

export type GetVPCEConfigurationResult = Static<typeof GetVPCEConfigurationResultSchema>

export const GetVPCEConfigurationRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to describe.',
      }),
    ]),
  },
  { ref: 'GetVPCEConfigurationRequest' },
)

export type GetVPCEConfigurationRequest = Static<typeof GetVPCEConfigurationRequestSchema>

export const InstallToRemoteAccessSessionResultSchema = Type.Object(
  {
    appUpload: Type.Optional(
      Type.Intersect([
        UploadSchema,
        Type.Any({ description: 'An app to upload or that has been uploaded.' }),
      ]),
    ),
  },
  {
    ref: 'InstallToRemoteAccessSessionResult',
    description:
      'Represents the response from the server after AWS Device Farm makes a request to install to a remote access session.',
    examples: [{ appUpload: {} }],
  },
)

export type InstallToRemoteAccessSessionResult = Static<
  typeof InstallToRemoteAccessSessionResultSchema
>

export const InstallToRemoteAccessSessionRequestSchema = Type.Object(
  {
    remoteAccessSessionArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the remote access session about which you are requesting information.',
      }),
    ]),
    appArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the app about which you are requesting information.' }),
    ]),
  },
  {
    ref: 'InstallToRemoteAccessSessionRequest',
    description:
      'Represents the request to install an Android application (in .apk format) or an iOS application (in .ipa format) as part of a remote access session.',
  },
)

export type InstallToRemoteAccessSessionRequest = Static<
  typeof InstallToRemoteAccessSessionRequestSchema
>

export const ArtifactTypeSchema = Type.Union(
  [
    Type.Literal('UNKNOWN'),
    Type.Literal('SCREENSHOT'),
    Type.Literal('DEVICE_LOG'),
    Type.Literal('MESSAGE_LOG'),
    Type.Literal('VIDEO_LOG'),
    Type.Literal('RESULT_LOG'),
    Type.Literal('SERVICE_LOG'),
    Type.Literal('WEBKIT_LOG'),
    Type.Literal('INSTRUMENTATION_OUTPUT'),
    Type.Literal('EXERCISER_MONKEY_OUTPUT'),
    Type.Literal('CALABASH_JSON_OUTPUT'),
    Type.Literal('CALABASH_PRETTY_OUTPUT'),
    Type.Literal('CALABASH_STANDARD_OUTPUT'),
    Type.Literal('CALABASH_JAVA_XML_OUTPUT'),
    Type.Literal('AUTOMATION_OUTPUT'),
    Type.Literal('APPIUM_SERVER_OUTPUT'),
    Type.Literal('APPIUM_JAVA_OUTPUT'),
    Type.Literal('APPIUM_JAVA_XML_OUTPUT'),
    Type.Literal('APPIUM_PYTHON_OUTPUT'),
    Type.Literal('APPIUM_PYTHON_XML_OUTPUT'),
    Type.Literal('EXPLORER_EVENT_LOG'),
    Type.Literal('EXPLORER_SUMMARY_LOG'),
    Type.Literal('APPLICATION_CRASH_REPORT'),
    Type.Literal('XCTEST_LOG'),
    Type.Literal('VIDEO'),
    Type.Literal('CUSTOMER_ARTIFACT'),
    Type.Literal('CUSTOMER_ARTIFACT_LOG'),
    Type.Literal('TESTSPEC_OUTPUT'),
  ],
  { ref: 'ArtifactType' },
)

export type ArtifactType = Static<typeof ArtifactTypeSchema>

export const URLSchema = Type.String({ ref: 'URL', minLength: 0, maxLength: 2048 })

export type URL = Static<typeof URLSchema>

export const ArtifactSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The artifact's ARN." })]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The artifact's name." })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        ArtifactTypeSchema,
        Type.Any({
          description:
            "<p>The artifact's type.</p> <p>Allowed values include the following:</p> <ul> <li> <p>UNKNOWN</p> </li> <li> <p>SCREENSHOT</p> </li> <li> <p>DEVICE_LOG</p> </li> <li> <p>MESSAGE_LOG</p> </li> <li> <p>VIDEO_LOG</p> </li> <li> <p>RESULT_LOG</p> </li> <li> <p>SERVICE_LOG</p> </li> <li> <p>WEBKIT_LOG</p> </li> <li> <p>INSTRUMENTATION_OUTPUT</p> </li> <li> <p>EXERCISER_MONKEY_OUTPUT: the artifact (log) generated by an Android fuzz test.</p> </li> <li> <p>CALABASH_JSON_OUTPUT</p> </li> <li> <p>CALABASH_PRETTY_OUTPUT</p> </li> <li> <p>CALABASH_STANDARD_OUTPUT</p> </li> <li> <p>CALABASH_JAVA_XML_OUTPUT</p> </li> <li> <p>AUTOMATION_OUTPUT</p> </li> <li> <p>APPIUM_SERVER_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_OUTPUT</p> </li> <li> <p>APPIUM_JAVA_XML_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_OUTPUT</p> </li> <li> <p>APPIUM_PYTHON_XML_OUTPUT</p> </li> <li> <p>EXPLORER_EVENT_LOG</p> </li> <li> <p>EXPLORER_SUMMARY_LOG</p> </li> <li> <p>APPLICATION_CRASH_REPORT</p> </li> <li> <p>XCTEST_LOG</p> </li> <li> <p>VIDEO</p> </li> <li> <p>CUSTOMER_ARTIFACT</p> </li> <li> <p>CUSTOMER_ARTIFACT_LOG</p> </li> <li> <p>TESTSPEC_OUTPUT</p> </li> </ul>",
        }),
      ]),
    ),
    extension: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The artifact's file extension." })]),
    ),
    url: Type.Optional(
      Type.Intersect([
        URLSchema,
        Type.Any({
          description:
            "The presigned Amazon S3 URL that can be used with a GET request to download the artifact's file.",
        }),
      ]),
    ),
  },
  {
    ref: 'Artifact',
    description:
      'Represents the output of a test. Examples of artifacts include logs and screenshots.',
  },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ArtifactsSchema = Type.Array(ArtifactSchema, { ref: 'Artifacts' })

export type Artifacts = Static<typeof ArtifactsSchema>

export const ListArtifactsResultSchema = Type.Object(
  {
    artifacts: Type.Optional(
      Type.Intersect([
        ArtifactsSchema,
        Type.Any({ description: 'Information about the artifacts.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListArtifactsResult',
    description: 'Represents the result of a list artifacts operation.',
  },
)

export type ListArtifactsResult = Static<typeof ListArtifactsResultSchema>

export const ArtifactCategorySchema = Type.Union(
  [Type.Literal('SCREENSHOT'), Type.Literal('FILE'), Type.Literal('LOG')],
  { ref: 'ArtifactCategory' },
)

export type ArtifactCategory = Static<typeof ArtifactCategorySchema>

export const ListArtifactsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The run, job, suite, or test ARN.' }),
    ]),
    type: Type.Intersect([
      ArtifactCategorySchema,
      Type.Any({
        description:
          "<p>The artifacts' type.</p> <p>Allowed values include:</p> <ul> <li> <p>FILE</p> </li> <li> <p>LOG</p> </li> <li> <p>SCREENSHOT</p> </li> </ul>",
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListArtifactsRequest',
    description: 'Represents a request to the list artifacts operation.',
  },
)

export type ListArtifactsRequest = Static<typeof ListArtifactsRequestSchema>

export const ListDeviceInstancesResultSchema = Type.Object(
  {
    deviceInstances: Type.Optional(
      Type.Intersect([
        DeviceInstancesSchema,
        Type.Any({
          description: 'An object that contains information about your device instances.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListDeviceInstancesResult' },
)

export type ListDeviceInstancesResult = Static<typeof ListDeviceInstancesResultSchema>

export const ListDeviceInstancesRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An integer that specifies the maximum number of items you want to return in the API response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListDeviceInstancesRequest' },
)

export type ListDeviceInstancesRequest = Static<typeof ListDeviceInstancesRequestSchema>

export const DevicePoolsSchema = Type.Array(DevicePoolSchema, { ref: 'DevicePools' })

export type DevicePools = Static<typeof DevicePoolsSchema>

export const ListDevicePoolsResultSchema = Type.Object(
  {
    devicePools: Type.Optional(
      Type.Intersect([
        DevicePoolsSchema,
        Type.Any({ description: 'Information about the device pools.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDevicePoolsResult',
    description: 'Represents the result of a list device pools request.',
    examples: [
      {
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
    ],
  },
)

export type ListDevicePoolsResult = Static<typeof ListDevicePoolsResultSchema>

export const ListDevicePoolsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: 'The project ARN.' })]),
    type: Type.Optional(
      Type.Intersect([
        DevicePoolTypeSchema,
        Type.Any({
          description:
            "<p>The device pools' type.</p> <p>Allowed values include:</p> <ul> <li> <p>CURATED: A device pool that is created and managed by AWS Device Farm.</p> </li> <li> <p>PRIVATE: A device pool that is created and managed by the device pool developer.</p> </li> </ul>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDevicePoolsRequest',
    description: 'Represents the result of a list device pools request.',
  },
)

export type ListDevicePoolsRequest = Static<typeof ListDevicePoolsRequestSchema>

export const DevicesSchema = Type.Array(DeviceSchema, { ref: 'Devices' })

export type Devices = Static<typeof DevicesSchema>

export const ListDevicesResultSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Intersect([DevicesSchema, Type.Any({ description: 'Information about the devices.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDevicesResult',
    description: 'Represents the result of a list devices operation.',
    examples: [{}],
  },
)

export type ListDevicesResult = Static<typeof ListDevicesResultSchema>

export const ListDevicesRequestSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        DeviceFiltersSchema,
        Type.Any({
          description:
            '<p>Used to select a set of devices. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p>Attribute: The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this attribute is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p>Operator: The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p>Values: An array of one or more filter values.</p> <ul> <li> <p>The IN and NOT_IN operators take a values array that has one or more elements.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> <li> <p>In a request, the AVAILABILITY attribute takes the following values: AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListDevicesRequest', description: 'Represents the result of a list devices request.' },
)

export type ListDevicesRequest = Static<typeof ListDevicesRequestSchema>

export const InstanceProfilesSchema = Type.Array(InstanceProfileSchema, { ref: 'InstanceProfiles' })

export type InstanceProfiles = Static<typeof InstanceProfilesSchema>

export const ListInstanceProfilesResultSchema = Type.Object(
  {
    instanceProfiles: Type.Optional(
      Type.Intersect([
        InstanceProfilesSchema,
        Type.Any({
          description: 'An object that contains information about your instance profiles.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that can be used in the next call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceProfilesResult' },
)

export type ListInstanceProfilesResult = Static<typeof ListInstanceProfilesResultSchema>

export const ListInstanceProfilesRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An integer that specifies the maximum number of items you want to return in the API response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListInstanceProfilesRequest' },
)

export type ListInstanceProfilesRequest = Static<typeof ListInstanceProfilesRequestSchema>

export const JobsSchema = Type.Array(JobSchema, { ref: 'Jobs' })

export type Jobs = Static<typeof JobsSchema>

export const ListJobsResultSchema = Type.Object(
  {
    jobs: Type.Optional(
      Type.Intersect([JobsSchema, Type.Any({ description: 'Information about the jobs.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsResult', description: 'Represents the result of a list jobs request.' },
)

export type ListJobsResult = Static<typeof ListJobsResultSchema>

export const ListJobsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The run's Amazon Resource Name (ARN)." }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsRequest', description: 'Represents a request to the list jobs operation.' },
)

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const NetworkProfilesSchema = Type.Array(NetworkProfileSchema, { ref: 'NetworkProfiles' })

export type NetworkProfiles = Static<typeof NetworkProfilesSchema>

export const ListNetworkProfilesResultSchema = Type.Object(
  {
    networkProfiles: Type.Optional(
      Type.Intersect([
        NetworkProfilesSchema,
        Type.Any({ description: 'A list of the available network profiles.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListNetworkProfilesResult' },
)

export type ListNetworkProfilesResult = Static<typeof ListNetworkProfilesResultSchema>

export const ListNetworkProfilesRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to list network profiles.',
      }),
    ]),
    type: Type.Optional(
      Type.Intersect([
        NetworkProfileTypeSchema,
        Type.Any({
          description:
            'The type of network profile to return information about. Valid values are listed here.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListNetworkProfilesRequest' },
)

export type ListNetworkProfilesRequest = Static<typeof ListNetworkProfilesRequestSchema>

export const OfferingPromotionIdentifierSchema = Type.String({
  ref: 'OfferingPromotionIdentifier',
  minLength: 4,
})

export type OfferingPromotionIdentifier = Static<typeof OfferingPromotionIdentifierSchema>

export const OfferingPromotionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        OfferingPromotionIdentifierSchema,
        Type.Any({ description: 'The ID of the offering promotion.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A string that describes the offering promotion.' }),
      ]),
    ),
  },
  { ref: 'OfferingPromotion', description: 'Represents information about an offering promotion.' },
)

export type OfferingPromotion = Static<typeof OfferingPromotionSchema>

export const OfferingPromotionsSchema = Type.Array(OfferingPromotionSchema, {
  ref: 'OfferingPromotions',
})

export type OfferingPromotions = Static<typeof OfferingPromotionsSchema>

export const ListOfferingPromotionsResultSchema = Type.Object(
  {
    offeringPromotions: Type.Optional(
      Type.Intersect([
        OfferingPromotionsSchema,
        Type.Any({ description: 'Information about the offering promotions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier to be used in the next call to this operation, to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListOfferingPromotionsResult' },
)

export type ListOfferingPromotionsResult = Static<typeof ListOfferingPromotionsResultSchema>

export const ListOfferingPromotionsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListOfferingPromotionsRequest' },
)

export type ListOfferingPromotionsRequest = Static<typeof ListOfferingPromotionsRequestSchema>

export const TransactionIdentifierSchema = Type.String({
  ref: 'TransactionIdentifier',
  minLength: 32,
})

export type TransactionIdentifier = Static<typeof TransactionIdentifierSchema>

export const OfferingTransactionSchema = Type.Object(
  {
    offeringStatus: Type.Optional(
      Type.Intersect([
        OfferingStatusSchema,
        Type.Any({ description: 'The status of an offering transaction.' }),
      ]),
    ),
    transactionId: Type.Optional(
      Type.Intersect([
        TransactionIdentifierSchema,
        Type.Any({ description: 'The transaction ID of the offering transaction.' }),
      ]),
    ),
    offeringPromotionId: Type.Optional(
      Type.Intersect([
        OfferingPromotionIdentifierSchema,
        Type.Any({ description: 'The ID that corresponds to a device offering promotion.' }),
      ]),
    ),
    createdOn: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date on which an offering transaction was created.' }),
      ]),
    ),
    cost: Type.Optional(
      Type.Intersect([
        MonetaryAmountSchema,
        Type.Any({ description: 'The cost of an offering transaction.' }),
      ]),
    ),
  },
  {
    ref: 'OfferingTransaction',
    description: 'Represents the metadata of an offering transaction.',
  },
)

export type OfferingTransaction = Static<typeof OfferingTransactionSchema>

export const OfferingTransactionsSchema = Type.Array(OfferingTransactionSchema, {
  ref: 'OfferingTransactions',
})

export type OfferingTransactions = Static<typeof OfferingTransactionsSchema>

export const ListOfferingTransactionsResultSchema = Type.Object(
  {
    offeringTransactions: Type.Optional(
      Type.Intersect([
        OfferingTransactionsSchema,
        Type.Any({
          description:
            'The audit log of subscriptions you have purchased and modified through AWS Device Farm.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOfferingTransactionsResult',
    description: 'Returns the transaction log of the specified offerings.',
    examples: [
      {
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
    ],
  },
)

export type ListOfferingTransactionsResult = Static<typeof ListOfferingTransactionsResultSchema>

export const ListOfferingTransactionsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOfferingTransactionsRequest',
    description: 'Represents the request to list the offering transaction history.',
  },
)

export type ListOfferingTransactionsRequest = Static<typeof ListOfferingTransactionsRequestSchema>

export const OfferingsSchema = Type.Array(OfferingSchema, { ref: 'Offerings' })

export type Offerings = Static<typeof OfferingsSchema>

export const ListOfferingsResultSchema = Type.Object(
  {
    offerings: Type.Optional(
      Type.Intersect([
        OfferingsSchema,
        Type.Any({ description: 'A value that represents the list offering results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOfferingsResult',
    description: 'Represents the return values of the list of offerings.',
    examples: [
      {
        offerings: [
          {
            type: 'RECURRING',
            description: 'iOS Unmetered Device Slot',
            id: 'A53D4D73-A6F6-4B82-A0B0-12345EXAMPLE',
            platform: 'IOS',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
          {
            type: 'RECURRING',
            description: 'Android Unmetered Device Slot',
            id: '8980F81C-00D7-469D-8EC6-12345EXAMPLE',
            platform: 'ANDROID',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
          {
            type: 'RECURRING',
            description: 'Android Remote Access Unmetered Device Slot',
            id: 'D68B3C05-1BA6-4360-BC69-12345EXAMPLE',
            platform: 'ANDROID',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
          {
            type: 'RECURRING',
            description: 'iOS Remote Access Unmetered Device Slot',
            id: '552B4DAD-A6C9-45C4-94FB-12345EXAMPLE',
            platform: 'IOS',
            recurringCharges: [
              { cost: { amount: 250, currencyCode: 'USD' }, frequency: 'MONTHLY' },
            ],
          },
        ],
      },
    ],
  },
)

export type ListOfferingsResult = Static<typeof ListOfferingsResultSchema>

export const ListOfferingsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListOfferingsRequest', description: 'Represents the request to list all offerings.' },
)

export type ListOfferingsRequest = Static<typeof ListOfferingsRequestSchema>

export const ProjectsSchema = Type.Array(ProjectSchema, { ref: 'Projects' })

export type Projects = Static<typeof ProjectsSchema>

export const ListProjectsResultSchema = Type.Object(
  {
    projects: Type.Optional(
      Type.Intersect([
        ProjectsSchema,
        Type.Any({ description: 'Information about the projects.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListProjectsResult',
    description: 'Represents the result of a list projects request.',
    examples: [
      {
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
    ],
  },
)

export type ListProjectsResult = Static<typeof ListProjectsResultSchema>

export const ListProjectsRequestSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of all projects for the AWS account. You can also specify a project ARN.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListProjectsRequest',
    description: 'Represents a request to the list projects operation.',
  },
)

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const RemoteAccessSessionsSchema = Type.Array(RemoteAccessSessionSchema, {
  ref: 'RemoteAccessSessions',
})

export type RemoteAccessSessions = Static<typeof RemoteAccessSessionsSchema>

export const ListRemoteAccessSessionsResultSchema = Type.Object(
  {
    remoteAccessSessions: Type.Optional(
      Type.Intersect([
        RemoteAccessSessionsSchema,
        Type.Any({
          description:
            'A container that represents the metadata from the service about each remote access session you are requesting.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRemoteAccessSessionsResult',
    description:
      'Represents the response from the server after AWS Device Farm makes a request to return information about the remote access session.',
    examples: [{ remoteAccessSessions: [] }],
  },
)

export type ListRemoteAccessSessionsResult = Static<typeof ListRemoteAccessSessionsResultSchema>

export const ListRemoteAccessSessionsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project about which you are requesting information.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRemoteAccessSessionsRequest',
    description: 'Represents the request to return information about the remote access session.',
  },
)

export type ListRemoteAccessSessionsRequest = Static<typeof ListRemoteAccessSessionsRequestSchema>

export const RunsSchema = Type.Array(RunSchema, { ref: 'Runs' })

export type Runs = Static<typeof RunsSchema>

export const ListRunsResultSchema = Type.Object(
  {
    runs: Type.Optional(
      Type.Intersect([RunsSchema, Type.Any({ description: 'Information about the runs.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRunsResult',
    description: 'Represents the result of a list runs request.',
    examples: [
      {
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
    ],
  },
)

export type ListRunsResult = Static<typeof ListRunsResultSchema>

export const ListRunsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to list runs.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListRunsRequest', description: 'Represents a request to the list runs operation.' },
)

export type ListRunsRequest = Static<typeof ListRunsRequestSchema>

export const SampleTypeSchema = Type.Union(
  [
    Type.Literal('CPU'),
    Type.Literal('MEMORY'),
    Type.Literal('THREADS'),
    Type.Literal('RX_RATE'),
    Type.Literal('TX_RATE'),
    Type.Literal('RX'),
    Type.Literal('TX'),
    Type.Literal('NATIVE_FRAMES'),
    Type.Literal('NATIVE_FPS'),
    Type.Literal('NATIVE_MIN_DRAWTIME'),
    Type.Literal('NATIVE_AVG_DRAWTIME'),
    Type.Literal('NATIVE_MAX_DRAWTIME'),
    Type.Literal('OPENGL_FRAMES'),
    Type.Literal('OPENGL_FPS'),
    Type.Literal('OPENGL_MIN_DRAWTIME'),
    Type.Literal('OPENGL_AVG_DRAWTIME'),
    Type.Literal('OPENGL_MAX_DRAWTIME'),
  ],
  { ref: 'SampleType' },
)

export type SampleType = Static<typeof SampleTypeSchema>

export const SampleSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([AmazonResourceNameSchema, Type.Any({ description: "The sample's ARN." })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        SampleTypeSchema,
        Type.Any({
          description:
            "<p>The sample's type.</p> <p>Must be one of the following values:</p> <ul> <li> <p>CPU: A CPU sample type. This is expressed as the app processing CPU time (including child processes) as reported by process, as a percentage.</p> </li> <li> <p>MEMORY: A memory usage sample type. This is expressed as the total proportional set size of an app process, in kilobytes.</p> </li> <li> <p>NATIVE_AVG_DRAWTIME</p> </li> <li> <p>NATIVE_FPS</p> </li> <li> <p>NATIVE_FRAMES</p> </li> <li> <p>NATIVE_MAX_DRAWTIME</p> </li> <li> <p>NATIVE_MIN_DRAWTIME</p> </li> <li> <p>OPENGL_AVG_DRAWTIME</p> </li> <li> <p>OPENGL_FPS</p> </li> <li> <p>OPENGL_FRAMES</p> </li> <li> <p>OPENGL_MAX_DRAWTIME</p> </li> <li> <p>OPENGL_MIN_DRAWTIME</p> </li> <li> <p>RX</p> </li> <li> <p>RX_RATE: The total number of bytes per second (TCP and UDP) that are sent, by app process.</p> </li> <li> <p>THREADS: A threads sample type. This is expressed as the total number of threads per app process.</p> </li> <li> <p>TX</p> </li> <li> <p>TX_RATE: The total number of bytes per second (TCP and UDP) that are received, by app process.</p> </li> </ul>",
        }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        URLSchema,
        Type.Any({
          description:
            "The presigned Amazon S3 URL that can be used with a GET request to download the sample's file.",
        }),
      ]),
    ),
  },
  { ref: 'Sample', description: 'Represents a sample of performance data.' },
)

export type Sample = Static<typeof SampleSchema>

export const SamplesSchema = Type.Array(SampleSchema, { ref: 'Samples' })

export type Samples = Static<typeof SamplesSchema>

export const ListSamplesResultSchema = Type.Object(
  {
    samples: Type.Optional(
      Type.Intersect([SamplesSchema, Type.Any({ description: 'Information about the samples.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSamplesResult',
    description: 'Represents the result of a list samples request.',
    examples: [{ samples: [] }],
  },
)

export type ListSamplesResult = Static<typeof ListSamplesResultSchema>

export const ListSamplesRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the job used to list samples.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListSamplesRequest', description: 'Represents a request to the list samples operation.' },
)

export type ListSamplesRequest = Static<typeof ListSamplesRequestSchema>

export const SuitesSchema = Type.Array(SuiteSchema, { ref: 'Suites' })

export type Suites = Static<typeof SuitesSchema>

export const ListSuitesResultSchema = Type.Object(
  {
    suites: Type.Optional(
      Type.Intersect([SuitesSchema, Type.Any({ description: 'Information about the suites.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListSuitesResult',
    description: 'Represents the result of a list suites request.',
    examples: [{ suites: [] }],
  },
)

export type ListSuitesResult = Static<typeof ListSuitesResultSchema>

export const ListSuitesRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The job's Amazon Resource Name (ARN)." }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListSuitesRequest', description: 'Represents a request to the list suites operation.' },
)

export type ListSuitesRequest = Static<typeof ListSuitesRequestSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'One part of a key-value pair that makes up a tag. A <code>key</code> is a general label that acts like a category for more specific tag values.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The optional part of a key-value pair that makes up a tag. A <code>value</code> acts as a descriptor in a tag category (key).',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'The metadata that you apply to a resource to help you categorize and organize it. Each tag consists of a key and an optional value, both of which you define. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', maxItems: 150 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource or resources for which to list tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TestGridProjectsSchema = Type.Array(TestGridProjectSchema, { ref: 'TestGridProjects' })

export type TestGridProjects = Static<typeof TestGridProjectsSchema>

export const ListTestGridProjectsResultSchema = Type.Object(
  {
    testGridProjects: Type.Optional(
      Type.Intersect([
        TestGridProjectsSchema,
        Type.Any({
          description:
            'The list of TestGridProjects, based on a <a>ListTestGridProjectsRequest</a>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Used for pagination. Pass into <a>ListTestGridProjects</a> to get more results in a paginated request.',
        }),
      ]),
    ),
  },
  { ref: 'ListTestGridProjectsResult' },
)

export type ListTestGridProjectsResult = Static<typeof ListTestGridProjectsResultSchema>

export const MaxPageSizeSchema = Type.Integer({ ref: 'MaxPageSize', minimum: 1, maximum: 1000 })

export type MaxPageSize = Static<typeof MaxPageSizeSchema>

export const ListTestGridProjectsRequestSchema = Type.Object(
  {
    maxResult: Type.Optional(
      Type.Intersect([
        MaxPageSizeSchema,
        Type.Any({ description: 'Return no more than this number of results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'From a response, used to continue a paginated listing. ' }),
      ]),
    ),
  },
  { ref: 'ListTestGridProjectsRequest' },
)

export type ListTestGridProjectsRequest = Static<typeof ListTestGridProjectsRequestSchema>

export const TestGridSessionActionSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The action taken by the session.' })]),
    ),
    started: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the session invoked the action.' }),
      ]),
    ),
    duration: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The time, in milliseconds, that the action took to complete in the browser.',
        }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'HTTP status code returned to the browser when the action was taken.',
        }),
      ]),
    ),
    requestMethod: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'HTTP method that the browser used to make the request.' }),
      ]),
    ),
  },
  {
    ref: 'TestGridSessionAction',
    description: 'An action taken by a <a>TestGridSession</a> browser instance.',
  },
)

export type TestGridSessionAction = Static<typeof TestGridSessionActionSchema>

export const TestGridSessionActionsSchema = Type.Array(TestGridSessionActionSchema, {
  ref: 'TestGridSessionActions',
})

export type TestGridSessionActions = Static<typeof TestGridSessionActionsSchema>

export const ListTestGridSessionActionsResultSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Intersect([
        TestGridSessionActionsSchema,
        Type.Any({ description: 'The action taken by the session.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListTestGridSessionActionsResult' },
)

export type ListTestGridSessionActionsResult = Static<typeof ListTestGridSessionActionsResultSchema>

export const ListTestGridSessionActionsRequestSchema = Type.Object(
  {
    sessionArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({ description: 'The ARN of the session to retrieve.' }),
    ]),
    maxResult: Type.Optional(
      Type.Intersect([
        MaxPageSizeSchema,
        Type.Any({ description: 'The maximum number of sessions to return per response.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListTestGridSessionActionsRequest' },
)

export type ListTestGridSessionActionsRequest = Static<
  typeof ListTestGridSessionActionsRequestSchema
>

export const TestGridSessionArtifactTypeSchema = Type.Union(
  [Type.Literal('UNKNOWN'), Type.Literal('VIDEO'), Type.Literal('SELENIUM_LOG')],
  { ref: 'TestGridSessionArtifactType' },
)

export type TestGridSessionArtifactType = Static<typeof TestGridSessionArtifactTypeSchema>

export const TestGridSessionArtifactSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The file name of the artifact.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([
        TestGridSessionArtifactTypeSchema,
        Type.Any({ description: 'The kind of artifact.' }),
      ]),
    ),
    url: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'A semi-stable URL to the content of the object.' }),
      ]),
    ),
  },
  {
    ref: 'TestGridSessionArtifact',
    description:
      '<p>Artifacts are video and other files that are produced in the process of running a browser in an automated context. </p> <note> <p>Video elements might be broken up into multiple artifacts as they grow in size during creation. </p> </note>',
  },
)

export type TestGridSessionArtifact = Static<typeof TestGridSessionArtifactSchema>

export const TestGridSessionArtifactsSchema = Type.Array(TestGridSessionArtifactSchema, {
  ref: 'TestGridSessionArtifacts',
})

export type TestGridSessionArtifacts = Static<typeof TestGridSessionArtifactsSchema>

export const ListTestGridSessionArtifactsResultSchema = Type.Object(
  {
    artifacts: Type.Optional(
      Type.Intersect([
        TestGridSessionArtifactsSchema,
        Type.Any({
          description: 'A list of test grid session artifacts for a <a>TestGridSession</a>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListTestGridSessionArtifactsResult' },
)

export type ListTestGridSessionArtifactsResult = Static<
  typeof ListTestGridSessionArtifactsResultSchema
>

export const TestGridSessionArtifactCategorySchema = Type.Union(
  [Type.Literal('VIDEO'), Type.Literal('LOG')],
  { ref: 'TestGridSessionArtifactCategory' },
)

export type TestGridSessionArtifactCategory = Static<typeof TestGridSessionArtifactCategorySchema>

export const ListTestGridSessionArtifactsRequestSchema = Type.Object(
  {
    sessionArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({ description: 'The ARN of a <a>TestGridSession</a>. ' }),
    ]),
    type: Type.Optional(
      Type.Intersect([
        TestGridSessionArtifactCategorySchema,
        Type.Any({ description: 'Limit results to a specified type of artifact.' }),
      ]),
    ),
    maxResult: Type.Optional(
      Type.Intersect([
        MaxPageSizeSchema,
        Type.Any({ description: 'The maximum number of results to be returned by a request.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListTestGridSessionArtifactsRequest' },
)

export type ListTestGridSessionArtifactsRequest = Static<
  typeof ListTestGridSessionArtifactsRequestSchema
>

export const TestGridSessionsSchema = Type.Array(TestGridSessionSchema, { ref: 'TestGridSessions' })

export type TestGridSessions = Static<typeof TestGridSessionsSchema>

export const ListTestGridSessionsResultSchema = Type.Object(
  {
    testGridSessions: Type.Optional(
      Type.Intersect([
        TestGridSessionsSchema,
        Type.Any({
          description:
            'The sessions that match the criteria in a <a>ListTestGridSessionsRequest</a>. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListTestGridSessionsResult' },
)

export type ListTestGridSessionsResult = Static<typeof ListTestGridSessionsResultSchema>

export const ListTestGridSessionsRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({ description: 'ARN of a <a>TestGridProject</a>.' }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        TestGridSessionStatusSchema,
        Type.Any({ description: 'Return only sessions in this state.' }),
      ]),
    ),
    creationTimeAfter: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Return only sessions created after this time.' }),
      ]),
    ),
    creationTimeBefore: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Return only sessions created before this time.' }),
      ]),
    ),
    endTimeAfter: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Return only sessions that ended after this time.' }),
      ]),
    ),
    endTimeBefore: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Return only sessions that ended before this time.' }),
      ]),
    ),
    maxResult: Type.Optional(
      Type.Intersect([
        MaxPageSizeSchema,
        Type.Any({ description: 'Return only this many results at a time.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListTestGridSessionsRequest' },
)

export type ListTestGridSessionsRequest = Static<typeof ListTestGridSessionsRequestSchema>

export const TestsSchema = Type.Array(TestSchema, { ref: 'Tests' })

export type Tests = Static<typeof TestsSchema>

export const ListTestsResultSchema = Type.Object(
  {
    tests: Type.Optional(
      Type.Intersect([TestsSchema, Type.Any({ description: 'Information about the tests.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTestsResult',
    description: 'Represents the result of a list tests request.',
    examples: [{ tests: [] }],
  },
)

export type ListTestsResult = Static<typeof ListTestsResultSchema>

export const ListTestsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The test suite's Amazon Resource Name (ARN)." }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListTestsRequest', description: 'Represents a request to the list tests operation.' },
)

export type ListTestsRequest = Static<typeof ListTestsRequestSchema>

export const ProblemDetailSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: "The problem detail's ARN." }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: "The problem detail's name." })]),
    ),
  },
  { ref: 'ProblemDetail', description: 'Information about a problem detail.' },
)

export type ProblemDetail = Static<typeof ProblemDetailSchema>

export const ProblemSchema = Type.Object(
  {
    run: Type.Optional(
      Type.Intersect([
        ProblemDetailSchema,
        Type.Any({ description: 'Information about the associated run.' }),
      ]),
    ),
    job: Type.Optional(
      Type.Intersect([
        ProblemDetailSchema,
        Type.Any({ description: 'Information about the associated job.' }),
      ]),
    ),
    suite: Type.Optional(
      Type.Intersect([
        ProblemDetailSchema,
        Type.Any({ description: 'Information about the associated suite.' }),
      ]),
    ),
    test: Type.Optional(
      Type.Intersect([
        ProblemDetailSchema,
        Type.Any({ description: 'Information about the associated test.' }),
      ]),
    ),
    device: Type.Optional(
      Type.Intersect([
        DeviceSchema,
        Type.Any({ description: 'Information about the associated device.' }),
      ]),
    ),
    result: Type.Optional(
      Type.Intersect([
        ExecutionResultSchema,
        Type.Any({
          description:
            "<p>The problem's result.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the problem's result." }),
      ]),
    ),
  },
  { ref: 'Problem', description: 'Represents a specific warning or failure.' },
)

export type Problem = Static<typeof ProblemSchema>

export const ProblemsSchema = Type.Array(ProblemSchema, { ref: 'Problems' })

export type Problems = Static<typeof ProblemsSchema>

export const UniqueProblemSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: "A message about the unique problems' result." }),
      ]),
    ),
    problems: Type.Optional(
      Type.Intersect([
        ProblemsSchema,
        Type.Any({ description: 'Information about the problems.' }),
      ]),
    ),
  },
  {
    ref: 'UniqueProblem',
    description: 'A collection of one or more problems, grouped by their result.',
  },
)

export type UniqueProblem = Static<typeof UniqueProblemSchema>

export const UniqueProblemsSchema = Type.Array(UniqueProblemSchema, { ref: 'UniqueProblems' })

export type UniqueProblems = Static<typeof UniqueProblemsSchema>

export const UniqueProblemsByExecutionResultMapSchema = Type.Record(
  Type.String(),
  UniqueProblemsSchema,
  { ref: 'UniqueProblemsByExecutionResultMap' },
)

export type UniqueProblemsByExecutionResultMap = Static<
  typeof UniqueProblemsByExecutionResultMapSchema
>

export const ListUniqueProblemsResultSchema = Type.Object(
  {
    uniqueProblems: Type.Optional(
      Type.Intersect([
        UniqueProblemsByExecutionResultMapSchema,
        Type.Any({
          description:
            '<p>Information about the unique problems.</p> <p>Allowed values include:</p> <ul> <li> <p>PENDING</p> </li> <li> <p>PASSED</p> </li> <li> <p>WARNED</p> </li> <li> <p>FAILED</p> </li> <li> <p>SKIPPED</p> </li> <li> <p>ERRORED</p> </li> <li> <p>STOPPED</p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUniqueProblemsResult',
    description: 'Represents the result of a list unique problems request.',
    examples: [{ uniqueProblems: {} }],
  },
)

export type ListUniqueProblemsResult = Static<typeof ListUniqueProblemsResultSchema>

export const ListUniqueProblemsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: "The unique problems' ARNs." }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUniqueProblemsRequest',
    description: 'Represents a request to the list unique problems operation.',
  },
)

export type ListUniqueProblemsRequest = Static<typeof ListUniqueProblemsRequestSchema>

export const UploadsSchema = Type.Array(UploadSchema, { ref: 'Uploads' })

export type Uploads = Static<typeof UploadsSchema>

export const ListUploadsResultSchema = Type.Object(
  {
    uploads: Type.Optional(
      Type.Intersect([UploadsSchema, Type.Any({ description: 'Information about the uploads.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'If the number of items that are returned is significantly large, this is an identifier that is also returned. It can be used in a subsequent call to this operation to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListUploadsResult',
    description: 'Represents the result of a list uploads request.',
    examples: [{ uploads: [] }],
  },
)

export type ListUploadsResult = Static<typeof ListUploadsResultSchema>

export const ListUploadsRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to list uploads.',
      }),
    ]),
    type: Type.Optional(
      Type.Intersect([
        UploadTypeSchema,
        Type.Any({
          description:
            '<p>The type of upload.</p> <p>Must be one of the following values:</p> <ul> <li> <p>ANDROID_APP</p> </li> <li> <p>IOS_APP</p> </li> <li> <p>WEB_APP</p> </li> <li> <p>EXTERNAL_DATA</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_RUBY_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_PACKAGE</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_PACKAGE</p> </li> <li> <p>CALABASH_TEST_PACKAGE</p> </li> <li> <p>INSTRUMENTATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATION_TEST_PACKAGE</p> </li> <li> <p>UIAUTOMATOR_TEST_PACKAGE</p> </li> <li> <p>XCTEST_TEST_PACKAGE</p> </li> <li> <p>XCTEST_UI_TEST_PACKAGE</p> </li> <li> <p>APPIUM_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_NODE_TEST_SPEC</p> </li> <li> <p> APPIUM_RUBY_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_JUNIT_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_JAVA_TESTNG_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_PYTHON_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_NODE_TEST_SPEC</p> </li> <li> <p>APPIUM_WEB_RUBY_TEST_SPEC</p> </li> <li> <p>INSTRUMENTATION_TEST_SPEC</p> </li> <li> <p>XCTEST_UI_TEST_SPEC</p> </li> </ul>',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListUploadsRequest', description: 'Represents a request to the list uploads operation.' },
)

export type ListUploadsRequest = Static<typeof ListUploadsRequestSchema>

export const VPCEConfigurationsSchema = Type.Array(VPCEConfigurationSchema, {
  ref: 'VPCEConfigurations',
})

export type VPCEConfigurations = Static<typeof VPCEConfigurationsSchema>

export const ListVPCEConfigurationsResultSchema = Type.Object(
  {
    vpceConfigurations: Type.Optional(
      Type.Intersect([
        VPCEConfigurationsSchema,
        Type.Any({
          description:
            'An array of <code>VPCEConfiguration</code> objects that contain information about your VPC endpoint configuration.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListVPCEConfigurationsResult' },
)

export type ListVPCEConfigurationsResult = Static<typeof ListVPCEConfigurationsResultSchema>

export const ListVPCEConfigurationsRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'An integer that specifies the maximum number of items you want to return in the API response.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'An identifier that was returned from the previous call to this operation, which can be used to return the next set of items in the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListVPCEConfigurationsRequest' },
)

export type ListVPCEConfigurationsRequest = Static<typeof ListVPCEConfigurationsRequestSchema>

export const PurchaseOfferingResultSchema = Type.Object(
  {
    offeringTransaction: Type.Optional(
      Type.Intersect([
        OfferingTransactionSchema,
        Type.Any({ description: 'Represents the offering transaction for the purchase result.' }),
      ]),
    ),
  },
  {
    ref: 'PurchaseOfferingResult',
    description: 'The result of the purchase offering (for example, success or failure).',
    examples: [
      {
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
    ],
  },
)

export type PurchaseOfferingResult = Static<typeof PurchaseOfferingResultSchema>

export const PurchaseOfferingRequestSchema = Type.Object(
  {
    offeringId: Type.Intersect([
      OfferingIdentifierSchema,
      Type.Any({ description: 'The ID of the offering.' }),
    ]),
    quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of device slots to purchase in an offering request.' }),
    ]),
    offeringPromotionId: Type.Optional(
      Type.Intersect([
        OfferingPromotionIdentifierSchema,
        Type.Any({
          description: 'The ID of the offering promotion to be applied to the purchase.',
        }),
      ]),
    ),
  },
  { ref: 'PurchaseOfferingRequest', description: 'Represents a request for a purchase offering.' },
)

export type PurchaseOfferingRequest = Static<typeof PurchaseOfferingRequestSchema>

export const RenewOfferingResultSchema = Type.Object(
  {
    offeringTransaction: Type.Optional(
      Type.Intersect([
        OfferingTransactionSchema,
        Type.Any({
          description: 'Represents the status of the offering transaction for the renewal.',
        }),
      ]),
    ),
  },
  {
    ref: 'RenewOfferingResult',
    description: 'The result of a renewal offering.',
    examples: [
      {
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
    ],
  },
)

export type RenewOfferingResult = Static<typeof RenewOfferingResultSchema>

export const RenewOfferingRequestSchema = Type.Object(
  {
    offeringId: Type.Intersect([
      OfferingIdentifierSchema,
      Type.Any({ description: 'The ID of a request to renew an offering.' }),
    ]),
    quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The quantity requested in an offering renewal.' }),
    ]),
  },
  { ref: 'RenewOfferingRequest', description: 'A request that represents an offering renewal.' },
)

export type RenewOfferingRequest = Static<typeof RenewOfferingRequestSchema>

export const ScheduleRunResultSchema = Type.Object(
  {
    run: Type.Optional(
      Type.Intersect([
        RunSchema,
        Type.Any({ description: 'Information about the scheduled run.' }),
      ]),
    ),
  },
  {
    ref: 'ScheduleRunResult',
    description: 'Represents the result of a schedule run request.',
    examples: [{ run: {} }],
  },
)

export type ScheduleRunResult = Static<typeof ScheduleRunResultSchema>

export const DeviceSelectionConfigurationSchema = Type.Object(
  {
    filters: Type.Intersect([
      DeviceFiltersSchema,
      Type.Any({
        description:
          '<p>Used to dynamically select a set of devices for a test run. A filter is made up of an attribute, an operator, and one or more values.</p> <ul> <li> <p> <b>Attribute</b> </p> <p>The aspect of a device such as platform or model used as the selection criteria in a device filter.</p> <p>Allowed values include:</p> <ul> <li> <p>ARN: The Amazon Resource Name (ARN) of the device (for example, <code>arn:aws:devicefarm:us-west-2::device:12345Example</code>).</p> </li> <li> <p>PLATFORM: The device platform. Valid values are ANDROID or IOS.</p> </li> <li> <p>OS_VERSION: The operating system version (for example, 10.3.2).</p> </li> <li> <p>MODEL: The device model (for example, iPad 5th Gen).</p> </li> <li> <p>AVAILABILITY: The current availability of the device. Valid values are AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>FORM_FACTOR: The device form factor. Valid values are PHONE or TABLET.</p> </li> <li> <p>MANUFACTURER: The device manufacturer (for example, Apple).</p> </li> <li> <p>REMOTE_ACCESS_ENABLED: Whether the device is enabled for remote access. Valid values are TRUE or FALSE.</p> </li> <li> <p>REMOTE_DEBUG_ENABLED: Whether the device is enabled for remote debugging. Valid values are TRUE or FALSE. Because remote debugging is <a href="https://docs.aws.amazon.com/devicefarm/latest/developerguide/history.html">no longer supported</a>, this filter is ignored.</p> </li> <li> <p>INSTANCE_ARN: The Amazon Resource Name (ARN) of the device instance.</p> </li> <li> <p>INSTANCE_LABELS: The label of the device instance.</p> </li> <li> <p>FLEET_TYPE: The fleet type. Valid values are PUBLIC or PRIVATE.</p> </li> </ul> </li> <li> <p> <b>Operator</b> </p> <p>The filter operator.</p> <ul> <li> <p>The EQUALS operator is available for every attribute except INSTANCE_LABELS.</p> </li> <li> <p>The CONTAINS operator is available for the INSTANCE_LABELS and MODEL attributes.</p> </li> <li> <p>The IN and NOT_IN operators are available for the ARN, OS_VERSION, MODEL, MANUFACTURER, and INSTANCE_ARN attributes.</p> </li> <li> <p>The LESS_THAN, GREATER_THAN, LESS_THAN_OR_EQUALS, and GREATER_THAN_OR_EQUALS operators are also available for the OS_VERSION attribute.</p> </li> </ul> </li> <li> <p> <b>Values</b> </p> <p>An array of one or more filter values.</p> <p class="title"> <b>Operator Values</b> </p> <ul> <li> <p>The IN and NOT_IN operators can take a values array that has more than one element.</p> </li> <li> <p>The other operators require an array with a single element.</p> </li> </ul> <p class="title"> <b>Attribute Values</b> </p> <ul> <li> <p>The PLATFORM attribute can be set to ANDROID or IOS.</p> </li> <li> <p>The AVAILABILITY attribute can be set to AVAILABLE, HIGHLY_AVAILABLE, BUSY, or TEMPORARY_NOT_AVAILABLE.</p> </li> <li> <p>The FORM_FACTOR attribute can be set to PHONE or TABLET.</p> </li> <li> <p>The FLEET_TYPE attribute can be set to PUBLIC or PRIVATE.</p> </li> </ul> </li> </ul>',
      }),
    ]),
    maxDevices: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of devices to be included in a test run.' }),
    ]),
  },
  {
    ref: 'DeviceSelectionConfiguration',
    description:
      'Represents the device filters used in a test run and the maximum number of devices to be included in the run. It is passed in as the <code>deviceSelectionConfiguration</code> request parameter in <a>ScheduleRun</a>.',
  },
)

export type DeviceSelectionConfiguration = Static<typeof DeviceSelectionConfigurationSchema>

export const AccountsCleanupSchema = Type.Boolean({ ref: 'AccountsCleanup' })

export type AccountsCleanup = Static<typeof AccountsCleanupSchema>

export const AppPackagesCleanupSchema = Type.Boolean({ ref: 'AppPackagesCleanup' })

export type AppPackagesCleanup = Static<typeof AppPackagesCleanupSchema>

export const ExecutionConfigurationSchema = Type.Object(
  {
    jobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({ description: 'The number of minutes a test run executes before it times out.' }),
      ]),
    ),
    accountsCleanup: Type.Optional(
      Type.Intersect([
        AccountsCleanupSchema,
        Type.Any({
          description:
            'True if account cleanup is enabled at the beginning of the test. Otherwise, false.',
        }),
      ]),
    ),
    appPackagesCleanup: Type.Optional(
      Type.Intersect([
        AppPackagesCleanupSchema,
        Type.Any({
          description:
            'True if app package cleanup is enabled at the beginning of the test. Otherwise, false.',
        }),
      ]),
    ),
    videoCapture: Type.Optional(
      Type.Intersect([
        VideoCaptureSchema,
        Type.Any({
          description:
            'Set to true to enable video capture. Otherwise, set to false. The default is true.',
        }),
      ]),
    ),
    skipAppResign: Type.Optional(
      Type.Intersect([
        SkipAppResignSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, for private devices, Device Farm does not sign your app again. For public devices, Device Farm always signs your apps again.</p> <p>For more information about how Device Farm re-signs your apps, see <a href="http://aws.amazon.com/device-farm/faqs/">Do you modify my app?</a> in the <i>AWS Device Farm FAQs</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionConfiguration',
    description:
      'Represents configuration information about a test run, such as the execution timeout (in minutes).',
  },
)

export type ExecutionConfiguration = Static<typeof ExecutionConfigurationSchema>

export const ScheduleRunRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The ARN of the project for the run to be scheduled.' }),
    ]),
    appArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of an application package to run tests against, created with <a>CreateUpload</a>. See <a>ListUploads</a>.',
        }),
      ]),
    ),
    devicePoolArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The ARN of the device pool for the run to be scheduled.' }),
      ]),
    ),
    deviceSelectionConfiguration: Type.Optional(
      Type.Intersect([
        DeviceSelectionConfigurationSchema,
        Type.Any({
          description:
            '<p>The filter criteria used to dynamically select a set of devices for a test run and the maximum number of devices to be included in the run.</p> <p>Either <b> <code>devicePoolArn</code> </b> or <b> <code>deviceSelectionConfiguration</code> </b> is required in a request.</p>',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name for the run to be scheduled.' }),
      ]),
    ),
    test: Type.Intersect([
      ScheduleRunTestSchema,
      Type.Any({ description: 'Information about the test for the run to be scheduled.' }),
    ]),
    configuration: Type.Optional(
      Type.Intersect([
        ScheduleRunConfigurationSchema,
        Type.Any({ description: 'Information about the settings for the run to be scheduled.' }),
      ]),
    ),
    executionConfiguration: Type.Optional(
      Type.Intersect([
        ExecutionConfigurationSchema,
        Type.Any({
          description:
            'Specifies configuration information about a test run, such as the execution timeout (in minutes).',
        }),
      ]),
    ),
  },
  { ref: 'ScheduleRunRequest', description: 'Represents a request to the schedule run operation.' },
)

export type ScheduleRunRequest = Static<typeof ScheduleRunRequestSchema>

export const IdempotencyExceptionSchema = Type.Any({ ref: 'IdempotencyException' })

export type IdempotencyException = Static<typeof IdempotencyExceptionSchema>

export const StopJobResultSchema = Type.Object(
  {
    job: Type.Optional(
      Type.Intersect([JobSchema, Type.Any({ description: 'The job that was stopped.' })]),
    ),
  },
  { ref: 'StopJobResult' },
)

export type StopJobResult = Static<typeof StopJobResultSchema>

export const StopJobRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'Represents the Amazon Resource Name (ARN) of the Device Farm job to stop.',
      }),
    ]),
  },
  { ref: 'StopJobRequest' },
)

export type StopJobRequest = Static<typeof StopJobRequestSchema>

export const StopRemoteAccessSessionResultSchema = Type.Object(
  {
    remoteAccessSession: Type.Optional(
      Type.Intersect([
        RemoteAccessSessionSchema,
        Type.Any({
          description:
            'A container that represents the metadata from the service about the remote access session you are stopping.',
        }),
      ]),
    ),
  },
  {
    ref: 'StopRemoteAccessSessionResult',
    description:
      'Represents the response from the server that describes the remote access session when AWS Device Farm stops the session.',
  },
)

export type StopRemoteAccessSessionResult = Static<typeof StopRemoteAccessSessionResultSchema>

export const StopRemoteAccessSessionRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the remote access session to stop.',
      }),
    ]),
  },
  {
    ref: 'StopRemoteAccessSessionRequest',
    description: 'Represents the request to stop the remote access session.',
  },
)

export type StopRemoteAccessSessionRequest = Static<typeof StopRemoteAccessSessionRequestSchema>

export const StopRunResultSchema = Type.Object(
  {
    run: Type.Optional(
      Type.Intersect([RunSchema, Type.Any({ description: 'The run that was stopped.' })]),
    ),
  },
  {
    ref: 'StopRunResult',
    description: 'Represents the results of your stop run attempt.',
    examples: [{ run: {} }],
  },
)

export type StopRunResult = Static<typeof StopRunResultSchema>

export const StopRunRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'Represents the Amazon Resource Name (ARN) of the Device Farm run to stop.',
      }),
    ]),
  },
  { ref: 'StopRunRequest', description: 'Represents the request to stop a specific run.' },
)

export type StopRunRequest = Static<typeof StopRunRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource or resources to which to add tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters. Tag values can have a maximum length of 256 characters.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const TagPolicyExceptionSchema = Type.Any({ ref: 'TagPolicyException' })

export type TagPolicyException = Static<typeof TagPolicyExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList', maxItems: 150 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource or resources from which to delete tags. You can associate tags with the following Device Farm resources: <code>PROJECT</code>, <code>RUN</code>, <code>NETWORK_PROFILE</code>, <code>INSTANCE_PROFILE</code>, <code>DEVICE_INSTANCE</code>, <code>SESSION</code>, <code>DEVICE_POOL</code>, <code>DEVICE</code>, and <code>VPCE_CONFIGURATION</code>.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The keys of the tags to be removed.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDeviceInstanceResultSchema = Type.Object(
  {
    deviceInstance: Type.Optional(
      Type.Intersect([
        DeviceInstanceSchema,
        Type.Any({
          description: 'An object that contains information about your device instance.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDeviceInstanceResult' },
)

export type UpdateDeviceInstanceResult = Static<typeof UpdateDeviceInstanceResultSchema>

export const UpdateDeviceInstanceRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the device instance.' }),
    ]),
    profileArn: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({
          description:
            'The ARN of the profile that you want to associate with the device instance.',
        }),
      ]),
    ),
    labels: Type.Optional(
      Type.Intersect([
        InstanceLabelsSchema,
        Type.Any({
          description: 'An array of strings that you want to associate with the device instance.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDeviceInstanceRequest' },
)

export type UpdateDeviceInstanceRequest = Static<typeof UpdateDeviceInstanceRequestSchema>

export const UpdateDevicePoolResultSchema = Type.Object(
  {
    devicePool: Type.Optional(
      Type.Intersect([
        DevicePoolSchema,
        Type.Any({ description: 'The device pool you just updated.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateDevicePoolResult',
    description: 'Represents the result of an update device pool request.',
    examples: [{ devicePool: {} }],
  },
)

export type UpdateDevicePoolResult = Static<typeof UpdateDevicePoolResultSchema>

export const UpdateDevicePoolRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Device Farm device pool to update.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: 'A string that represents the name of the device pool to update.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'A description of the device pool to update.' }),
      ]),
    ),
    rules: Type.Optional(
      Type.Intersect([
        RulesSchema,
        Type.Any({
          description:
            'Represents the rules to modify for the device pool. Updating rules is optional. If you update rules for your request, the update replaces the existing rules.',
        }),
      ]),
    ),
    maxDevices: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of devices that Device Farm can add to your device pool. Device Farm adds devices that are available and that meet the criteria that you assign for the <code>rules</code> parameter. Depending on how many devices meet these constraints, your device pool might contain fewer devices than the value for this parameter.</p> <p>By specifying the maximum number of devices, you can control the costs that you incur by running tests.</p> <p>If you use this parameter in your request, you cannot use the <code>clearMaxDevices</code> parameter in the same request.</p>',
        }),
      ]),
    ),
    clearMaxDevices: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Sets whether the <code>maxDevices</code> parameter applies to your device pool. If you set this parameter to <code>true</code>, the <code>maxDevices</code> parameter does not apply, and Device Farm does not limit the number of devices that it adds to your device pool. In this case, Device Farm adds all available devices that meet the criteria specified in the <code>rules</code> parameter.</p> <p>If you use this parameter in your request, you cannot use the <code>maxDevices</code> parameter in the same request.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDevicePoolRequest',
    description: 'Represents a request to the update device pool operation.',
  },
)

export type UpdateDevicePoolRequest = Static<typeof UpdateDevicePoolRequestSchema>

export const UpdateInstanceProfileResultSchema = Type.Object(
  {
    instanceProfile: Type.Optional(
      Type.Intersect([
        InstanceProfileSchema,
        Type.Any({
          description: 'An object that contains information about your instance profile.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInstanceProfileResult' },
)

export type UpdateInstanceProfileResult = Static<typeof UpdateInstanceProfileResultSchema>

export const UpdateInstanceProfileRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The updated name for your instance profile.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The updated description for your instance profile.' }),
      ]),
    ),
    packageCleanup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The updated choice for whether you want to specify package cleanup. The default value is <code>false</code> for private devices.',
        }),
      ]),
    ),
    excludeAppPackagesFromCleanup: Type.Optional(
      Type.Intersect([
        PackageIdsSchema,
        Type.Any({
          description:
            '<p>An array of strings that specifies the list of app packages that should not be cleaned up from the device after a test run is over.</p> <p>The list of packages is only considered if you set <code>packageCleanup</code> to <code>true</code>.</p>',
        }),
      ]),
    ),
    rebootAfterUse: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The updated choice for whether you want to reboot the device after use. The default value is <code>true</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInstanceProfileRequest' },
)

export type UpdateInstanceProfileRequest = Static<typeof UpdateInstanceProfileRequestSchema>

export const UpdateNetworkProfileResultSchema = Type.Object(
  {
    networkProfile: Type.Optional(
      Type.Intersect([
        NetworkProfileSchema,
        Type.Any({ description: 'A list of the available network profiles.' }),
      ]),
    ),
  },
  { ref: 'UpdateNetworkProfileResult' },
)

export type UpdateNetworkProfileResult = Static<typeof UpdateNetworkProfileResultSchema>

export const UpdateNetworkProfileRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the project for which you want to update network profile settings.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: 'The name of the network profile about which you are returning information.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'The description of the network profile about which you are returning information.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        NetworkProfileTypeSchema,
        Type.Any({
          description:
            'The type of network profile to return information about. Valid values are listed here.',
        }),
      ]),
    ),
    uplinkBandwidthBits: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
      ]),
    ),
    downlinkBandwidthBits: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data throughput rate in bits per second, as an integer from 0 to 104857600.',
        }),
      ]),
    ),
    uplinkDelayMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    downlinkDelayMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Delay time for all packets to destination in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    uplinkJitterMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    downlinkJitterMs: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.',
        }),
      ]),
    ),
    uplinkLossPercent: Type.Optional(
      Type.Intersect([
        PercentIntegerSchema,
        Type.Any({
          description:
            'Proportion of transmitted packets that fail to arrive from 0 to 100 percent.',
        }),
      ]),
    ),
    downlinkLossPercent: Type.Optional(
      Type.Intersect([
        PercentIntegerSchema,
        Type.Any({
          description: 'Proportion of received packets that fail to arrive from 0 to 100 percent.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNetworkProfileRequest' },
)

export type UpdateNetworkProfileRequest = Static<typeof UpdateNetworkProfileRequestSchema>

export const UpdateProjectResultSchema = Type.Object(
  {
    project: Type.Optional(
      Type.Intersect([ProjectSchema, Type.Any({ description: 'The project to update.' })]),
    ),
  },
  {
    ref: 'UpdateProjectResult',
    description: 'Represents the result of an update project request.',
    examples: [
      {
        project: {
          name: 'NewName',
          arn: 'arn:aws:devicefarm:us-west-2:123456789101:project:8f75187d-101e-4625-accc-12345EXAMPLE',
          created: '1448400709.927',
        },
      },
    ],
  },
)

export type UpdateProjectResult = Static<typeof UpdateProjectResultSchema>

export const UpdateProjectRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the project whose name to update.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'A string that represents the new name of the project that you are updating.',
        }),
      ]),
    ),
    defaultJobTimeoutMinutes: Type.Optional(
      Type.Intersect([
        JobTimeoutMinutesSchema,
        Type.Any({
          description:
            'The number of minutes a test run in the project executes before it times out.',
        }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateProjectRequest',
    description: 'Represents a request to the update project operation.',
  },
)

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

export const UpdateTestGridProjectResultSchema = Type.Object(
  {
    testGridProject: Type.Optional(
      Type.Intersect([
        TestGridProjectSchema,
        Type.Any({ description: 'The project, including updated information.' }),
      ]),
    ),
  },
  { ref: 'UpdateTestGridProjectResult' },
)

export type UpdateTestGridProjectResult = Static<typeof UpdateTestGridProjectResultSchema>

export const UpdateTestGridProjectRequestSchema = Type.Object(
  {
    projectArn: Type.Intersect([
      DeviceFarmArnSchema,
      Type.Any({ description: 'ARN of the project to update.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'Human-readable name for the project.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Human-readable description for the project.' }),
      ]),
    ),
    vpcConfig: Type.Optional(
      Type.Intersect([
        TestGridVpcConfigSchema,
        Type.Any({
          description: 'The VPC security groups and subnets that are attached to a project.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTestGridProjectRequest' },
)

export type UpdateTestGridProjectRequest = Static<typeof UpdateTestGridProjectRequestSchema>

export const UpdateUploadResultSchema = Type.Object(
  {
    upload: Type.Optional(
      Type.Intersect([
        UploadSchema,
        Type.Any({ description: 'A test spec uploaded to Device Farm.' }),
      ]),
    ),
  },
  { ref: 'UpdateUploadResult' },
)

export type UpdateUploadResult = Static<typeof UpdateUploadResultSchema>

export const UpdateUploadRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the uploaded test spec.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            "The upload's test spec file name. The name must not contain any forward slashes (/). The test spec file name must end with the <code>.yaml</code> or <code>.yml</code> file extension.",
        }),
      ]),
    ),
    contentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({
          description: "The upload's content type (for example, <code>application/x-yaml</code>).",
        }),
      ]),
    ),
    editContent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to true if the YAML file has changed and must be updated. Otherwise, set to false.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUploadRequest' },
)

export type UpdateUploadRequest = Static<typeof UpdateUploadRequestSchema>

export const UpdateVPCEConfigurationResultSchema = Type.Object(
  {
    vpceConfiguration: Type.Optional(
      Type.Intersect([
        VPCEConfigurationSchema,
        Type.Any({
          description: 'An object that contains information about your VPC endpoint configuration.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVPCEConfigurationResult' },
)

export type UpdateVPCEConfigurationResult = Static<typeof UpdateVPCEConfigurationResultSchema>

export const UpdateVPCEConfigurationRequestSchema = Type.Object(
  {
    arn: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to update.',
      }),
    ]),
    vpceConfigurationName: Type.Optional(
      Type.Intersect([
        VPCEConfigurationNameSchema,
        Type.Any({
          description:
            'The friendly name you give to your VPC endpoint configuration to manage your configurations more easily.',
        }),
      ]),
    ),
    vpceServiceName: Type.Optional(
      Type.Intersect([
        VPCEServiceNameSchema,
        Type.Any({
          description:
            'The name of the VPC endpoint service running in your AWS account that you want Device Farm to test.',
        }),
      ]),
    ),
    serviceDnsName: Type.Optional(
      Type.Intersect([
        ServiceDnsNameSchema,
        Type.Any({
          description:
            'The DNS (domain) name used to connect to your private service in your VPC. The DNS name must not already be in use on the internet.',
        }),
      ]),
    ),
    vpceConfigurationDescription: Type.Optional(
      Type.Intersect([
        VPCEConfigurationDescriptionSchema,
        Type.Any({
          description:
            'An optional description that provides details about your VPC endpoint configuration.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVPCEConfigurationRequest' },
)

export type UpdateVPCEConfigurationRequest = Static<typeof UpdateVPCEConfigurationRequestSchema>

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
