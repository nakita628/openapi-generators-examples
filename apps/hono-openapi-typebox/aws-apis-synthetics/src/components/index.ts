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

export const AssociateResourceResponseSchema = Type.Object({}, { ref: 'AssociateResourceResponse' })

export type AssociateResourceResponse = Static<typeof AssociateResourceResponseSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export type UUID = Static<typeof UUIDSchema>

export const CanaryNameSchema = Type.String({
  ref: 'CanaryName',
  pattern: '^[0-9a-z_\\-]+$',
  minLength: 1,
  maxLength: 21,
})

export type CanaryName = Static<typeof CanaryNameSchema>

export const StringSchema = Type.String({ ref: 'String', minLength: 1, maxLength: 1024 })

export type String = Static<typeof StringSchema>

export const CanaryCodeOutputSchema = Type.Object(
  {
    SourceLocationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the Lambda layer where Synthetics stores the canary script code.',
        }),
      ]),
    ),
    Handler: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The entry point to use for the source code when running the canary.',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryCodeOutput',
    description:
      "This structure contains information about the canary's Lambda handler and where its code is stored by CloudWatch Synthetics.",
  },
)

export type CanaryCodeOutput = Static<typeof CanaryCodeOutputSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 1,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const MaxOneYearInSecondsSchema = Type.Integer({
  ref: 'MaxOneYearInSeconds',
  minimum: 0,
  maximum: 31622400,
})

export type MaxOneYearInSeconds = Static<typeof MaxOneYearInSecondsSchema>

export const CanaryScheduleOutputSchema = Type.Object(
  {
    Expression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
        }),
      ]),
    ),
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        MaxOneYearInSecondsSchema,
        Type.Any({
          description:
            'How long, in seconds, for the canary to continue making regular runs after it was created. The runs are performed according to the schedule in the <code>Expression</code> value.',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryScheduleOutput',
    description:
      'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value.',
  },
)

export type CanaryScheduleOutput = Static<typeof CanaryScheduleOutputSchema>

export const MaxFifteenMinutesInSecondsSchema = Type.Integer({
  ref: 'MaxFifteenMinutesInSeconds',
  minimum: 3,
  maximum: 840,
})

export type MaxFifteenMinutesInSeconds = Static<typeof MaxFifteenMinutesInSecondsSchema>

export const MaxSize3008Schema = Type.Integer({ ref: 'MaxSize3008', minimum: 960, maximum: 3008 })

export type MaxSize3008 = Static<typeof MaxSize3008Schema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const CanaryRunConfigOutputSchema = Type.Object(
  {
    TimeoutInSeconds: Type.Optional(
      Type.Intersect([
        MaxFifteenMinutesInSecondsSchema,
        Type.Any({ description: 'How long the canary is allowed to run before it must stop.' }),
      ]),
    ),
    MemoryInMB: Type.Optional(
      Type.Intersect([
        MaxSize3008Schema,
        Type.Any({
          description:
            'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
        }),
      ]),
    ),
    ActiveTracing: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Displays whether this canary run used active X-Ray tracing. ' }),
      ]),
    ),
  },
  {
    ref: 'CanaryRunConfigOutput',
    description: 'A structure that contains information about a canary run.',
  },
)

export type CanaryRunConfigOutput = Static<typeof CanaryRunConfigOutputSchema>

export const MaxSize1024Schema = Type.Integer({ ref: 'MaxSize1024', minimum: 1, maximum: 1024 })

export type MaxSize1024 = Static<typeof MaxSize1024Schema>

export const CanaryStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('READY'),
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('UPDATING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('ERROR'),
    Type.Literal('DELETING'),
  ],
  { ref: 'CanaryState' },
)

export type CanaryState = Static<typeof CanaryStateSchema>

export const CanaryStateReasonCodeSchema = Type.Union(
  [
    Type.Literal('INVALID_PERMISSIONS'),
    Type.Literal('CREATE_PENDING'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_PENDING'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_COMPLETE'),
    Type.Literal('ROLLBACK_COMPLETE'),
    Type.Literal('ROLLBACK_FAILED'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('SYNC_DELETE_IN_PROGRESS'),
  ],
  { ref: 'CanaryStateReasonCode' },
)

export type CanaryStateReasonCode = Static<typeof CanaryStateReasonCodeSchema>

export const CanaryStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        CanaryStateSchema,
        Type.Any({ description: 'The current state of the canary.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the canary has insufficient permissions to run, this field provides more details.',
        }),
      ]),
    ),
    StateReasonCode: Type.Optional(
      Type.Intersect([
        CanaryStateReasonCodeSchema,
        Type.Any({
          description: 'If the canary cannot run or has failed, this field displays the reason.',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryStatus',
    description: 'A structure that contains the current state of the canary.',
  },
)

export type CanaryStatus = Static<typeof CanaryStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CanaryTimelineSchema = Type.Object(
  {
    Created: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the canary was created.' }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the canary was most recently modified.' }),
      ]),
    ),
    LastStarted: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: "The date and time that the canary's most recent run started." }),
      ]),
    ),
    LastStopped: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: "The date and time that the canary's most recent run ended." }),
      ]),
    ),
  },
  {
    ref: 'CanaryTimeline',
    description:
      'This structure contains information about when the canary was created and modified.',
  },
)

