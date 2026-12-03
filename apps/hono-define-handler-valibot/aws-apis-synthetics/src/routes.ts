import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateResourceResponseSchema = v.partial(v.object({}))

export type AssociateResourceResponse = v.InferOutput<typeof AssociateResourceResponseSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const UUIDSchema = v.pipe(
  v.string(),
  v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const CanaryNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-z_\-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(21),
)

export type CanaryName = v.InferOutput<typeof CanaryNameSchema>

export const StringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type String = v.InferOutput<typeof StringSchema>

export const CanaryCodeOutputSchema = v.pipe(
  v.partial(
    v.object({
      SourceLocationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Lambda layer where Synthetics stores the canary script code.',
          ),
        ),
      ]),
      Handler: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The entry point to use for the source code when running the canary.'),
        ),
      ]),
    }),
  ),
  v.description(
    "This structure contains information about the canary's Lambda handler and where its code is stored by CloudWatch Synthetics.",
  ),
)

export type CanaryCodeOutput = v.InferOutput<typeof CanaryCodeOutputSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const MaxOneYearInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(31622400),
)

export type MaxOneYearInSeconds = v.InferOutput<typeof MaxOneYearInSecondsSchema>

export const CanaryScheduleOutputSchema = v.pipe(
  v.partial(
    v.object({
      Expression: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
          ),
        ),
      ]),
      DurationInSeconds: v.intersect([
        MaxOneYearInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long, in seconds, for the canary to continue making regular runs after it was created. The runs are performed according to the schedule in the <code>Expression</code> value.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value.',
  ),
)

export type CanaryScheduleOutput = v.InferOutput<typeof CanaryScheduleOutputSchema>

export const MaxFifteenMinutesInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(3),
  v.maxValue(840),
)

export type MaxFifteenMinutesInSeconds = v.InferOutput<typeof MaxFifteenMinutesInSecondsSchema>

export const MaxSize3008Schema = v.pipe(v.number(), v.integer(), v.minValue(960), v.maxValue(3008))

export type MaxSize3008 = v.InferOutput<typeof MaxSize3008Schema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const CanaryRunConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      TimeoutInSeconds: v.intersect([
        MaxFifteenMinutesInSecondsSchema,
        v.pipe(
          v.any(),
          v.description('How long the canary is allowed to run before it must stop.'),
        ),
      ]),
      MemoryInMB: v.intersect([
        MaxSize3008Schema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
          ),
        ),
      ]),
      ActiveTracing: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Displays whether this canary run used active X-Ray tracing. '),
        ),
      ]),
    }),
  ),
  v.description('A structure that contains information about a canary run.'),
)

export type CanaryRunConfigOutput = v.InferOutput<typeof CanaryRunConfigOutputSchema>

export const MaxSize1024Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024))

export type MaxSize1024 = v.InferOutput<typeof MaxSize1024Schema>

export const CanaryStateSchema = v.picklist([
  'CREATING',
  'READY',
  'STARTING',
  'RUNNING',
  'UPDATING',
  'STOPPING',
  'STOPPED',
  'ERROR',
  'DELETING',
])

export type CanaryState = v.InferOutput<typeof CanaryStateSchema>

export const CanaryStateReasonCodeSchema = v.picklist([
  'INVALID_PERMISSIONS',
  'CREATE_PENDING',
  'CREATE_IN_PROGRESS',
  'CREATE_FAILED',
  'UPDATE_PENDING',
  'UPDATE_IN_PROGRESS',
  'UPDATE_COMPLETE',
  'ROLLBACK_COMPLETE',
  'ROLLBACK_FAILED',
  'DELETE_IN_PROGRESS',
  'DELETE_FAILED',
  'SYNC_DELETE_IN_PROGRESS',
])

export type CanaryStateReasonCode = v.InferOutput<typeof CanaryStateReasonCodeSchema>

export const CanaryStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        CanaryStateSchema,
        v.pipe(v.any(), v.description('The current state of the canary.')),
      ]),
      StateReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the canary has insufficient permissions to run, this field provides more details.',
          ),
        ),
      ]),
      StateReasonCode: v.intersect([
        CanaryStateReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description('If the canary cannot run or has failed, this field displays the reason.'),
        ),
      ]),
    }),
  ),
  v.description('A structure that contains the current state of the canary.'),
)

export type CanaryStatus = v.InferOutput<typeof CanaryStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CanaryTimelineSchema = v.pipe(
  v.partial(
    v.object({
      Created: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the canary was created.')),
      ]),
      LastModified: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the canary was most recently modified.')),
      ]),
      LastStarted: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description("The date and time that the canary's most recent run started."),
        ),
      ]),
      LastStopped: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description("The date and time that the canary's most recent run ended."),
        ),
      ]),
    }),
  ),
  v.description(
    'This structure contains information about when the canary was created and modified.',
  ),
)

export type CanaryTimeline = v.InferOutput<typeof CanaryTimelineSchema>

