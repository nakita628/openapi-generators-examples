import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateResourceResponseSchema = type({})

export type AssociateResourceResponse = typeof AssociateResourceResponseSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const UUIDSchema = type('string').and(
  /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
)

export type UUID = typeof UUIDSchema.infer

export const CanaryNameSchema = type('string')
  .and(/^[0-9a-z_\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type CanaryName = typeof CanaryNameSchema.infer

export const StringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type String = typeof StringSchema.infer

export const CanaryCodeOutputSchema = type({
  'SourceLocationArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the Lambda layer where Synthetics stores the canary script code.',
    ),
  ),
  'Handler?': type(StringSchema).and(
    type('unknown').describe('The entry point to use for the source code when running the canary.'),
  ),
}).describe(
  "This structure contains information about the canary's Lambda handler and where its code is stored by CloudWatch Synthetics.",
)

export type CanaryCodeOutput = typeof CanaryCodeOutputSchema.infer

export const RoleArnSchema = type('string')
  .and(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const MaxOneYearInSecondsSchema = type('number.integer >= 0 & number.integer <= 31622400')

export type MaxOneYearInSeconds = typeof MaxOneYearInSecondsSchema.infer

export const CanaryScheduleOutputSchema = type({
  'Expression?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
    ),
  ),
  'DurationInSeconds?': type(MaxOneYearInSecondsSchema).and(
    type('unknown').describe(
      'How long, in seconds, for the canary to continue making regular runs after it was created. The runs are performed according to the schedule in the <code>Expression</code> value.',
    ),
  ),
}).describe(
  'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value.',
)

export type CanaryScheduleOutput = typeof CanaryScheduleOutputSchema.infer

export const MaxFifteenMinutesInSecondsSchema = type('number.integer >= 3 & number.integer <= 840')

export type MaxFifteenMinutesInSeconds = typeof MaxFifteenMinutesInSecondsSchema.infer

export const MaxSize3008Schema = type('number.integer >= 960 & number.integer <= 3008')

export type MaxSize3008 = typeof MaxSize3008Schema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const CanaryRunConfigOutputSchema = type({
  'TimeoutInSeconds?': type(MaxFifteenMinutesInSecondsSchema).and(
    type('unknown').describe('How long the canary is allowed to run before it must stop.'),
  ),
  'MemoryInMB?': type(MaxSize3008Schema).and(
    type('unknown').describe(
      'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
    ),
  ),
  'ActiveTracing?': type(NullableBooleanSchema).and(
    type('unknown').describe('Displays whether this canary run used active X-Ray tracing. '),
  ),
}).describe('A structure that contains information about a canary run.')

export type CanaryRunConfigOutput = typeof CanaryRunConfigOutputSchema.infer

export const MaxSize1024Schema = type('number.integer >= 1 & number.integer <= 1024')

export type MaxSize1024 = typeof MaxSize1024Schema.infer

export const CanaryStateSchema = type(
  "'CREATING' | 'READY' | 'STARTING' | 'RUNNING' | 'UPDATING' | 'STOPPING' | 'STOPPED' | 'ERROR' | 'DELETING'",
)

export type CanaryState = typeof CanaryStateSchema.infer

export const CanaryStateReasonCodeSchema = type(
  "'INVALID_PERMISSIONS' | 'CREATE_PENDING' | 'CREATE_IN_PROGRESS' | 'CREATE_FAILED' | 'UPDATE_PENDING' | 'UPDATE_IN_PROGRESS' | 'UPDATE_COMPLETE' | 'ROLLBACK_COMPLETE' | 'ROLLBACK_FAILED' | 'DELETE_IN_PROGRESS' | 'DELETE_FAILED' | 'SYNC_DELETE_IN_PROGRESS'",
)

export type CanaryStateReasonCode = typeof CanaryStateReasonCodeSchema.infer

export const CanaryStatusSchema = type({
  'State?': type(CanaryStateSchema).and(
    type('unknown').describe('The current state of the canary.'),
  ),
  'StateReason?': type(StringSchema).and(
    type('unknown').describe(
      'If the canary has insufficient permissions to run, this field provides more details.',
    ),
  ),
  'StateReasonCode?': type(CanaryStateReasonCodeSchema).and(
    type('unknown').describe(
      'If the canary cannot run or has failed, this field displays the reason.',
    ),
  ),
}).describe('A structure that contains the current state of the canary.')

export type CanaryStatus = typeof CanaryStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const CanaryTimelineSchema = type({
  'Created?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the canary was created.'),
  ),
  'LastModified?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the canary was most recently modified.'),
  ),
  'LastStarted?': type(TimestampSchema).and(
    type('unknown').describe("The date and time that the canary's most recent run started."),
  ),
  'LastStopped?': type(TimestampSchema).and(
    type('unknown').describe("The date and time that the canary's most recent run ended."),
  ),
}).describe('This structure contains information about when the canary was created and modified.')