export type CanaryTimeline = Static<typeof CanaryTimelineSchema>

export const FunctionArnSchema = Type.String({
  ref: 'FunctionArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 2048,
})

export type FunctionArn = Static<typeof FunctionArnSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, {
  ref: 'SubnetIds',
  minItems: 0,
  maxItems: 16,
})

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIds',
  minItems: 0,
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const VpcConfigOutputSchema = Type.Object(
  {
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The IDs of the VPC where this canary is to run.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({ description: 'The IDs of the subnets where this canary is to run.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({ description: 'The IDs of the security groups for this canary.' }),
      ]),
    ),
  },
  {
    ref: 'VpcConfigOutput',
    description:
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  },
)

export type VpcConfigOutput = Static<typeof VpcConfigOutputSchema>

export const BaseScreenshotConfigIgnoreCoordinateSchema = Type.String({
  ref: 'BaseScreenshotConfigIgnoreCoordinate',
  pattern: '^(-?\\d{1,5}\\.?\\d{0,2},){3}(-?\\d{1,5}\\.?\\d{0,2}){1}$',
})

export type BaseScreenshotConfigIgnoreCoordinate = Static<
  typeof BaseScreenshotConfigIgnoreCoordinateSchema
>

export const BaseScreenshotIgnoreCoordinatesSchema = Type.Array(
  BaseScreenshotConfigIgnoreCoordinateSchema,
  { ref: 'BaseScreenshotIgnoreCoordinates', minItems: 0, maxItems: 20 },
)

export type BaseScreenshotIgnoreCoordinates = Static<typeof BaseScreenshotIgnoreCoordinatesSchema>

export const BaseScreenshotSchema = Type.Object(
  {
    ScreenshotName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the screenshot. This is generated the first time the canary is run after the <code>UpdateCanary</code> operation that specified for this canary to perform visual monitoring.',
      }),
    ]),
    IgnoreCoordinates: Type.Optional(
      Type.Intersect([
        BaseScreenshotIgnoreCoordinatesSchema,
        Type.Any({
          description:
            'Coordinates that define the part of a screen to ignore during screenshot comparisons. To obtain the coordinates to use here, use the CloudWatch console to draw the boundaries on the screen. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/synthetics_canaries_deletion.html"> Editing or deleting a canary</a> ',
        }),
      ]),
    ),
  },
  {
    ref: 'BaseScreenshot',
    description:
      'A structure representing a screenshot that is used as a baseline during visual monitoring comparisons made by the canary.',
  },
)

export type BaseScreenshot = Static<typeof BaseScreenshotSchema>

export const BaseScreenshotsSchema = Type.Array(BaseScreenshotSchema, { ref: 'BaseScreenshots' })

export type BaseScreenshots = Static<typeof BaseScreenshotsSchema>

export const VisualReferenceOutputSchema = Type.Object(
  {
    BaseScreenshots: Type.Optional(
      Type.Intersect([
        BaseScreenshotsSchema,
        Type.Any({
          description:
            'An array of screenshots that are used as the baseline for comparisons during visual monitoring.',
        }),
      ]),
    ),
    BaseCanaryRunId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the canary run that produced the baseline screenshots that are used for visual monitoring comparisons by this canary.',
        }),
      ]),
    ),
  },
  {
    ref: 'VisualReferenceOutput',
    description:
      '<p>If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run that is used as the baseline for screenshots, and the coordinates of any parts of those screenshots that are ignored during visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later.</p>',
  },
)

export type VisualReferenceOutput = Static<typeof VisualReferenceOutputSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const EncryptionModeSchema = Type.Union([Type.Literal('SSE_S3'), Type.Literal('SSE_KMS')], {
  ref: 'EncryptionMode',
})