export const FunctionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type FunctionArn = v.InferOutput<typeof FunctionArnSchema>

export const VpcIdSchema = v.string()

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.string()

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(v.array(SubnetIdSchema), v.minLength(0), v.maxLength(16))

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.string()

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(0),
  v.maxLength(5),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const VpcConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The IDs of the VPC where this canary is to run.')),
      ]),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(v.any(), v.description('The IDs of the subnets where this canary is to run.')),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(v.any(), v.description('The IDs of the security groups for this canary.')),
      ]),
    }),
  ),
  v.description(
    'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  ),
)

export type VpcConfigOutput = v.InferOutput<typeof VpcConfigOutputSchema>

export const BaseScreenshotConfigIgnoreCoordinateSchema = v.pipe(
  v.string(),
  v.regex(/^(-?\d{1,5}\.?\d{0,2},){3}(-?\d{1,5}\.?\d{0,2}){1}$/),
)

export type BaseScreenshotConfigIgnoreCoordinate = v.InferOutput<
  typeof BaseScreenshotConfigIgnoreCoordinateSchema
>

export const BaseScreenshotIgnoreCoordinatesSchema = v.pipe(
  v.array(BaseScreenshotConfigIgnoreCoordinateSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type BaseScreenshotIgnoreCoordinates = v.InferOutput<
  typeof BaseScreenshotIgnoreCoordinatesSchema
>

export const BaseScreenshotSchema = v.pipe(
  v.object({
    ScreenshotName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the screenshot. This is generated the first time the canary is run after the <code>UpdateCanary</code> operation that specified for this canary to perform visual monitoring.',
        ),
      ),
    ]),
    IgnoreCoordinates: v.optional(
      v.intersect([
        BaseScreenshotIgnoreCoordinatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Coordinates that define the part of a screen to ignore during screenshot comparisons. To obtain the coordinates to use here, use the CloudWatch console to draw the boundaries on the screen. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/synthetics_canaries_deletion.html"> Editing or deleting a canary</a> ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A structure representing a screenshot that is used as a baseline during visual monitoring comparisons made by the canary.',
  ),
)

export type BaseScreenshot = v.InferOutput<typeof BaseScreenshotSchema>

export const BaseScreenshotsSchema = v.array(BaseScreenshotSchema)

export type BaseScreenshots = v.InferOutput<typeof BaseScreenshotsSchema>

export const VisualReferenceOutputSchema = v.pipe(
  v.partial(
    v.object({
      BaseScreenshots: v.intersect([
        BaseScreenshotsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of screenshots that are used as the baseline for comparisons during visual monitoring.',
          ),
        ),
      ]),
      BaseCanaryRunId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the canary run that produced the baseline screenshots that are used for visual monitoring comparisons by this canary.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run that is used as the baseline for screenshots, and the coordinates of any parts of those screenshots that are ignored during visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later.</p>',
  ),
)

export type VisualReferenceOutput = v.InferOutput<typeof VisualReferenceOutputSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const EncryptionModeSchema = v.picklist(['SSE_S3', 'SSE_KMS'])

export type EncryptionMode = v.InferOutput<typeof EncryptionModeSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:kms:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:key\/[\w\-\/]+/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const S3EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      EncryptionMode: v.intersect([
        EncryptionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The encryption method to use for artifacts created by this canary. Specify <code>SSE_S3</code> to use server-side encryption (SSE) with an Amazon S3-managed key. Specify <code>SSE-KMS</code> to use server-side encryption with a customer-managed KMS key.</p> <p>If you omit this parameter, an Amazon Web Services-managed KMS key is used. </p>',
          ),
        ),
      ]),
      KmsKeyArn: v.intersect([
        KmsKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the customer-managed KMS key to use, if you specify <code>SSE-KMS</code> for <code>EncryptionMode</code> ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A structure that contains the configuration of encryption-at-rest settings for canary artifacts that the canary uploads to Amazon S3. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> </p>',
  ),
)

export type S3EncryptionConfig = v.InferOutput<typeof S3EncryptionConfigSchema>