export type CanaryTimeline = typeof CanaryTimelineSchema.infer

export const FunctionArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FunctionArn = typeof FunctionArnSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string')

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array()).and(type('0 <= unknown[] <= 16'))

export type SubnetIds = typeof SubnetIdsSchema.infer

export const SecurityGroupIdSchema = type('string')

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('0 <= unknown[] <= 5'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const VpcConfigOutputSchema = type({
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The IDs of the VPC where this canary is to run.'),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe('The IDs of the subnets where this canary is to run.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('The IDs of the security groups for this canary.'),
  ),
}).describe(
  'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
)

export type VpcConfigOutput = typeof VpcConfigOutputSchema.infer

export const BaseScreenshotConfigIgnoreCoordinateSchema = type('string').and(
  /^(-?\d{1,5}\.?\d{0,2},){3}(-?\d{1,5}\.?\d{0,2}){1}$/,
)

export type BaseScreenshotConfigIgnoreCoordinate =
  typeof BaseScreenshotConfigIgnoreCoordinateSchema.infer

export const BaseScreenshotIgnoreCoordinatesSchema = type(
  type(BaseScreenshotConfigIgnoreCoordinateSchema).array(),
).and(type('0 <= unknown[] <= 20'))

export type BaseScreenshotIgnoreCoordinates = typeof BaseScreenshotIgnoreCoordinatesSchema.infer

export const BaseScreenshotSchema = type({
  ScreenshotName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the screenshot. This is generated the first time the canary is run after the <code>UpdateCanary</code> operation that specified for this canary to perform visual monitoring.',
    ),
  ),
  'IgnoreCoordinates?': type(BaseScreenshotIgnoreCoordinatesSchema).and(
    type('unknown').describe(
      'Coordinates that define the part of a screen to ignore during screenshot comparisons. To obtain the coordinates to use here, use the CloudWatch console to draw the boundaries on the screen. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/synthetics_canaries_deletion.html"> Editing or deleting a canary</a> ',
    ),
  ),
}).describe(
  'A structure representing a screenshot that is used as a baseline during visual monitoring comparisons made by the canary.',
)

export type BaseScreenshot = typeof BaseScreenshotSchema.infer

export const BaseScreenshotsSchema = type(BaseScreenshotSchema).array()

export type BaseScreenshots = typeof BaseScreenshotsSchema.infer

export const VisualReferenceOutputSchema = type({
  'BaseScreenshots?': type(BaseScreenshotsSchema).and(
    type('unknown').describe(
      'An array of screenshots that are used as the baseline for comparisons during visual monitoring.',
    ),
  ),
  'BaseCanaryRunId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the canary run that produced the baseline screenshots that are used for visual monitoring comparisons by this canary.',
    ),
  ),
}).describe(
  '<p>If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run that is used as the baseline for screenshots, and the coordinates of any parts of those screenshots that are ignored during visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later.</p>',
)

export type VisualReferenceOutput = typeof VisualReferenceOutputSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const EncryptionModeSchema = type("'SSE_S3' | 'SSE_KMS'")

export type EncryptionMode = typeof EncryptionModeSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/arn:(aws[a-zA-Z-]*)?:kms:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:key\/[\w\-\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const S3EncryptionConfigSchema = type({
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p> The encryption method to use for artifacts created by this canary. Specify <code>SSE_S3</code> to use server-side encryption (SSE) with an Amazon S3-managed key. Specify <code>SSE-KMS</code> to use server-side encryption with a customer-managed KMS key.</p> <p>If you omit this parameter, an Amazon Web Services-managed KMS key is used. </p>',
    ),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The ARN of the customer-managed KMS key to use, if you specify <code>SSE-KMS</code> for <code>EncryptionMode</code> ',
    ),
  ),
}).describe(
  '<p>A structure that contains the configuration of encryption-at-rest settings for canary artifacts that the canary uploads to Amazon S3. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> </p>',
)

export type S3EncryptionConfig = typeof S3EncryptionConfigSchema.infer

export const ArtifactConfigOutputSchema = type({
  'S3Encryption?': type(S3EncryptionConfigSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration of encryption settings for canary artifacts that are stored in Amazon S3. ',
    ),
  ),
}).describe(
  'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
)

export type ArtifactConfigOutput = typeof ArtifactConfigOutputSchema.infer