export type EncryptionMode = Static<typeof EncryptionModeSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:kms:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:key/[\\w\\-\\/]+',
  minLength: 1,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const S3EncryptionConfigSchema = Type.Object(
  {
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p> The encryption method to use for artifacts created by this canary. Specify <code>SSE_S3</code> to use server-side encryption (SSE) with an Amazon S3-managed key. Specify <code>SSE-KMS</code> to use server-side encryption with a customer-managed KMS key.</p> <p>If you omit this parameter, an Amazon Web Services-managed KMS key is used. </p>',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The ARN of the customer-managed KMS key to use, if you specify <code>SSE-KMS</code> for <code>EncryptionMode</code> ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3EncryptionConfig',
    description:
      '<p>A structure that contains the configuration of encryption-at-rest settings for canary artifacts that the canary uploads to Amazon S3. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> </p>',
  },
)

export type S3EncryptionConfig = Static<typeof S3EncryptionConfigSchema>

export const ArtifactConfigOutputSchema = Type.Object(
  {
    S3Encryption: Type.Optional(
      Type.Intersect([
        S3EncryptionConfigSchema,
        Type.Any({
          description:
            'A structure that contains the configuration of encryption settings for canary artifacts that are stored in Amazon S3. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ArtifactConfigOutput',
    description:
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  },
)

export type ArtifactConfigOutput = Static<typeof ArtifactConfigOutputSchema>

export const CanarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The unique ID of this canary.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([CanaryNameSchema, Type.Any({ description: 'The name of the canary.' })]),
    ),
    Code: Type.Optional(CanaryCodeOutputSchema),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the IAM role used to run the canary. This role must include <code>lambda.amazonaws.com</code> as a principal in the trust policy.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        CanaryScheduleOutputSchema,
        Type.Any({
          description:
            'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
        }),
      ]),
    ),
    RunConfig: Type.Optional(CanaryRunConfigOutputSchema),
    SuccessRetentionPeriodInDays: Type.Optional(
      Type.Intersect([
        MaxSize1024Schema,
        Type.Any({
          description: 'The number of days to retain data about successful runs of this canary.',
        }),
      ]),
    ),
    FailureRetentionPeriodInDays: Type.Optional(
      Type.Intersect([
        MaxSize1024Schema,
        Type.Any({
          description: 'The number of days to retain data about failed runs of this canary.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CanaryStatusSchema,
        Type.Any({
          description: "A structure that contains information about the canary's status.",
        }),
      ]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        CanaryTimelineSchema,
        Type.Any({
          description:
            'A structure that contains information about when the canary was created, modified, and most recently run.',
        }),
      ]),
    ),
    ArtifactS3Location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The location in Amazon S3 where Synthetics stores artifacts from the runs of this canary. Artifacts include the log file, screenshots, and HAR files.',
        }),
      ]),
    ),
    EngineArn: Type.Optional(
      Type.Intersect([
        FunctionArnSchema,
        Type.Any({
          description:
            'The ARN of the Lambda function that is used as your canary\'s engine. For more information about Lambda ARN format, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-api-permissions-ref.html">Resources and Conditions for Lambda Actions</a>.',
        }),
      ]),
    ),
    RuntimeVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the runtime version to use for the canary. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(VpcConfigOutputSchema),
    VisualReference: Type.Optional(
      Type.Intersect([
        VisualReferenceOutputSchema,
        Type.Any({
          description:
            'If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run to use as the baseline for screenshots, and the coordinates of any parts of the screen to ignore during the visual monitoring comparison.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The list of key-value pairs that are associated with the canary.',
        }),
      ]),
    ),
    ArtifactConfig: Type.Optional(
      Type.Intersect([
        ArtifactConfigOutputSchema,
        Type.Any({
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        }),
      ]),
    ),
  },
  {
    ref: 'Canary',
    description: 'This structure contains all information about one canary in your account.',
  },
)

export type Canary = Static<typeof CanarySchema>

export const CreateCanaryResponseSchema = Type.Object(
  {
    Canary: Type.Optional(
      Type.Intersect([
        CanarySchema,
        Type.Any({ description: 'The full details about the canary you have created.' }),
      ]),
    ),
  },
  { ref: 'CreateCanaryResponse' },
)

export type CreateCanaryResponse = Static<typeof CreateCanaryResponseSchema>

export const BlobSchema = Type.String({ ref: 'Blob', minLength: 1, maxLength: 10000000 })

export type Blob = Static<typeof BlobSchema>