export const ArtifactConfigOutputSchema = v.pipe(
  v.partial(
    v.object({
      S3Encryption: v.intersect([
        S3EncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that contains the configuration of encryption settings for canary artifacts that are stored in Amazon S3. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  ),
)

export type ArtifactConfigOutput = v.InferOutput<typeof ArtifactConfigOutputSchema>

export const CanarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The unique ID of this canary.')),
      ]),
      Name: v.intersect([
        CanaryNameSchema,
        v.pipe(v.any(), v.description('The name of the canary.')),
      ]),
      Code: CanaryCodeOutputSchema,
      ExecutionRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM role used to run the canary. This role must include <code>lambda.amazonaws.com</code> as a principal in the trust policy.',
          ),
        ),
      ]),
      Schedule: v.intersect([
        CanaryScheduleOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
          ),
        ),
      ]),
      RunConfig: CanaryRunConfigOutputSchema,
      SuccessRetentionPeriodInDays: v.intersect([
        MaxSize1024Schema,
        v.pipe(
          v.any(),
          v.description('The number of days to retain data about successful runs of this canary.'),
        ),
      ]),
      FailureRetentionPeriodInDays: v.intersect([
        MaxSize1024Schema,
        v.pipe(
          v.any(),
          v.description('The number of days to retain data about failed runs of this canary.'),
        ),
      ]),
      Status: v.intersect([
        CanaryStatusSchema,
        v.pipe(
          v.any(),
          v.description("A structure that contains information about the canary's status."),
        ),
      ]),
      Timeline: v.intersect([
        CanaryTimelineSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that contains information about when the canary was created, modified, and most recently run.',
          ),
        ),
      ]),
      ArtifactS3Location: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon S3 where Synthetics stores artifacts from the runs of this canary. Artifacts include the log file, screenshots, and HAR files.',
          ),
        ),
      ]),
      EngineArn: v.intersect([
        FunctionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Lambda function that is used as your canary\'s engine. For more information about Lambda ARN format, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-api-permissions-ref.html">Resources and Conditions for Lambda Actions</a>.',
          ),
        ),
      ]),
      RuntimeVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the runtime version to use for the canary. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
          ),
        ),
      ]),
      VpcConfig: VpcConfigOutputSchema,
      VisualReference: v.intersect([
        VisualReferenceOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run to use as the baseline for screenshots, and the coordinates of any parts of the screen to ignore during the visual monitoring comparison.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The list of key-value pairs that are associated with the canary.'),
        ),
      ]),
      ArtifactConfig: v.intersect([
        ArtifactConfigOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
          ),
        ),
      ]),
    }),
  ),
  v.description('This structure contains all information about one canary in your account.'),
)

export type Canary = v.InferOutput<typeof CanarySchema>

export const CreateCanaryResponseSchema = v.partial(
  v.object({
    Canary: v.intersect([
      CanarySchema,
      v.pipe(v.any(), v.description('The full details about the canary you have created.')),
    ]),
  }),
)

export type CreateCanaryResponse = v.InferOutput<typeof CreateCanaryResponseSchema>

export const BlobSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000000))

export type Blob = v.InferOutput<typeof BlobSchema>

export const CodeHandlerSchema = v.pipe(
  v.string(),
  v.regex(/^([0-9a-zA-Z_-]+\/)*[0-9A-Za-z_\\-]+\.[A-Za-z_][A-Za-z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CodeHandler = v.InferOutput<typeof CodeHandlerSchema>

export const EnvironmentVariableValueSchema = v.string()

export type EnvironmentVariableValue = v.InferOutput<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariablesMapSchema = v.record(v.string(), EnvironmentVariableValueSchema)

export type EnvironmentVariablesMap = v.InferOutput<typeof EnvironmentVariablesMapSchema>

export const RequestEntityTooLargeExceptionSchema = v.any()

export type RequestEntityTooLargeException = v.InferOutput<
  typeof RequestEntityTooLargeExceptionSchema
>

export const GroupNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const GroupArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:group:[0-9a-z]+/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GroupArn = v.InferOutput<typeof GroupArnSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the group.')),
      ]),
      Name: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      Arn: v.intersect([GroupArnSchema, v.pipe(v.any(), v.description('The ARN of the group.'))]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The list of key-value pairs that are associated with the canary.'),
        ),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the group was created.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time that the group was most recently updated.'),
        ),
      ]),
    }),
  ),
  v.description('This structure contains information about one group.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const CreateGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains information about the group that was just created.',
        ),
      ),
    ]),
  }),
)

export type CreateGroupResponse = v.InferOutput<typeof CreateGroupResponseSchema>

export const DeleteCanaryResponseSchema = v.partial(v.object({}))

export type DeleteCanaryResponse = v.InferOutput<typeof DeleteCanaryResponseSchema>

export const DeleteGroupResponseSchema = v.partial(v.object({}))

export type DeleteGroupResponse = v.InferOutput<typeof DeleteGroupResponseSchema>

export const CanariesSchema = v.array(CanarySchema)

export type Canaries = v.InferOutput<typeof CanariesSchema>

export const TokenSchema = v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(252))

export type Token = v.InferOutput<typeof TokenSchema>