export const CanarySchema = type({
  'Id?': type(UUIDSchema).and(type('unknown').describe('The unique ID of this canary.')),
  'Name?': type(CanaryNameSchema).and(type('unknown').describe('The name of the canary.')),
  'Code?': CanaryCodeOutputSchema,
  'ExecutionRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role used to run the canary. This role must include <code>lambda.amazonaws.com</code> as a principal in the trust policy.',
    ),
  ),
  'Schedule?': type(CanaryScheduleOutputSchema).and(
    type('unknown').describe(
      'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
    ),
  ),
  'RunConfig?': CanaryRunConfigOutputSchema,
  'SuccessRetentionPeriodInDays?': type(MaxSize1024Schema).and(
    type('unknown').describe(
      'The number of days to retain data about successful runs of this canary.',
    ),
  ),
  'FailureRetentionPeriodInDays?': type(MaxSize1024Schema).and(
    type('unknown').describe('The number of days to retain data about failed runs of this canary.'),
  ),
  'Status?': type(CanaryStatusSchema).and(
    type('unknown').describe("A structure that contains information about the canary's status."),
  ),
  'Timeline?': type(CanaryTimelineSchema).and(
    type('unknown').describe(
      'A structure that contains information about when the canary was created, modified, and most recently run.',
    ),
  ),
  'ArtifactS3Location?': type(StringSchema).and(
    type('unknown').describe(
      'The location in Amazon S3 where Synthetics stores artifacts from the runs of this canary. Artifacts include the log file, screenshots, and HAR files.',
    ),
  ),
  'EngineArn?': type(FunctionArnSchema).and(
    type('unknown').describe(
      'The ARN of the Lambda function that is used as your canary\'s engine. For more information about Lambda ARN format, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-api-permissions-ref.html">Resources and Conditions for Lambda Actions</a>.',
    ),
  ),
  'RuntimeVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the runtime version to use for the canary. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
    ),
  ),
  'VpcConfig?': VpcConfigOutputSchema,
  'VisualReference?': type(VisualReferenceOutputSchema).and(
    type('unknown').describe(
      'If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run to use as the baseline for screenshots, and the coordinates of any parts of the screen to ignore during the visual monitoring comparison.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of key-value pairs that are associated with the canary.'),
  ),
  'ArtifactConfig?': type(ArtifactConfigOutputSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
    ),
  ),
}).describe('This structure contains all information about one canary in your account.')

export type Canary = typeof CanarySchema.infer

export const CreateCanaryResponseSchema = type({
  'Canary?': type(CanarySchema).and(
    type('unknown').describe('The full details about the canary you have created.'),
  ),
})

export type CreateCanaryResponse = typeof CreateCanaryResponseSchema.infer

export const BlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'))

export type Blob = typeof BlobSchema.infer

export const CodeHandlerSchema = type('string')
  .and(/^([0-9a-zA-Z_-]+\/)*[0-9A-Za-z_\\-]+\.[A-Za-z_][A-Za-z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CodeHandler = typeof CodeHandlerSchema.infer

export const EnvironmentVariableValueSchema = type('string')

export type EnvironmentVariableValue = typeof EnvironmentVariableValueSchema.infer

export const EnvironmentVariablesMapSchema = type({ '[string]': EnvironmentVariableValueSchema })

export type EnvironmentVariablesMap = typeof EnvironmentVariablesMapSchema.infer

export const RequestEntityTooLargeExceptionSchema = type('unknown')

export type RequestEntityTooLargeException = typeof RequestEntityTooLargeExceptionSchema.infer

export const GroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type GroupName = typeof GroupNameSchema.infer

export const GroupArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:group:[0-9a-z]+/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GroupArn = typeof GroupArnSchema.infer

export const GroupSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID of the group.')),
  'Name?': type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'Arn?': type(GroupArnSchema).and(type('unknown').describe('The ARN of the group.')),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The list of key-value pairs that are associated with the canary.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the group was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the group was most recently updated.'),
  ),
}).describe('This structure contains information about one group.')

export type Group = typeof GroupSchema.infer

export const CreateGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe(
      'A structure that contains information about the group that was just created.',
    ),
  ),
})

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const DeleteCanaryResponseSchema = type({})

export type DeleteCanaryResponse = typeof DeleteCanaryResponseSchema.infer

export const DeleteGroupResponseSchema = type({})

export type DeleteGroupResponse = typeof DeleteGroupResponseSchema.infer

export const CanariesSchema = type(CanarySchema).array()

export type Canaries = typeof CanariesSchema.infer

export const TokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 252 || ctx.mustBe('at most 252 characters'))

export type Token = typeof TokenSchema.infer