export const CodeHandlerSchema = Type.String({
  ref: 'CodeHandler',
  pattern: '^([0-9a-zA-Z_-]+\\/)*[0-9A-Za-z_\\\\-]+\\.[A-Za-z_][A-Za-z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export type CodeHandler = Static<typeof CodeHandlerSchema>

export const EnvironmentVariableValueSchema = Type.String({ ref: 'EnvironmentVariableValue' })

export type EnvironmentVariableValue = Static<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariablesMapSchema = Type.Record(
  Type.String(),
  EnvironmentVariableValueSchema,
  { ref: 'EnvironmentVariablesMap' },
)

export type EnvironmentVariablesMap = Static<typeof EnvironmentVariablesMapSchema>

export const RequestEntityTooLargeExceptionSchema = Type.Any({
  ref: 'RequestEntityTooLargeException',
})

export type RequestEntityTooLargeException = Static<typeof RequestEntityTooLargeExceptionSchema>

export const GroupNameSchema = Type.String({ ref: 'GroupName', minLength: 1, maxLength: 64 })

export type GroupName = Static<typeof GroupNameSchema>

export const GroupArnSchema = Type.String({
  ref: 'GroupArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:group:[0-9a-z]+',
  minLength: 1,
  maxLength: 128,
})

export type GroupArn = Static<typeof GroupArnSchema>

export const GroupSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID of the group.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([GroupNameSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([GroupArnSchema, Type.Any({ description: 'The ARN of the group.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: 'The list of key-value pairs that are associated with the canary.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the group was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the group was most recently updated.' }),
      ]),
    ),
  },
  { ref: 'Group', description: 'This structure contains information about one group.' },
)

export type Group = Static<typeof GroupSchema>

export const CreateGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({
          description:
            'A structure that contains information about the group that was just created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupResponse' },
)

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const DeleteCanaryResponseSchema = Type.Object({}, { ref: 'DeleteCanaryResponse' })

export type DeleteCanaryResponse = Static<typeof DeleteCanaryResponseSchema>

export const DeleteGroupResponseSchema = Type.Object({}, { ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = Static<typeof DeleteGroupResponseSchema>

export const CanariesSchema = Type.Array(CanarySchema, { ref: 'Canaries' })

export type Canaries = Static<typeof CanariesSchema>

export const TokenSchema = Type.String({ ref: 'Token', minLength: 4, maxLength: 252 })

export type Token = Static<typeof TokenSchema>

export const DescribeCanariesResponseSchema = Type.Object(
  {
    Canaries: Type.Optional(
      Type.Intersect([
        CanariesSchema,
        Type.Any({
          description:
            'Returns an array. Each item in the array contains the full information about one canary.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanaries</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCanariesResponse' },
)

export type DescribeCanariesResponse = Static<typeof DescribeCanariesResponseSchema>

export const CanaryRunStateSchema = Type.Union(
  [Type.Literal('RUNNING'), Type.Literal('PASSED'), Type.Literal('FAILED')],
  { ref: 'CanaryRunState' },
)

export type CanaryRunState = Static<typeof CanaryRunStateSchema>

export const CanaryRunStateReasonCodeSchema = Type.Union(
  [Type.Literal('CANARY_FAILURE'), Type.Literal('EXECUTION_FAILURE')],
  { ref: 'CanaryRunStateReasonCode' },
)

export type CanaryRunStateReasonCode = Static<typeof CanaryRunStateReasonCodeSchema>

export const CanaryRunStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        CanaryRunStateSchema,
        Type.Any({ description: 'The current state of the run.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'If run of the canary failed, this field contains the reason for the error.',
        }),
      ]),
    ),
    StateReasonCode: Type.Optional(
      Type.Intersect([
        CanaryRunStateReasonCodeSchema,
        Type.Any({
          description:
            'If this value is <code>CANARY_FAILURE</code>, an exception occurred in the canary code. If this value is <code>EXECUTION_FAILURE</code>, an exception occurred in CloudWatch Synthetics.',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryRunStatus',
    description: 'This structure contains the status information about a canary run.',
  },
)

export type CanaryRunStatus = Static<typeof CanaryRunStatusSchema>

export const CanaryRunTimelineSchema = Type.Object(
  {
    Started: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The start time of the run.' })]),
    ),
    Completed: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The end time of the run.' })]),
    ),
  },
  {
    ref: 'CanaryRunTimeline',
    description: 'This structure contains the start and end times of a single canary run.',
  },
)

export type CanaryRunTimeline = Static<typeof CanaryRunTimelineSchema>

export const CanaryRunSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'A unique ID that identifies this canary run.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([CanaryNameSchema, Type.Any({ description: 'The name of the canary.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([CanaryRunStatusSchema, Type.Any({ description: 'The status of this run.' })]),
    ),
    Timeline: Type.Optional(
      Type.Intersect([
        CanaryRunTimelineSchema,
        Type.Any({ description: 'A structure that contains the start and end times of this run.' }),
      ]),
    ),
    ArtifactS3Location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The location where the canary stored artifacts from the run. Artifacts include the log file, screenshots, and HAR files.',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryRun',
    description: 'This structure contains the details about one run of one canary.',
  },
)

export type CanaryRun = Static<typeof CanaryRunSchema>

export const CanaryLastRunSchema = Type.Object(
  {
    CanaryName: Type.Optional(
      Type.Intersect([CanaryNameSchema, Type.Any({ description: 'The name of the canary.' })]),
    ),
    LastRun: Type.Optional(
      Type.Intersect([
        CanaryRunSchema,
        Type.Any({ description: "The results from this canary's most recent run." }),
      ]),
    ),
  },
  {
    ref: 'CanaryLastRun',
    description:
      'This structure contains information about the most recent run of a single canary.',
  },
)

export type CanaryLastRun = Static<typeof CanaryLastRunSchema>

export const CanariesLastRunSchema = Type.Array(CanaryLastRunSchema, { ref: 'CanariesLastRun' })

export type CanariesLastRun = Static<typeof CanariesLastRunSchema>

export const DescribeCanariesLastRunResponseSchema = Type.Object(
  {
    CanariesLastRun: Type.Optional(
      Type.Intersect([
        CanariesLastRunSchema,
        Type.Any({
          description:
            'An array that contains the information from the most recent run of each canary.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCanariesLastRunResponse' },
)

export type DescribeCanariesLastRunResponse = Static<typeof DescribeCanariesLastRunResponseSchema>

export const RuntimeVersionSchema = Type.Object(
  {
    VersionName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the runtime version. For a list of valid runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the runtime version, created by Amazon.' }),
      ]),
    ),
    ReleaseDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the runtime version was released.' }),
      ]),
    ),
    DeprecationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'If this runtime version is deprecated, this value is the date of deprecation.',
        }),
      ]),
    ),
  },
  {
    ref: 'RuntimeVersion',
    description:
      'This structure contains information about one canary runtime version. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
  },
)