export const DescribeCanariesResponseSchema = v.partial(
  v.object({
    Canaries: v.intersect([
      CanariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns an array. Each item in the array contains the full information about one canary.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanaries</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeCanariesResponse = v.InferOutput<typeof DescribeCanariesResponseSchema>

export const CanaryRunStateSchema = v.picklist(['RUNNING', 'PASSED', 'FAILED'])

export type CanaryRunState = v.InferOutput<typeof CanaryRunStateSchema>

export const CanaryRunStateReasonCodeSchema = v.picklist(['CANARY_FAILURE', 'EXECUTION_FAILURE'])

export type CanaryRunStateReasonCode = v.InferOutput<typeof CanaryRunStateReasonCodeSchema>

export const CanaryRunStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        CanaryRunStateSchema,
        v.pipe(v.any(), v.description('The current state of the run.')),
      ]),
      StateReason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If run of the canary failed, this field contains the reason for the error.',
          ),
        ),
      ]),
      StateReasonCode: v.intersect([
        CanaryRunStateReasonCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this value is <code>CANARY_FAILURE</code>, an exception occurred in the canary code. If this value is <code>EXECUTION_FAILURE</code>, an exception occurred in CloudWatch Synthetics.',
          ),
        ),
      ]),
    }),
  ),
  v.description('This structure contains the status information about a canary run.'),
)

export type CanaryRunStatus = v.InferOutput<typeof CanaryRunStatusSchema>

export const CanaryRunTimelineSchema = v.pipe(
  v.partial(
    v.object({
      Started: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the run.')),
      ]),
      Completed: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The end time of the run.')),
      ]),
    }),
  ),
  v.description('This structure contains the start and end times of a single canary run.'),
)

export type CanaryRunTimeline = v.InferOutput<typeof CanaryRunTimelineSchema>

export const CanaryRunSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('A unique ID that identifies this canary run.')),
      ]),
      Name: v.intersect([
        CanaryNameSchema,
        v.pipe(v.any(), v.description('The name of the canary.')),
      ]),
      Status: v.intersect([
        CanaryRunStatusSchema,
        v.pipe(v.any(), v.description('The status of this run.')),
      ]),
      Timeline: v.intersect([
        CanaryRunTimelineSchema,
        v.pipe(
          v.any(),
          v.description('A structure that contains the start and end times of this run.'),
        ),
      ]),
      ArtifactS3Location: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location where the canary stored artifacts from the run. Artifacts include the log file, screenshots, and HAR files.',
          ),
        ),
      ]),
    }),
  ),
  v.description('This structure contains the details about one run of one canary.'),
)

export type CanaryRun = v.InferOutput<typeof CanaryRunSchema>

export const CanaryLastRunSchema = v.pipe(
  v.partial(
    v.object({
      CanaryName: v.intersect([
        CanaryNameSchema,
        v.pipe(v.any(), v.description('The name of the canary.')),
      ]),
      LastRun: v.intersect([
        CanaryRunSchema,
        v.pipe(v.any(), v.description("The results from this canary's most recent run.")),
      ]),
    }),
  ),
  v.description(
    'This structure contains information about the most recent run of a single canary.',
  ),
)

export type CanaryLastRun = v.InferOutput<typeof CanaryLastRunSchema>

export const CanariesLastRunSchema = v.array(CanaryLastRunSchema)

export type CanariesLastRun = v.InferOutput<typeof CanariesLastRunSchema>