export const DescribeCanariesResponseSchema = type({
  'Canaries?': type(CanariesSchema).and(
    type('unknown').describe(
      'Returns an array. Each item in the array contains the full information about one canary.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanaries</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type DescribeCanariesResponse = typeof DescribeCanariesResponseSchema.infer

export const CanaryRunStateSchema = type("'RUNNING' | 'PASSED' | 'FAILED'")

export type CanaryRunState = typeof CanaryRunStateSchema.infer

export const CanaryRunStateReasonCodeSchema = type("'CANARY_FAILURE' | 'EXECUTION_FAILURE'")

export type CanaryRunStateReasonCode = typeof CanaryRunStateReasonCodeSchema.infer

export const CanaryRunStatusSchema = type({
  'State?': type(CanaryRunStateSchema).and(
    type('unknown').describe('The current state of the run.'),
  ),
  'StateReason?': type(StringSchema).and(
    type('unknown').describe(
      'If run of the canary failed, this field contains the reason for the error.',
    ),
  ),
  'StateReasonCode?': type(CanaryRunStateReasonCodeSchema).and(
    type('unknown').describe(
      'If this value is <code>CANARY_FAILURE</code>, an exception occurred in the canary code. If this value is <code>EXECUTION_FAILURE</code>, an exception occurred in CloudWatch Synthetics.',
    ),
  ),
}).describe('This structure contains the status information about a canary run.')

export type CanaryRunStatus = typeof CanaryRunStatusSchema.infer

export const CanaryRunTimelineSchema = type({
  'Started?': type(TimestampSchema).and(type('unknown').describe('The start time of the run.')),
  'Completed?': type(TimestampSchema).and(type('unknown').describe('The end time of the run.')),
}).describe('This structure contains the start and end times of a single canary run.')

export type CanaryRunTimeline = typeof CanaryRunTimelineSchema.infer

export const CanaryRunSchema = type({
  'Id?': type(UUIDSchema).and(
    type('unknown').describe('A unique ID that identifies this canary run.'),
  ),
  'Name?': type(CanaryNameSchema).and(type('unknown').describe('The name of the canary.')),
  'Status?': type(CanaryRunStatusSchema).and(type('unknown').describe('The status of this run.')),
  'Timeline?': type(CanaryRunTimelineSchema).and(
    type('unknown').describe('A structure that contains the start and end times of this run.'),
  ),
  'ArtifactS3Location?': type(StringSchema).and(
    type('unknown').describe(
      'The location where the canary stored artifacts from the run. Artifacts include the log file, screenshots, and HAR files.',
    ),
  ),
}).describe('This structure contains the details about one run of one canary.')

export type CanaryRun = typeof CanaryRunSchema.infer

export const CanaryLastRunSchema = type({
  'CanaryName?': type(CanaryNameSchema).and(type('unknown').describe('The name of the canary.')),
  'LastRun?': type(CanaryRunSchema).and(
    type('unknown').describe("The results from this canary's most recent run."),
  ),
}).describe('This structure contains information about the most recent run of a single canary.')

export type CanaryLastRun = typeof CanaryLastRunSchema.infer

export const CanariesLastRunSchema = type(CanaryLastRunSchema).array()

export type CanariesLastRun = typeof CanariesLastRunSchema.infer

export const DescribeCanariesLastRunResponseSchema = type({
  'CanariesLastRun?': type(CanariesLastRunSchema).and(
    type('unknown').describe(
      'An array that contains the information from the most recent run of each canary.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type DescribeCanariesLastRunResponse = typeof DescribeCanariesLastRunResponseSchema.infer

export const RuntimeVersionSchema = type({
  'VersionName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the runtime version. For a list of valid runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the runtime version, created by Amazon.'),
  ),
  'ReleaseDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the runtime version was released.'),
  ),
  'DeprecationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'If this runtime version is deprecated, this value is the date of deprecation.',
    ),
  ),
}).describe(
  'This structure contains information about one canary runtime version. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
)

export type RuntimeVersion = typeof RuntimeVersionSchema.infer

export const RuntimeVersionListSchema = type(RuntimeVersionSchema).array()

export type RuntimeVersionList = typeof RuntimeVersionListSchema.infer

export const DescribeRuntimeVersionsResponseSchema = type({
  'RuntimeVersions?': type(RuntimeVersionListSchema).and(
    type('unknown').describe(
      'An array of objects that display the details about each Synthetics canary runtime version.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type DescribeRuntimeVersionsResponse = typeof DescribeRuntimeVersionsResponseSchema.infer

export const DisassociateResourceResponseSchema = type({})

export type DisassociateResourceResponse = typeof DisassociateResourceResponseSchema.infer

export const GetCanaryResponseSchema = type({
  'Canary?': type(CanarySchema).and(
    type('unknown').describe('A structure that contains the full information about the canary.'),
  ),
})

export type GetCanaryResponse = typeof GetCanaryResponseSchema.infer

export const CanaryRunsSchema = type(CanaryRunSchema).array()

export type CanaryRuns = typeof CanaryRunsSchema.infer

export const GetCanaryRunsResponseSchema = type({
  'CanaryRuns?': type(CanaryRunsSchema).and(
    type('unknown').describe(
      'An array of structures. Each structure contains the details of one of the retrieved canary runs.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type GetCanaryRunsResponse = typeof GetCanaryRunsResponseSchema.infer

export const GetGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe('A structure that contains information about the group.'),
  ),
})

export type GetGroupResponse = typeof GetGroupResponseSchema.infer

export const GroupSummarySchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The unique ID of the group.')),
  'Name?': type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'Arn?': type(GroupArnSchema).and(type('unknown').describe('The ARN of the group.')),
}).describe('A structure containing some information about a group.')

export type GroupSummary = typeof GroupSummarySchema.infer

export const GroupSummaryListSchema = type(GroupSummarySchema).array()

export type GroupSummaryList = typeof GroupSummaryListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListAssociatedGroupsResponseSchema = type({
  'Groups?': type(GroupSummaryListSchema).and(
    type('unknown').describe(
      'An array of structures that contain information about the groups that this canary is associated with.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListAssociatedGroups</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type ListAssociatedGroupsResponse = typeof ListAssociatedGroupsResponseSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ListGroupResourcesResponseSchema = type({
  'Resources?': type(StringListSchema).and(
    type('unknown').describe(
      'An array of ARNs. These ARNs are for the canaries that are associated with the group.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroupResources</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type ListGroupResourcesResponse = typeof ListGroupResourcesResponseSchema.infer

export const ListGroupsResponseSchema = type({
  'Groups?': type(GroupSummaryListSchema).and(
    type('unknown').describe(
      'An array of structures that each contain information about one group.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroups</code> operation to retrieve the next set of results.',
    ),
  ),
})

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The list of tag keys and values associated with the resource that you specified.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const StartCanaryResponseSchema = type({})

export type StartCanaryResponse = typeof StartCanaryResponseSchema.infer

export const StopCanaryResponseSchema = type({})

export type StopCanaryResponse = typeof StopCanaryResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateCanaryResponseSchema = type({})

export type UpdateCanaryResponse = typeof UpdateCanaryResponseSchema.infer

export const ArtifactConfigInputSchema = type({
  'S3Encryption?': type(S3EncryptionConfigSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
    ),
  ),
}).describe(
  'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
)

export type ArtifactConfigInput = typeof ArtifactConfigInputSchema.infer

export const GroupIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GroupIdentifier = typeof GroupIdentifierSchema.infer

export const CanaryArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CanaryArn = typeof CanaryArnSchema.infer

export const AssociateResourceRequestSchema = type({
  ResourceArn: type(CanaryArnSchema).and(
    type('unknown').describe(
      'The ARN of the canary that you want to associate with the specified group.',
    ),
  ),
})

export type AssociateResourceRequest = typeof AssociateResourceRequestSchema.infer

export const CanaryCodeInputSchema = type({
  'S3Bucket?': type(StringSchema).and(
    type('unknown').describe(
      'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
    ),
  ),
  'S3Key?': type(StringSchema).and(
    type('unknown').describe(
      'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
    ),
  ),
  'S3Version?': type(StringSchema).and(
    type('unknown').describe('The S3 version ID of your script.'),
  ),
  'ZipFile?': type(BlobSchema).and(
    type('unknown').describe(
      '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
    ),
  ),
  Handler: type(CodeHandlerSchema).and(
    type('unknown').describe(
      'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
    ),
  ),
}).describe(
  'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
)

export type CanaryCodeInput = typeof CanaryCodeInputSchema.infer

export const CanaryRunConfigInputSchema = type({
  'TimeoutInSeconds?': type(MaxFifteenMinutesInSecondsSchema).and(
    type('unknown').describe(
      "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
    ),
  ),
  'MemoryInMB?': type(MaxSize3008Schema).and(
    type('unknown').describe(
      'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
    ),
  ),
  'ActiveTracing?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
    ),
  ),
  'EnvironmentVariables?': type(EnvironmentVariablesMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
    ),
  ),
}).describe('A structure that contains input information for a canary run.')

export type CanaryRunConfigInput = typeof CanaryRunConfigInputSchema.infer

export const CanaryScheduleInputSchema = type({
  Expression: type(StringSchema).and(
    type('unknown').describe(
      '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
    ),
  ),
  'DurationInSeconds?': type(MaxOneYearInSecondsSchema).and(
    type('unknown').describe(
      'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
    ),
  ),
}).describe(
  'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
)

export type CanaryScheduleInput = typeof CanaryScheduleInputSchema.infer

export const VpcConfigInputSchema = type({
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe('The IDs of the subnets where this canary is to run.'),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('The IDs of the security groups for this canary.'),
  ),
}).describe(
  'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
)

export type VpcConfigInput = typeof VpcConfigInputSchema.infer

export const CreateCanaryRequestSchema = type({
  Name: type(CanaryNameSchema).and(
    type('unknown').describe(
      '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
    ),
  ),
  Code: type(CanaryCodeInputSchema).and(
    type('unknown').describe(
      'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
    ),
  ),
  ArtifactS3Location: type(StringSchema).and(
    type('unknown').describe(
      "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
    ),
  ),
  ExecutionRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
    ),
  ),
  Schedule: type(CanaryScheduleInputSchema).and(
    type('unknown').describe(
      'A structure that contains information about how often the canary is to run and when these test runs are to stop.',
    ),
  ),
  'RunConfig?': type(CanaryRunConfigInputSchema).and(
    type('unknown').describe(
      '<p>A structure that contains the configuration for individual canary runs, such as timeout value and environment variables.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
    ),
  ),
  'SuccessRetentionPeriodInDays?': type(MaxSize1024Schema).and(
    type('unknown').describe(
      'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
    ),
  ),
  'FailureRetentionPeriodInDays?': type(MaxSize1024Schema).and(
    type('unknown').describe(
      'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
    ),
  ),
  RuntimeVersion: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
    ),
  ),
  'VpcConfig?': type(VpcConfigInputSchema).and(
    type('unknown').describe(
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
    ),
  ),
  'ArtifactConfig?': type(ArtifactConfigInputSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
    ),
  ),
})

export type CreateCanaryRequest = typeof CreateCanaryRequestSchema.infer

export const CreateGroupRequestSchema = type({
  Name: type(GroupNameSchema).and(
    type('unknown').describe(
      '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
    ),
  ),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DeleteCanaryRequestSchema = type({})

export type DeleteCanaryRequest = typeof DeleteCanaryRequestSchema.infer

export const DeleteGroupRequestSchema = type({})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DescribeCanariesLastRunNameFilterSchema = type(type(CanaryNameSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type DescribeCanariesLastRunNameFilter = typeof DescribeCanariesLastRunNameFilterSchema.infer

export const MaxSize100Schema = type('number.integer >= 1 & number.integer <= 100')

export type MaxSize100 = typeof MaxSize100Schema.infer

export const DescribeCanariesLastRunRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
    ),
  ),
  'Names?': type(DescribeCanariesLastRunNameFilterSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
    ),
  ),
})