export type RuntimeVersion = Static<typeof RuntimeVersionSchema>

export const RuntimeVersionListSchema = Type.Array(RuntimeVersionSchema, {
  ref: 'RuntimeVersionList',
})

export type RuntimeVersionList = Static<typeof RuntimeVersionListSchema>

export const DescribeRuntimeVersionsResponseSchema = Type.Object(
  {
    RuntimeVersions: Type.Optional(
      Type.Intersect([
        RuntimeVersionListSchema,
        Type.Any({
          description:
            'An array of objects that display the details about each Synthetics canary runtime version.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuntimeVersionsResponse' },
)

export type DescribeRuntimeVersionsResponse = Static<typeof DescribeRuntimeVersionsResponseSchema>

export const DisassociateResourceResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateResourceResponse' },
)

export type DisassociateResourceResponse = Static<typeof DisassociateResourceResponseSchema>

export const GetCanaryResponseSchema = Type.Object(
  {
    Canary: Type.Optional(
      Type.Intersect([
        CanarySchema,
        Type.Any({
          description: 'A structure that contains the full information about the canary.',
        }),
      ]),
    ),
  },
  { ref: 'GetCanaryResponse' },
)

export type GetCanaryResponse = Static<typeof GetCanaryResponseSchema>

export const CanaryRunsSchema = Type.Array(CanaryRunSchema, { ref: 'CanaryRuns' })

export type CanaryRuns = Static<typeof CanaryRunsSchema>

export const GetCanaryRunsResponseSchema = Type.Object(
  {
    CanaryRuns: Type.Optional(
      Type.Intersect([
        CanaryRunsSchema,
        Type.Any({
          description:
            'An array of structures. Each structure contains the details of one of the retrieved canary runs.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetCanaryRunsResponse' },
)

export type GetCanaryRunsResponse = Static<typeof GetCanaryRunsResponseSchema>

export const GetGroupResponseSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({ description: 'A structure that contains information about the group.' }),
      ]),
    ),
  },
  { ref: 'GetGroupResponse' },
)

export type GetGroupResponse = Static<typeof GetGroupResponseSchema>

export const GroupSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The unique ID of the group.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([GroupNameSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([GroupArnSchema, Type.Any({ description: 'The ARN of the group.' })]),
    ),
  },
  { ref: 'GroupSummary', description: 'A structure containing some information about a group.' },
)

export type GroupSummary = Static<typeof GroupSummarySchema>

export const GroupSummaryListSchema = Type.Array(GroupSummarySchema, { ref: 'GroupSummaryList' })

export type GroupSummaryList = Static<typeof GroupSummaryListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 512,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListAssociatedGroupsResponseSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        GroupSummaryListSchema,
        Type.Any({
          description:
            'An array of structures that contain information about the groups that this canary is associated with.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListAssociatedGroups</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociatedGroupsResponse' },
)

export type ListAssociatedGroupsResponse = Static<typeof ListAssociatedGroupsResponseSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ListGroupResourcesResponseSchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'An array of ARNs. These ARNs are for the canaries that are associated with the group.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroupResources</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupResourcesResponse' },
)

export type ListGroupResourcesResponse = Static<typeof ListGroupResourcesResponseSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        GroupSummaryListSchema,
        Type.Any({
          description: 'An array of structures that each contain information about one group.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroups</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsResponse' },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The list of tag keys and values associated with the resource that you specified.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const StartCanaryResponseSchema = Type.Object({}, { ref: 'StartCanaryResponse' })

export type StartCanaryResponse = Static<typeof StartCanaryResponseSchema>

export const StopCanaryResponseSchema = Type.Object({}, { ref: 'StopCanaryResponse' })

export type StopCanaryResponse = Static<typeof StopCanaryResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateCanaryResponseSchema = Type.Object({}, { ref: 'UpdateCanaryResponse' })

export type UpdateCanaryResponse = Static<typeof UpdateCanaryResponseSchema>

export const ArtifactConfigInputSchema = Type.Object(
  {
    S3Encryption: Type.Optional(
      Type.Intersect([
        S3EncryptionConfigSchema,
        Type.Any({
          description:
            'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
        }),
      ]),
    ),
  },
  {
    ref: 'ArtifactConfigInput',
    description:
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  },
)

export type ArtifactConfigInput = Static<typeof ArtifactConfigInputSchema>

export const GroupIdentifierSchema = Type.String({
  ref: 'GroupIdentifier',
  minLength: 1,
  maxLength: 128,
})

export type GroupIdentifier = Static<typeof GroupIdentifierSchema>

export const CanaryArnSchema = Type.String({
  ref: 'CanaryArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:canary:[0-9a-z_\\-]{1,21}',
  minLength: 1,
  maxLength: 2048,
})

export type CanaryArn = Static<typeof CanaryArnSchema>

export const AssociateResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      CanaryArnSchema,
      Type.Any({
        description: 'The ARN of the canary that you want to associate with the specified group.',
      }),
    ]),
  },
  { ref: 'AssociateResourceRequest' },
)