export const DescribeCanariesLastRunResponseSchema = v.partial(
  v.object({
    CanariesLastRun: v.intersect([
      CanariesLastRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array that contains the information from the most recent run of each canary.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeCanariesLastRunResponse = v.InferOutput<
  typeof DescribeCanariesLastRunResponseSchema
>

export const RuntimeVersionSchema = v.pipe(
  v.partial(
    v.object({
      VersionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the runtime version. For a list of valid runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the runtime version, created by Amazon.')),
      ]),
      ReleaseDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the runtime version was released.')),
      ]),
      DeprecationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'If this runtime version is deprecated, this value is the date of deprecation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This structure contains information about one canary runtime version. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
  ),
)

export type RuntimeVersion = v.InferOutput<typeof RuntimeVersionSchema>

export const RuntimeVersionListSchema = v.array(RuntimeVersionSchema)

export type RuntimeVersionList = v.InferOutput<typeof RuntimeVersionListSchema>

export const DescribeRuntimeVersionsResponseSchema = v.partial(
  v.object({
    RuntimeVersions: v.intersect([
      RuntimeVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects that display the details about each Synthetics canary runtime version.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type DescribeRuntimeVersionsResponse = v.InferOutput<
  typeof DescribeRuntimeVersionsResponseSchema
>

export const DisassociateResourceResponseSchema = v.partial(v.object({}))

export type DisassociateResourceResponse = v.InferOutput<typeof DisassociateResourceResponseSchema>

export const GetCanaryResponseSchema = v.partial(
  v.object({
    Canary: v.intersect([
      CanarySchema,
      v.pipe(
        v.any(),
        v.description('A structure that contains the full information about the canary.'),
      ),
    ]),
  }),
)

export type GetCanaryResponse = v.InferOutput<typeof GetCanaryResponseSchema>

export const CanaryRunsSchema = v.array(CanaryRunSchema)

export type CanaryRuns = v.InferOutput<typeof CanaryRunsSchema>

export const GetCanaryRunsResponseSchema = v.partial(
  v.object({
    CanaryRuns: v.intersect([
      CanaryRunsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of structures. Each structure contains the details of one of the retrieved canary runs.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type GetCanaryRunsResponse = v.InferOutput<typeof GetCanaryRunsResponseSchema>

export const GetGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(v.any(), v.description('A structure that contains information about the group.')),
    ]),
  }),
)

export type GetGroupResponse = v.InferOutput<typeof GetGroupResponseSchema>

export const GroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the group.')),
      ]),
      Name: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      Arn: v.intersect([GroupArnSchema, v.pipe(v.any(), v.description('The ARN of the group.'))]),
    }),
  ),
  v.description('A structure containing some information about a group.'),
)

export type GroupSummary = v.InferOutput<typeof GroupSummarySchema>

export const GroupSummaryListSchema = v.array(GroupSummarySchema)

export type GroupSummaryList = v.InferOutput<typeof GroupSummaryListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListAssociatedGroupsResponseSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of structures that contain information about the groups that this canary is associated with.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListAssociatedGroups</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedGroupsResponse = v.InferOutput<typeof ListAssociatedGroupsResponseSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const ListGroupResourcesResponseSchema = v.partial(
  v.object({
    Resources: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of ARNs. These ARNs are for the canaries that are associated with the group.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroupResources</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListGroupResourcesResponse = v.InferOutput<typeof ListGroupResourcesResponseSchema>

export const ListGroupsResponseSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('An array of structures that each contain information about one group.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroups</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
  }),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of tag keys and values associated with the resource that you specified.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const StartCanaryResponseSchema = v.partial(v.object({}))

export type StartCanaryResponse = v.InferOutput<typeof StartCanaryResponseSchema>

export const StopCanaryResponseSchema = v.partial(v.object({}))

export type StopCanaryResponse = v.InferOutput<typeof StopCanaryResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateCanaryResponseSchema = v.partial(v.object({}))

export type UpdateCanaryResponse = v.InferOutput<typeof UpdateCanaryResponseSchema>

export const ArtifactConfigInputSchema = v.pipe(
  v.partial(
    v.object({
      S3Encryption: v.intersect([
        S3EncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  ),
)

export type ArtifactConfigInput = v.InferOutput<typeof ArtifactConfigInputSchema>

export const GroupIdentifierSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type GroupIdentifier = v.InferOutput<typeof GroupIdentifierSchema>

export const CanaryArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type CanaryArn = v.InferOutput<typeof CanaryArnSchema>

export const AssociateResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    CanaryArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the canary that you want to associate with the specified group.'),
    ),
  ]),
})

export type AssociateResourceRequest = v.InferOutput<typeof AssociateResourceRequestSchema>

export const CanaryCodeInputSchema = v.pipe(
  v.object({
    S3Bucket: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
          ),
        ),
      ]),
    ),
    S3Key: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
          ),
        ),
      ]),
    ),
    S3Version: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The S3 version ID of your script.')),
      ]),
    ),
    ZipFile: v.optional(
      v.intersect([
        BlobSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
          ),
        ),
      ]),
    ),
    Handler: v.intersect([
      CodeHandlerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
  ),
)

export type CanaryCodeInput = v.InferOutput<typeof CanaryCodeInputSchema>

export const CanaryRunConfigInputSchema = v.pipe(
  v.partial(
    v.object({
      TimeoutInSeconds: v.intersect([
        MaxFifteenMinutesInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
          ),
        ),
      ]),
      MemoryInMB: v.intersect([
        MaxSize3008Schema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
          ),
        ),
      ]),
      ActiveTracing: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
          ),
        ),
      ]),
      EnvironmentVariables: v.intersect([
        EnvironmentVariablesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A structure that contains input information for a canary run.'),
)

export type CanaryRunConfigInput = v.InferOutput<typeof CanaryRunConfigInputSchema>

export const CanaryScheduleInputSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
        ),
      ),
    ]),
    DurationInSeconds: v.optional(
      v.intersect([
        MaxOneYearInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
  ),
)

export type CanaryScheduleInput = v.InferOutput<typeof CanaryScheduleInputSchema>

export const VpcConfigInputSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(v.any(), v.description('The IDs of the subnets where this canary is to run.')),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(v.any(), v.description('The IDs of the security groups for this canary.')),
      ]),
    }),
  ),
  v.description(
    'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  ),
)

export type VpcConfigInput = v.InferOutput<typeof VpcConfigInputSchema>