export type DescribeCanariesLastRunRequest = typeof DescribeCanariesLastRunRequestSchema.infer

export const DescribeCanariesNameFilterSchema = type(type(CanaryNameSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type DescribeCanariesNameFilter = typeof DescribeCanariesNameFilterSchema.infer

export const MaxCanaryResultsSchema = type('number.integer >= 1 & number.integer <= 20')

export type MaxCanaryResults = typeof MaxCanaryResultsSchema.infer

export const DescribeCanariesRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxCanaryResultsSchema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
    ),
  ),
  'Names?': type(DescribeCanariesNameFilterSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
    ),
  ),
})

export type DescribeCanariesRequest = typeof DescribeCanariesRequestSchema.infer

export const DescribeRuntimeVersionsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
    ),
  ),
})

export type DescribeRuntimeVersionsRequest = typeof DescribeRuntimeVersionsRequestSchema.infer

export const DisassociateResourceRequestSchema = type({
  ResourceArn: type(CanaryArnSchema).and(
    type('unknown').describe(
      'The ARN of the canary that you want to remove from the specified group.',
    ),
  ),
})

export type DisassociateResourceRequest = typeof DisassociateResourceRequestSchema.infer

export const EnvironmentVariableNameSchema = type('string').and(/[a-zA-Z]([a-zA-Z0-9_])+/)