export type AssociateResourceRequest = Static<typeof AssociateResourceRequestSchema>

export const CanaryCodeInputSchema = Type.Object(
  {
    S3Bucket: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
        }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    S3Version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The S3 version ID of your script.' }),
      ]),
    ),
    ZipFile: Type.Optional(
      Type.Intersect([
        BlobSchema,
        Type.Any({
          description:
            '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
        }),
      ]),
    ),
    Handler: Type.Intersect([
      CodeHandlerSchema,
      Type.Any({
        description:
          'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
      }),
    ]),
  },
  {
    ref: 'CanaryCodeInput',
    description:
      'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
  },
)

export type CanaryCodeInput = Static<typeof CanaryCodeInputSchema>

export const CanaryRunConfigInputSchema = Type.Object(
  {
    TimeoutInSeconds: Type.Optional(
      Type.Intersect([
        MaxFifteenMinutesInSecondsSchema,
        Type.Any({
          description:
            "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
        }),
      ]),
    ),
    MemoryInMB: Type.Optional(
      Type.Intersect([
        MaxSize3008Schema,
        Type.Any({
          description:
            'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
        }),
      ]),
    ),
    ActiveTracing: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
        }),
      ]),
    ),
    EnvironmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesMapSchema,
        Type.Any({
          description:
            '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryRunConfigInput',
    description: 'A structure that contains input information for a canary run.',
  },
)

export type CanaryRunConfigInput = Static<typeof CanaryRunConfigInputSchema>

export const CanaryScheduleInputSchema = Type.Object(
  {
    Expression: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
      }),
    ]),
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        MaxOneYearInSecondsSchema,
        Type.Any({
          description:
            'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
        }),
      ]),
    ),
  },
  {
    ref: 'CanaryScheduleInput',
    description:
      'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
  },
)