export const CreateCanaryRequestSchema = v.object({
  Name: v.intersect([
    CanaryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
      ),
    ),
  ]),
  Code: v.intersect([
    CanaryCodeInputSchema,
    v.pipe(
      v.any(),
      v.description(
        'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
      ),
    ),
  ]),
  ArtifactS3Location: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      ),
    ),
  ]),
  ExecutionRoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
      ),
    ),
  ]),
  Schedule: v.intersect([
    CanaryScheduleInputSchema,
    v.pipe(
      v.any(),
      v.description(
        'A structure that contains information about how often the canary is to run and when these test runs are to stop.',
      ),
    ),
  ]),
  RunConfig: v.optional(
    v.intersect([
      CanaryRunConfigInputSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure that contains the configuration for individual canary runs, such as timeout value and environment variables.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        ),
      ),
    ]),
  ),
  SuccessRetentionPeriodInDays: v.optional(
    v.intersect([
      MaxSize1024Schema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        ),
      ),
    ]),
  ),
  FailureRetentionPeriodInDays: v.optional(
    v.intersect([
      MaxSize1024Schema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        ),
      ),
    ]),
  ),
  RuntimeVersion: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      ),
    ),
  ]),
  VpcConfig: v.optional(
    v.intersect([
      VpcConfigInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        ),
      ),
    ]),
  ),
  ArtifactConfig: v.optional(
    v.intersect([
      ArtifactConfigInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        ),
      ),
    ]),
  ),
})

export type CreateCanaryRequest = v.InferOutput<typeof CreateCanaryRequestSchema>

export const CreateGroupRequestSchema = v.object({
  Name: v.intersect([
    GroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DeleteCanaryRequestSchema = v.partial(v.object({}))

export type DeleteCanaryRequest = v.InferOutput<typeof DeleteCanaryRequestSchema>

export const DeleteGroupRequestSchema = v.partial(v.object({}))

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DescribeCanariesLastRunNameFilterSchema = v.pipe(
  v.array(CanaryNameSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type DescribeCanariesLastRunNameFilter = v.InferOutput<
  typeof DescribeCanariesLastRunNameFilterSchema
>

export const MaxSize100Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxSize100 = v.InferOutput<typeof MaxSize100Schema>

export const DescribeCanariesLastRunRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
    ]),
    Names: v.intersect([
      DescribeCanariesLastRunNameFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeCanariesLastRunRequest = v.InferOutput<
  typeof DescribeCanariesLastRunRequestSchema
>

export const DescribeCanariesNameFilterSchema = v.pipe(
  v.array(CanaryNameSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type DescribeCanariesNameFilter = v.InferOutput<typeof DescribeCanariesNameFilterSchema>

export const MaxCanaryResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))

export type MaxCanaryResults = v.InferOutput<typeof MaxCanaryResultsSchema>

export const DescribeCanariesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxCanaryResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
    ]),
    Names: v.intersect([
      DescribeCanariesNameFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeCanariesRequest = v.InferOutput<typeof DescribeCanariesRequestSchema>

export const DescribeRuntimeVersionsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
    ]),
  }),
)

export type DescribeRuntimeVersionsRequest = v.InferOutput<
  typeof DescribeRuntimeVersionsRequestSchema
>

export const DisassociateResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    CanaryArnSchema,
    v.pipe(
      v.any(),
      v.description('The ARN of the canary that you want to remove from the specified group.'),
    ),
  ]),
})

export type DisassociateResourceRequest = v.InferOutput<typeof DisassociateResourceRequestSchema>

export const EnvironmentVariableNameSchema = v.pipe(v.string(), v.regex(/[a-zA-Z]([a-zA-Z0-9_])+/))

export type EnvironmentVariableName = v.InferOutput<typeof EnvironmentVariableNameSchema>

export const GetCanaryRequestSchema = v.partial(v.object({}))

export type GetCanaryRequest = v.InferOutput<typeof GetCanaryRequestSchema>

export const GetCanaryRunsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
    ]),
  }),
)

export type GetCanaryRunsRequest = v.InferOutput<typeof GetCanaryRunsRequestSchema>

export const GetGroupRequestSchema = v.partial(v.object({}))

export type GetGroupRequest = v.InferOutput<typeof GetGroupRequestSchema>

export const MaxGroupResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))

export type MaxGroupResults = v.InferOutput<typeof MaxGroupResultsSchema>

export const ListAssociatedGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxGroupResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedGroupsRequest = v.InferOutput<typeof ListAssociatedGroupsRequestSchema>

export const ListGroupResourcesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxGroupResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
        ),
      ),
    ]),
  }),
)

export type ListGroupResourcesRequest = v.InferOutput<typeof ListGroupResourcesRequestSchema>

export const ListGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxGroupResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        ),
      ),
    ]),
  }),
)

export type ListGroupsRequest = v.InferOutput<typeof ListGroupsRequestSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartCanaryRequestSchema = v.partial(v.object({}))

export type StartCanaryRequest = v.InferOutput<typeof StartCanaryRequestSchema>

export const StopCanaryRequestSchema = v.partial(v.object({}))