export type EnvironmentVariableName = typeof EnvironmentVariableNameSchema.infer

export const GetCanaryRequestSchema = type({})

export type GetCanaryRequest = typeof GetCanaryRequestSchema.infer

export const GetCanaryRunsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
    ),
  ),
})

export type GetCanaryRunsRequest = typeof GetCanaryRunsRequestSchema.infer

export const GetGroupRequestSchema = type({})

export type GetGroupRequest = typeof GetGroupRequestSchema.infer

export const MaxGroupResultsSchema = type('number.integer >= 1 & number.integer <= 20')

export type MaxGroupResults = typeof MaxGroupResultsSchema.infer

export const ListAssociatedGroupsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxGroupResultsSchema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
    ),
  ),
})

export type ListAssociatedGroupsRequest = typeof ListAssociatedGroupsRequestSchema.infer

export const ListGroupResourcesRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxGroupResultsSchema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
    ),
  ),
})

export type ListGroupResourcesRequest = typeof ListGroupResourcesRequestSchema.infer

export const ListGroupsRequestSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
    ),
  ),
  'MaxResults?': type(MaxGroupResultsSchema).and(
    type('unknown').describe(
      'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
    ),
  ),
})

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ResourceArnSchema = type('string')
  .and(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartCanaryRequestSchema = type({})

export type StartCanaryRequest = typeof StartCanaryRequestSchema.infer

export const StopCanaryRequestSchema = type({})

export type StopCanaryRequest = typeof StopCanaryRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe('The list of key-value pairs to associate with the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const VisualReferenceInputSchema = type({
  'BaseScreenshots?': type(BaseScreenshotsSchema).and(
    type('unknown').describe(
      "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
    ),
  ),
  BaseCanaryRunId: type(StringSchema).and(
    type('unknown').describe(
      'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
    ),
  ),
}).describe(
  '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
)

export type VisualReferenceInput = typeof VisualReferenceInputSchema.infer