export type CanaryScheduleInput = Static<typeof CanaryScheduleInputSchema>

export const VpcConfigInputSchema = Type.Object(
  {
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({ description: 'The IDs of the subnets where this canary is to run.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({ description: 'The IDs of the security groups for this canary.' }),
      ]),
    ),
  },
  {
    ref: 'VpcConfigInput',
    description:
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  },
)

export type VpcConfigInput = Static<typeof VpcConfigInputSchema>

export const CreateCanaryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      CanaryNameSchema,
      Type.Any({
        description:
          '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
      }),
    ]),
    Code: Type.Intersect([
      CanaryCodeInputSchema,
      Type.Any({
        description:
          'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
      }),
    ]),
    ArtifactS3Location: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      }),
    ]),
    ExecutionRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
      }),
    ]),
    Schedule: Type.Intersect([
      CanaryScheduleInputSchema,
      Type.Any({
        description:
          'A structure that contains information about how often the canary is to run and when these test runs are to stop.',
      }),
    ]),
    RunConfig: Type.Optional(
      Type.Intersect([
        CanaryRunConfigInputSchema,
        Type.Any({
          description:
            '<p>A structure that contains the configuration for individual canary runs, such as timeout value and environment variables.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        }),
      ]),
    ),
    SuccessRetentionPeriodInDays: Type.Optional(
      Type.Intersect([
        MaxSize1024Schema,
        Type.Any({
          description:
            'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        }),
      ]),
    ),
    FailureRetentionPeriodInDays: Type.Optional(
      Type.Intersect([
        MaxSize1024Schema,
        Type.Any({
          description:
            'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        }),
      ]),
    ),
    RuntimeVersion: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      }),
    ]),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigInputSchema,
        Type.Any({
          description:
            'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        }),
      ]),
    ),
    ArtifactConfig: Type.Optional(
      Type.Intersect([
        ArtifactConfigInputSchema,
        Type.Any({
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCanaryRequest' },
)

export type CreateCanaryRequest = Static<typeof CreateCanaryRequestSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      GroupNameSchema,
      Type.Any({
        description:
          '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupRequest' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DeleteCanaryRequestSchema = Type.Object({}, { ref: 'DeleteCanaryRequest' })

export type DeleteCanaryRequest = Static<typeof DeleteCanaryRequestSchema>

export const DeleteGroupRequestSchema = Type.Object({}, { ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DescribeCanariesLastRunNameFilterSchema = Type.Array(CanaryNameSchema, {
  ref: 'DescribeCanariesLastRunNameFilter',
  minItems: 1,
  maxItems: 5,
})

export type DescribeCanariesLastRunNameFilter = Static<
  typeof DescribeCanariesLastRunNameFilterSchema
>

export const MaxSize100Schema = Type.Integer({ ref: 'MaxSize100', minimum: 1, maximum: 100 })

export type MaxSize100 = Static<typeof MaxSize100Schema>

export const DescribeCanariesLastRunRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
      ]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        DescribeCanariesLastRunNameFilterSchema,
        Type.Any({
          description:
            '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCanariesLastRunRequest' },
)

export type DescribeCanariesLastRunRequest = Static<typeof DescribeCanariesLastRunRequestSchema>

export const DescribeCanariesNameFilterSchema = Type.Array(CanaryNameSchema, {
  ref: 'DescribeCanariesNameFilter',
  minItems: 1,
  maxItems: 5,
})

export type DescribeCanariesNameFilter = Static<typeof DescribeCanariesNameFilterSchema>

export const MaxCanaryResultsSchema = Type.Integer({
  ref: 'MaxCanaryResults',
  minimum: 1,
  maximum: 20,
})

export type MaxCanaryResults = Static<typeof MaxCanaryResultsSchema>

export const DescribeCanariesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxCanaryResultsSchema,
        Type.Any({
          description:
            'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
      ]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        DescribeCanariesNameFilterSchema,
        Type.Any({
          description:
            '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCanariesRequest' },
)

export type DescribeCanariesRequest = Static<typeof DescribeCanariesRequestSchema>

export const DescribeRuntimeVersionsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuntimeVersionsRequest' },
)

export type DescribeRuntimeVersionsRequest = Static<typeof DescribeRuntimeVersionsRequestSchema>

export const DisassociateResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      CanaryArnSchema,
      Type.Any({
        description: 'The ARN of the canary that you want to remove from the specified group.',
      }),
    ]),
  },
  { ref: 'DisassociateResourceRequest' },
)

export type DisassociateResourceRequest = Static<typeof DisassociateResourceRequestSchema>

export const EnvironmentVariableNameSchema = Type.String({
  ref: 'EnvironmentVariableName',
  pattern: '[a-zA-Z]([a-zA-Z0-9_])+',
})

export type EnvironmentVariableName = Static<typeof EnvironmentVariableNameSchema>

export const GetCanaryRequestSchema = Type.Object({}, { ref: 'GetCanaryRequest' })

export type GetCanaryRequest = Static<typeof GetCanaryRequestSchema>

export const GetCanaryRunsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
      ]),
    ),
  },
  { ref: 'GetCanaryRunsRequest' },
)