export type StopCanaryRequest = v.InferOutput<typeof StopCanaryRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The list of key-value pairs to associate with the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const VisualReferenceInputSchema = v.pipe(
  v.object({
    BaseScreenshots: v.optional(
      v.intersect([
        BaseScreenshotsSchema,
        v.pipe(
          v.any(),
          v.description(
            "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
          ),
        ),
      ]),
    ),
    BaseCanaryRunId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
  ),
)

export type VisualReferenceInput = v.InferOutput<typeof VisualReferenceInputSchema>

export const UpdateCanaryRequestSchema = v.partial(
  v.object({
    Code: v.intersect([
      CanaryCodeInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
        ),
      ),
    ]),
    ExecutionRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
        ),
      ),
    ]),
    RuntimeVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        ),
      ),
    ]),
    Schedule: v.intersect([
      CanaryScheduleInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
        ),
      ),
    ]),
    RunConfig: v.intersect([
      CanaryRunConfigInputSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure that contains the timeout value that is used for each individual run of the canary.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        ),
      ),
    ]),
    SuccessRetentionPeriodInDays: v.intersect([
      MaxSize1024Schema,
      v.pipe(
        v.any(),
        v.description('The number of days to retain data about successful runs of this canary.'),
      ),
    ]),
    FailureRetentionPeriodInDays: v.intersect([
      MaxSize1024Schema,
      v.pipe(
        v.any(),
        v.description('The number of days to retain data about failed runs of this canary.'),
      ),
    ]),
    VpcConfig: v.intersect([
      VpcConfigInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        ),
      ),
    ]),
    VisualReference: v.intersect([
      VisualReferenceInputSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Defines the screenshots to use as the baseline for comparisons during visual monitoring comparisons during future runs of this canary. If you omit this parameter, no changes are made to any baseline screenshots that the canary might be using already.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
        ),
      ),
    ]),
    ArtifactS3Location: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        ),
      ),
    ]),
    ArtifactConfig: v.intersect([
      ArtifactConfigInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        ),
      ),
    ]),
  }),
)

export type UpdateCanaryRequest = v.InferOutput<typeof UpdateCanaryRequestSchema>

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

export const patchGroupGroupIdentifierAssociateHandler = defineHandler({
  param: v.object({
    groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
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
    ResourceArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
      v.description('The ARN of the canary that you want to associate with the specified group.'),
    ),
  }),
  response: AssociateResourceResponseSchema,
})

export const postGroupHandler = defineHandler({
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
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        ),
      ),
    ),
  }),
  response: CreateGroupResponseSchema,
})

export const getGroupGroupIdentifierHandler = defineHandler({
  param: v.object({
    groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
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
  response: GetGroupResponseSchema,
})

export const deleteGroupGroupIdentifierHandler = defineHandler({
  param: v.object({
    groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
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
  response: DeleteGroupResponseSchema,
})

export const patchGroupGroupIdentifierDisassociateHandler = defineHandler({
  param: v.object({
    groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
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
    ResourceArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
      v.description('The ARN of the canary that you want to remove from the specified group.'),
    ),
  }),
  response: DisassociateResourceResponseSchema,
})

export const postGroupGroupIdentifierResourcesHandler = defineHandler({
  param: v.object({
    groupIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
        v.description(
          'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
        ),
      ),
    }),
  ),
  response: ListGroupResourcesResponseSchema,
})

export const postCanaryHandler = defineHandler({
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
    Name: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
      v.description(
        '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
      ),
    ),
    Code: v.pipe(
      v.partial(
        v.object({
          S3Bucket: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
              ),
            ),
          ]),
          S3Key: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
              ),
            ),
          ]),
          S3Version: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The S3 version ID of your script.')),
          ]),
          ZipFile: v.intersect([
            BlobSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
              ),
            ),
          ]),
          Handler: v.intersect([
            CodeHandlerSchema,
            v.pipe(
              v.any(),
              v.description(
                'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
      ),
    ),
    ArtifactS3Location: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      ),
    ),
    ExecutionRoleArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
        v.minCodePoints(1),
        v.maxCodePoints(2048),
      ),
      v.description(
        '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
      ),
    ),
    Schedule: v.pipe(
      v.partial(
        v.object({
          Expression: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
              ),
            ),
          ]),
          DurationInSeconds: v.intersect([
            MaxOneYearInSecondsSchema,
            v.pipe(
              v.any(),
              v.description(
                'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
      ),
    ),
    RunConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            TimeoutInSeconds: v.intersect([
              MaxFifteenMinutesInSecondsSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
                ),
              ),
            ]),
            MemoryInMB: v.intersect([
              MaxSize3008Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
                ),
              ),
            ]),
            ActiveTracing: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
                ),
              ),
            ]),
            EnvironmentVariables: v.intersect([
              EnvironmentVariablesMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
                ),
              ),
            ]),
          }),
        ),
        v.description('A structure that contains input information for a canary run.'),
      ),
    ),
    SuccessRetentionPeriodInDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        v.description(
          'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        ),
      ),
    ),
    FailureRetentionPeriodInDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        v.description(
          'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        ),
      ),
    ),
    RuntimeVersion: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description(
        'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      ),
    ),
    VpcConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SubnetIds: v.intersect([
              SubnetIdsSchema,
              v.pipe(v.any(), v.description('The IDs of the subnets where this canary is to run.')),
            ]),
            SecurityGroupIds: v.intersect([
              SecurityGroupIdsSchema,
              v.pipe(v.any(), v.description('The IDs of the security groups for this canary.')),
            ]),
          }),
        ),
        v.description(
          'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        ),
      ),
    ),
    ArtifactConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            S3Encryption: v.intersect([
              S3EncryptionConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        ),
      ),
    ),
  }),
  response: CreateCanaryResponseSchema,
})