export const UpdateCanaryRequestSchema = type({
  'Code?': type(CanaryCodeInputSchema).and(
    type('unknown').describe(
      'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
    ),
  ),
  'ExecutionRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
    ),
  ),
  'RuntimeVersion?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
    ),
  ),
  'Schedule?': type(CanaryScheduleInputSchema).and(
    type('unknown').describe(
      'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
    ),
  ),
  'RunConfig?': type(CanaryRunConfigInputSchema).and(
    type('unknown').describe(
      '<p>A structure that contains the timeout value that is used for each individual run of the canary.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
    ),
  ),
  'SuccessRetentionPeriodInDays?': type(MaxSize1024Schema).and(
    type('unknown').describe(
      'The number of days to retain data about successful runs of this canary.',
    ),
  ),
  'FailureRetentionPeriodInDays?': type(MaxSize1024Schema).and(
    type('unknown').describe('The number of days to retain data about failed runs of this canary.'),
  ),
  'VpcConfig?': type(VpcConfigInputSchema).and(
    type('unknown').describe(
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
    ),
  ),
  'VisualReference?': type(VisualReferenceInputSchema).and(
    type('unknown').describe(
      '<p>Defines the screenshots to use as the baseline for comparisons during visual monitoring comparisons during future runs of this canary. If you omit this parameter, no changes are made to any baseline screenshots that the canary might be using already.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
    ),
  ),
  'ArtifactS3Location?': type(StringSchema).and(
    type('unknown').describe(
      "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
    ),
  ),
  'ArtifactConfig?': type(ArtifactConfigInputSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
    ),
  ),
})

export type UpdateCanaryRequest = typeof UpdateCanaryRequestSchema.infer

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

export const patchGroupGroupIdentifierAssociateHandler = defineHandler({
  param: {
    '~standard': type({
      groupIdentifier: type('string')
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
      ResourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the canary that you want to associate with the specified group.'),
    })['~standard'],
  },
  response: { '~standard': AssociateResourceResponseSchema['~standard'] },
})

export const postGroupHandler = defineHandler({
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
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateGroupResponseSchema['~standard'] },
})

export const getGroupGroupIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      groupIdentifier: type('string')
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
  response: { '~standard': GetGroupResponseSchema['~standard'] },
})

export const deleteGroupGroupIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      groupIdentifier: type('string')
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
  response: { '~standard': DeleteGroupResponseSchema['~standard'] },
})

export const patchGroupGroupIdentifierDisassociateHandler = defineHandler({
  param: {
    '~standard': type({
      groupIdentifier: type('string')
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
      ResourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the canary that you want to remove from the specified group.'),
    })['~standard'],
  },
  response: { '~standard': DisassociateResourceResponseSchema['~standard'] },
})

export const postGroupGroupIdentifierResourcesHandler = defineHandler({
  param: {
    '~standard': type({
      groupIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 20').describe(
        'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListGroupResourcesResponseSchema['~standard'] },
})

export const postCanaryHandler = defineHandler({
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
      Name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
        .describe(
          '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
        ),
      Code: type({
        'S3Bucket?': type(StringSchema).and(
          type('unknown').describe(
            'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
          ),
        ),
        'S3Key?': type(StringSchema).and(
          type('unknown').describe(
            'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
          ),
        ),
        'S3Version?': type(StringSchema).and(
          type('unknown').describe('The S3 version ID of your script.'),
        ),
        'ZipFile?': type(BlobSchema).and(
          type('unknown').describe(
            '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
          ),
        ),
        'Handler?': type(CodeHandlerSchema).and(
          type('unknown').describe(
            'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
          ),
        ),
      }).describe(
        'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
      ),
      ArtifactS3Location: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        ),
      ExecutionRoleArn: type('string')
        .and(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
        ),
      Schedule: type({
        'Expression?': type(StringSchema).and(
          type('unknown').describe(
            '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
          ),
        ),
        'DurationInSeconds?': type(MaxOneYearInSecondsSchema).and(
          type('unknown').describe(
            'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
          ),
        ),
      }).describe(
        'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
      ),
      'RunConfig?': type({
        'TimeoutInSeconds?': type(MaxFifteenMinutesInSecondsSchema).and(
          type('unknown').describe(
            "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
          ),
        ),
        'MemoryInMB?': type(MaxSize3008Schema).and(
          type('unknown').describe(
            'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
          ),
        ),
        'ActiveTracing?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
          ),
        ),
        'EnvironmentVariables?': type(EnvironmentVariablesMapSchema).and(
          type('unknown').describe(
            '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
          ),
        ),
      }).describe('A structure that contains input information for a canary run.'),
      'SuccessRetentionPeriodInDays?': type(
        'number.integer >= 1 & number.integer <= 1024',
      ).describe(
        'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
      ),
      'FailureRetentionPeriodInDays?': type(
        'number.integer >= 1 & number.integer <= 1024',
      ).describe(
        'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
      ),
      RuntimeVersion: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        ),
      'VpcConfig?': type({
        'SubnetIds?': type(SubnetIdsSchema).and(
          type('unknown').describe('The IDs of the subnets where this canary is to run.'),
        ),
        'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
          type('unknown').describe('The IDs of the security groups for this canary.'),
        ),
      }).describe(
        'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
      ),
      'ArtifactConfig?': type({
        'S3Encryption?': type(S3EncryptionConfigSchema).and(
          type('unknown').describe(
            'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
          ),
        ),
      }).describe(
        'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateCanaryResponseSchema['~standard'] },
})