export type GetCanaryRunsRequest = Static<typeof GetCanaryRunsRequestSchema>

export const GetGroupRequestSchema = Type.Object({}, { ref: 'GetGroupRequest' })

export type GetGroupRequest = Static<typeof GetGroupRequestSchema>

export const MaxGroupResultsSchema = Type.Integer({
  ref: 'MaxGroupResults',
  minimum: 1,
  maximum: 20,
})

export type MaxGroupResults = Static<typeof MaxGroupResultsSchema>

export const ListAssociatedGroupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxGroupResultsSchema,
        Type.Any({
          description:
            'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        }),
      ]),
    ),
  },
  { ref: 'ListAssociatedGroupsRequest' },
)

export type ListAssociatedGroupsRequest = Static<typeof ListAssociatedGroupsRequestSchema>

export const ListGroupResourcesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxGroupResultsSchema,
        Type.Any({
          description:
            'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupResourcesRequest' },
)

export type ListGroupResourcesRequest = Static<typeof ListGroupResourcesRequestSchema>

export const ListGroupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxGroupResultsSchema,
        Type.Any({
          description:
            'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsRequest' },
)

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern:
    'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:(canary|group):[0-9a-z_\\-]+',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartCanaryRequestSchema = Type.Object({}, { ref: 'StartCanaryRequest' })

export type StartCanaryRequest = Static<typeof StartCanaryRequestSchema>

export const StopCanaryRequestSchema = Type.Object({}, { ref: 'StopCanaryRequest' })

export type StopCanaryRequest = Static<typeof StopCanaryRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The list of key-value pairs to associate with the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const VisualReferenceInputSchema = Type.Object(
  {
    BaseScreenshots: Type.Optional(
      Type.Intersect([
        BaseScreenshotsSchema,
        Type.Any({
          description:
            "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
        }),
      ]),
    ),
    BaseCanaryRunId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
      }),
    ]),
  },
  {
    ref: 'VisualReferenceInput',
    description:
      '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
  },
)

export type VisualReferenceInput = Static<typeof VisualReferenceInputSchema>

export const UpdateCanaryRequestSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        CanaryCodeInputSchema,
        Type.Any({
          description:
            'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
        }),
      ]),
    ),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
        }),
      ]),
    ),
    RuntimeVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        CanaryScheduleInputSchema,
        Type.Any({
          description:
            'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
        }),
      ]),
    ),
    RunConfig: Type.Optional(
      Type.Intersect([
        CanaryRunConfigInputSchema,
        Type.Any({
          description:
            '<p>A structure that contains the timeout value that is used for each individual run of the canary.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        }),
      ]),
    ),
    SuccessRetentionPeriodInDays: Type.Optional(
      Type.Intersect([
        MaxSize1024Schema,
        Type.Any({
          description: 'The number of days to retain data about successful runs of this canary.',
        }),
      ]),
    ),
    FailureRetentionPeriodInDays: Type.Optional(
      Type.Intersect([
        MaxSize1024Schema,
        Type.Any({
          description: 'The number of days to retain data about failed runs of this canary.',
        }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigInputSchema,
        Type.Any({
          description:
            'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        }),
      ]),
    ),
    VisualReference: Type.Optional(
      Type.Intersect([
        VisualReferenceInputSchema,
        Type.Any({
          description:
            '<p>Defines the screenshots to use as the baseline for comparisons during visual monitoring comparisons during future runs of this canary. If you omit this parameter, no changes are made to any baseline screenshots that the canary might be using already.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
        }),
      ]),
    ),
    ArtifactS3Location: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        }),
      ]),
    ),
    ArtifactConfig: Type.Optional(
      Type.Intersect([
        ArtifactConfigInputSchema,
        Type.Any({
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCanaryRequest' },
)

export type UpdateCanaryRequest = Static<typeof UpdateCanaryRequestSchema>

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