export const getCanaryNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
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
  response: GetCanaryResponseSchema,
})

export const deleteCanaryNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
  }),
  query: v.partial(
    v.object({
      deleteLambda: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
  response: DeleteCanaryResponseSchema,
})

export const patchCanaryNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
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
      Code: v.pipe(
        v.partial(
          v.object({
            S3Bucket: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
                ),
              ),
            ]),
            S3Key: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
                ),
              ),
            ]),
            S3Version: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The S3 version ID of your script.')),
            ]),
            ZipFile: v.intersect([
              BlobSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
                ),
              ),
            ]),
            Handler: v.intersect([
              CodeHandlerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
        ),
      ),
      ExecutionRoleArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
        ),
      ),
      RuntimeVersion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        ),
      ),
      Schedule: v.pipe(
        v.partial(
          v.object({
            Expression: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
                ),
              ),
            ]),
            DurationInSeconds: v.intersect([
              MaxOneYearInSecondsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
        ),
      ),
      RunConfig: v.pipe(
        v.partial(
          v.object({
            TimeoutInSeconds: v.intersect([
              MaxFifteenMinutesInSecondsSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
                ),
              ),
            ]),
            MemoryInMB: v.intersect([
              MaxSize3008Schema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
                ),
              ),
            ]),
            ActiveTracing: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
                ),
              ),
            ]),
            EnvironmentVariables: v.intersect([
              EnvironmentVariablesMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
                ),
              ),
            ]),
          }),
        ),
        v.description('A structure that contains input information for a canary run.'),
      ),
      SuccessRetentionPeriodInDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        v.description('The number of days to retain data about successful runs of this canary.'),
      ),
      FailureRetentionPeriodInDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)),
        v.description('The number of days to retain data about failed runs of this canary.'),
      ),
      VpcConfig: v.pipe(
        v.partial(
          v.object({
            SubnetIds: v.intersect([
              SubnetIdsSchema,
              v.pipe(v.any(), v.description('The IDs of the subnets where this canary is to run.')),
            ]),
            SecurityGroupIds: v.intersect([
              SecurityGroupIdsSchema,
              v.pipe(v.any(), v.description('The IDs of the security groups for this canary.')),
            ]),
          }),
        ),
        v.description(
          'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        ),
      ),
      VisualReference: v.pipe(
        v.partial(
          v.object({
            BaseScreenshots: v.intersect([
              BaseScreenshotsSchema,
              v.pipe(
                v.any(),
                v.description(
                  "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
                ),
              ),
            ]),
            BaseCanaryRunId: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
        ),
      ),
      ArtifactS3Location: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        ),
      ),
      ArtifactConfig: v.pipe(
        v.partial(
          v.object({
            S3Encryption: v.intersect([
              S3EncryptionConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        ),
      ),
    }),
  ),
  response: UpdateCanaryResponseSchema,
})

export const postCanaryNameRunsHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(252)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
    }),
  ),
  response: GetCanaryRunsResponseSchema,
})

export const postCanaryNameStartHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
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
  response: StartCanaryResponseSchema,
})

export const postCanaryNameStopHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.regex(/^[0-9a-z_\-]+$/), v.minCodePoints(1), v.maxCodePoints(21)),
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
  response: StopCanaryResponseSchema,
})

export const postCanariesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(252)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
        v.description(
          'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
      Names: v.pipe(
        v.pipe(v.array(CanaryNameSchema), v.minLength(1), v.maxLength(5)),
        v.description(
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        ),
      ),
    }),
  ),
  response: DescribeCanariesResponseSchema,
})

export const postCanariesLastRunHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(252)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
      Names: v.pipe(
        v.pipe(v.array(CanaryNameSchema), v.minLength(1), v.maxLength(5)),
        v.description(
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        ),
      ),
    }),
  ),
  response: DescribeCanariesLastRunResponseSchema,
})

export const postRuntimeVersionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(252)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description(
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
        ),
      ),
    }),
  ),
  response: DescribeRuntimeVersionsResponseSchema,
})

export const postResourceResourceArnGroupsHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
    ),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
        v.description(
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        ),
      ),
    }),
  ),
  response: ListAssociatedGroupsResponseSchema,
})

export const postGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
        v.description(
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        ),
      ),
    }),
  ),
  response: ListGroupsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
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
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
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
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The list of key-value pairs to associate with the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(2048),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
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