export const getCanaryNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters')),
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
  response: { '~standard': GetCanaryResponseSchema['~standard'] },
})

export const deleteCanaryNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'deleteLambda?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  response: { '~standard': DeleteCanaryResponseSchema['~standard'] },
})

export const patchCanaryNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters')),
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
      'Code?': type({
        'S3Bucket?': type(StringSchema).and(
          type('unknown').describe(
            'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
          ),
        ),
        'S3Key?': type(StringSchema).and(
          type('unknown').describe(
            'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
          ),
        ),
        'S3Version?': type(StringSchema).and(
          type('unknown').describe('The S3 version ID of your script.'),
        ),
        'ZipFile?': type(BlobSchema).and(
          type('unknown').describe(
            '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
          ),
        ),
        'Handler?': type(CodeHandlerSchema).and(
          type('unknown').describe(
            'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
          ),
        ),
      }).describe(
        'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
      ),
      'ExecutionRoleArn?': type('string')
        .and(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
        ),
      'RuntimeVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        ),
      'Schedule?': type({
        'Expression?': type(StringSchema).and(
          type('unknown').describe(
            '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
          ),
        ),
        'DurationInSeconds?': type(MaxOneYearInSecondsSchema).and(
          type('unknown').describe(
            'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
          ),
        ),
      }).describe(
        'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
      ),
      'RunConfig?': type({
        'TimeoutInSeconds?': type(MaxFifteenMinutesInSecondsSchema).and(
          type('unknown').describe(
            "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
          ),
        ),
        'MemoryInMB?': type(MaxSize3008Schema).and(
          type('unknown').describe(
            'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
          ),
        ),
        'ActiveTracing?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
          ),
        ),
        'EnvironmentVariables?': type(EnvironmentVariablesMapSchema).and(
          type('unknown').describe(
            '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
          ),
        ),
      }).describe('A structure that contains input information for a canary run.'),
      'SuccessRetentionPeriodInDays?': type(
        'number.integer >= 1 & number.integer <= 1024',
      ).describe('The number of days to retain data about successful runs of this canary.'),
      'FailureRetentionPeriodInDays?': type(
        'number.integer >= 1 & number.integer <= 1024',
      ).describe('The number of days to retain data about failed runs of this canary.'),
      'VpcConfig?': type({
        'SubnetIds?': type(SubnetIdsSchema).and(
          type('unknown').describe('The IDs of the subnets where this canary is to run.'),
        ),
        'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
          type('unknown').describe('The IDs of the security groups for this canary.'),
        ),
      }).describe(
        'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
      ),
      'VisualReference?': type({
        'BaseScreenshots?': type(BaseScreenshotsSchema).and(
          type('unknown').describe(
            "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
          ),
        ),
        'BaseCanaryRunId?': type(StringSchema).and(
          type('unknown').describe(
            'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
          ),
        ),
      }).describe(
        '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
      ),
      'ArtifactS3Location?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        ),
      'ArtifactConfig?': type({
        'S3Encryption?': type(S3EncryptionConfigSchema).and(
          type('unknown').describe(
            'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
          ),
        ),
      }).describe(
        'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateCanaryResponseSchema['~standard'] },
})

export const postCanaryNameRunsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 252 || ctx.mustBe('at most 252 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetCanaryRunsResponseSchema['~standard'] },
})

export const postCanaryNameStartHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters')),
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
  response: { '~standard': StartCanaryResponseSchema['~standard'] },
})

export const postCanaryNameStopHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9a-z_\-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters')),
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
  response: { '~standard': StopCanaryResponseSchema['~standard'] },
})

export const postCanariesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 252 || ctx.mustBe('at most 252 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 20').describe(
        'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
      ),
      'Names?': type(type(CanaryNameSchema).array())
        .and(type('1 <= unknown[] <= 5'))
        .describe(
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': DescribeCanariesResponseSchema['~standard'] },
})

export const postCanariesLastRunHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 252 || ctx.mustBe('at most 252 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
      ),
      'Names?': type(type(CanaryNameSchema).array())
        .and(type('1 <= unknown[] <= 5'))
        .describe(
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': DescribeCanariesLastRunResponseSchema['~standard'] },
})

export const postRuntimeVersionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 252 || ctx.mustBe('at most 252 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeRuntimeVersionsResponseSchema['~standard'] },
})

export const postResourceResourceArnGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 20').describe(
        'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListAssociatedGroupsResponseSchema['~standard'] },
})

export const postGroupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .and(/^.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 20').describe(
        'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The list of key-value pairs to associate with the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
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
