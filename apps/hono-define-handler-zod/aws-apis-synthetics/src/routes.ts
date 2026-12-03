import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateResourceResponseSchema = z.object({})

export type AssociateResourceResponse = z.infer<typeof AssociateResourceResponseSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const UUIDSchema = z
  .string()
  .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)

export type UUID = z.infer<typeof UUIDSchema>

export const CanaryNameSchema = z
  .string()
  .regex(/^[0-9a-z_\-]+$/)
  .min(1)
  .max(21)

export type CanaryName = z.infer<typeof CanaryNameSchema>

export const StringSchema = z.string().min(1).max(1024)

export type String = z.infer<typeof StringSchema>

export const CanaryCodeOutputSchema = z
  .object({
    SourceLocationArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Lambda layer where Synthetics stores the canary script code.',
          }),
      )
      .exactOptional(),
    Handler: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The entry point to use for the source code when running the canary.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "This structure contains information about the canary's Lambda handler and where its code is stored by CloudWatch Synthetics.",
  })

export type CanaryCodeOutput = z.infer<typeof CanaryCodeOutputSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .min(1)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const MaxOneYearInSecondsSchema = z.int().min(0).max(31622400)

export type MaxOneYearInSeconds = z.infer<typeof MaxOneYearInSecondsSchema>

export const CanaryScheduleOutputSchema = z
  .object({
    Expression: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
          }),
      )
      .exactOptional(),
    DurationInSeconds: z
      .intersection(
        MaxOneYearInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'How long, in seconds, for the canary to continue making regular runs after it was created. The runs are performed according to the schedule in the <code>Expression</code> value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value.',
  })

export type CanaryScheduleOutput = z.infer<typeof CanaryScheduleOutputSchema>

export const MaxFifteenMinutesInSecondsSchema = z.int().min(3).max(840)

export type MaxFifteenMinutesInSeconds = z.infer<typeof MaxFifteenMinutesInSecondsSchema>

export const MaxSize3008Schema = z.int().min(960).max(3008)

export type MaxSize3008 = z.infer<typeof MaxSize3008Schema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const CanaryRunConfigOutputSchema = z
  .object({
    TimeoutInSeconds: z
      .intersection(
        MaxFifteenMinutesInSecondsSchema,
        z.any().meta({ description: 'How long the canary is allowed to run before it must stop.' }),
      )
      .exactOptional(),
    MemoryInMB: z
      .intersection(
        MaxSize3008Schema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
          }),
      )
      .exactOptional(),
    ActiveTracing: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({ description: 'Displays whether this canary run used active X-Ray tracing. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains information about a canary run.' })

export type CanaryRunConfigOutput = z.infer<typeof CanaryRunConfigOutputSchema>

export const MaxSize1024Schema = z.int().min(1).max(1024)

export type MaxSize1024 = z.infer<typeof MaxSize1024Schema>

export const CanaryStateSchema = z.enum([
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

export type CanaryState = z.infer<typeof CanaryStateSchema>

export const CanaryStateReasonCodeSchema = z.enum([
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

export type CanaryStateReasonCode = z.infer<typeof CanaryStateReasonCodeSchema>

export const CanaryStatusSchema = z
  .object({
    State: z
      .intersection(
        CanaryStateSchema,
        z.any().meta({ description: 'The current state of the canary.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If the canary has insufficient permissions to run, this field provides more details.',
          }),
      )
      .exactOptional(),
    StateReasonCode: z
      .intersection(
        CanaryStateReasonCodeSchema,
        z
          .any()
          .meta({
            description: 'If the canary cannot run or has failed, this field displays the reason.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains the current state of the canary.' })

export type CanaryStatus = z.infer<typeof CanaryStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CanaryTimelineSchema = z
  .object({
    Created: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the canary was created.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the canary was most recently modified.' }),
      )
      .exactOptional(),
    LastStarted: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: "The date and time that the canary's most recent run started." }),
      )
      .exactOptional(),
    LastStopped: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: "The date and time that the canary's most recent run ended." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure contains information about when the canary was created and modified.',
  })

export type CanaryTimeline = z.infer<typeof CanaryTimelineSchema>

export const FunctionArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
  )
  .min(1)
  .max(2048)

export type FunctionArn = z.infer<typeof FunctionArnSchema>

export const VpcIdSchema = z.string()

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z.string()

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).min(0).max(16)

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = z.string()

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z.array(SecurityGroupIdSchema).min(0).max(5)

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const VpcConfigOutputSchema = z
  .object({
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The IDs of the VPC where this canary is to run.' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z.any().meta({ description: 'The IDs of the subnets where this canary is to run.' }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z.any().meta({ description: 'The IDs of the security groups for this canary.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  })

export type VpcConfigOutput = z.infer<typeof VpcConfigOutputSchema>

export const BaseScreenshotConfigIgnoreCoordinateSchema = z
  .string()
  .regex(/^(-?\d{1,5}\.?\d{0,2},){3}(-?\d{1,5}\.?\d{0,2}){1}$/)

export type BaseScreenshotConfigIgnoreCoordinate = z.infer<
  typeof BaseScreenshotConfigIgnoreCoordinateSchema
>

export const BaseScreenshotIgnoreCoordinatesSchema = z
  .array(BaseScreenshotConfigIgnoreCoordinateSchema)
  .min(0)
  .max(20)

export type BaseScreenshotIgnoreCoordinates = z.infer<typeof BaseScreenshotIgnoreCoordinatesSchema>

export const BaseScreenshotSchema = z
  .object({
    ScreenshotName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the screenshot. This is generated the first time the canary is run after the <code>UpdateCanary</code> operation that specified for this canary to perform visual monitoring.',
        }),
    ),
    IgnoreCoordinates: z
      .intersection(
        BaseScreenshotIgnoreCoordinatesSchema,
        z
          .any()
          .meta({
            description:
              'Coordinates that define the part of a screen to ignore during screenshot comparisons. To obtain the coordinates to use here, use the CloudWatch console to draw the boundaries on the screen. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/synthetics_canaries_deletion.html"> Editing or deleting a canary</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure representing a screenshot that is used as a baseline during visual monitoring comparisons made by the canary.',
  })

export type BaseScreenshot = z.infer<typeof BaseScreenshotSchema>

export const BaseScreenshotsSchema = z.array(BaseScreenshotSchema)

export type BaseScreenshots = z.infer<typeof BaseScreenshotsSchema>

export const VisualReferenceOutputSchema = z
  .object({
    BaseScreenshots: z
      .intersection(
        BaseScreenshotsSchema,
        z
          .any()
          .meta({
            description:
              'An array of screenshots that are used as the baseline for comparisons during visual monitoring.',
          }),
      )
      .exactOptional(),
    BaseCanaryRunId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the canary run that produced the baseline screenshots that are used for visual monitoring comparisons by this canary.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run that is used as the baseline for screenshots, and the coordinates of any parts of those screenshots that are ignored during visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later.</p>',
  })

export type VisualReferenceOutput = z.infer<typeof VisualReferenceOutputSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const EncryptionModeSchema = z.enum(['SSE_S3', 'SSE_KMS'])

export type EncryptionMode = z.infer<typeof EncryptionModeSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/arn:(aws[a-zA-Z-]*)?:kms:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:key\/[\w\-\/]+/)
  .min(1)
  .max(2048)

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const S3EncryptionConfigSchema = z
  .object({
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p> The encryption method to use for artifacts created by this canary. Specify <code>SSE_S3</code> to use server-side encryption (SSE) with an Amazon S3-managed key. Specify <code>SSE-KMS</code> to use server-side encryption with a customer-managed KMS key.</p> <p>If you omit this parameter, an Amazon Web Services-managed KMS key is used. </p>',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the customer-managed KMS key to use, if you specify <code>SSE-KMS</code> for <code>EncryptionMode</code> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A structure that contains the configuration of encryption-at-rest settings for canary artifacts that the canary uploads to Amazon S3. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> </p>',
  })

export type S3EncryptionConfig = z.infer<typeof S3EncryptionConfigSchema>

export const ArtifactConfigOutputSchema = z
  .object({
    S3Encryption: z
      .intersection(
        S3EncryptionConfigSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains the configuration of encryption settings for canary artifacts that are stored in Amazon S3. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  })

export type ArtifactConfigOutput = z.infer<typeof ArtifactConfigOutputSchema>

export const CanarySchema = z
  .object({
    Id: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The unique ID of this canary.' }))
      .exactOptional(),
    Name: z
      .intersection(CanaryNameSchema, z.any().meta({ description: 'The name of the canary.' }))
      .exactOptional(),
    Code: CanaryCodeOutputSchema.exactOptional(),
    ExecutionRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM role used to run the canary. This role must include <code>lambda.amazonaws.com</code> as a principal in the trust policy.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        CanaryScheduleOutputSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
          }),
      )
      .exactOptional(),
    RunConfig: CanaryRunConfigOutputSchema.exactOptional(),
    SuccessRetentionPeriodInDays: z
      .intersection(
        MaxSize1024Schema,
        z
          .any()
          .meta({
            description: 'The number of days to retain data about successful runs of this canary.',
          }),
      )
      .exactOptional(),
    FailureRetentionPeriodInDays: z
      .intersection(
        MaxSize1024Schema,
        z
          .any()
          .meta({
            description: 'The number of days to retain data about failed runs of this canary.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CanaryStatusSchema,
        z
          .any()
          .meta({
            description: "A structure that contains information about the canary's status.",
          }),
      )
      .exactOptional(),
    Timeline: z
      .intersection(
        CanaryTimelineSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains information about when the canary was created, modified, and most recently run.',
          }),
      )
      .exactOptional(),
    ArtifactS3Location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon S3 where Synthetics stores artifacts from the runs of this canary. Artifacts include the log file, screenshots, and HAR files.',
          }),
      )
      .exactOptional(),
    EngineArn: z
      .intersection(
        FunctionArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Lambda function that is used as your canary\'s engine. For more information about Lambda ARN format, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-api-permissions-ref.html">Resources and Conditions for Lambda Actions</a>.',
          }),
      )
      .exactOptional(),
    RuntimeVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the runtime version to use for the canary. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
          }),
      )
      .exactOptional(),
    VpcConfig: VpcConfigOutputSchema.exactOptional(),
    VisualReference: z
      .intersection(
        VisualReferenceOutputSchema,
        z
          .any()
          .meta({
            description:
              'If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run to use as the baseline for screenshots, and the coordinates of any parts of the screen to ignore during the visual monitoring comparison.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The list of key-value pairs that are associated with the canary.',
          }),
      )
      .exactOptional(),
    ArtifactConfig: z
      .intersection(
        ArtifactConfigOutputSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'This structure contains all information about one canary in your account.',
  })

export type Canary = z.infer<typeof CanarySchema>

export const CreateCanaryResponseSchema = z.object({
  Canary: z
    .intersection(
      CanarySchema,
      z.any().meta({ description: 'The full details about the canary you have created.' }),
    )
    .exactOptional(),
})

export type CreateCanaryResponse = z.infer<typeof CreateCanaryResponseSchema>

export const BlobSchema = z.string().min(1).max(10000000)

export type Blob = z.infer<typeof BlobSchema>

export const CodeHandlerSchema = z
  .string()
  .regex(/^([0-9a-zA-Z_-]+\/)*[0-9A-Za-z_\\-]+\.[A-Za-z_][A-Za-z0-9_]*$/)
  .min(1)
  .max(128)

export type CodeHandler = z.infer<typeof CodeHandlerSchema>

export const EnvironmentVariableValueSchema = z.string()

export type EnvironmentVariableValue = z.infer<typeof EnvironmentVariableValueSchema>

export const EnvironmentVariablesMapSchema = z.record(z.string(), EnvironmentVariableValueSchema)

export type EnvironmentVariablesMap = z.infer<typeof EnvironmentVariablesMapSchema>

export const RequestEntityTooLargeExceptionSchema = z.any()

export type RequestEntityTooLargeException = z.infer<typeof RequestEntityTooLargeExceptionSchema>

export const GroupNameSchema = z.string().min(1).max(64)

export type GroupName = z.infer<typeof GroupNameSchema>

export const GroupArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:group:[0-9a-z]+/,
  )
  .min(1)
  .max(128)

export type GroupArn = z.infer<typeof GroupArnSchema>

export const GroupSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique ID of the group.' }))
      .exactOptional(),
    Name: z
      .intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    Arn: z
      .intersection(GroupArnSchema, z.any().meta({ description: 'The ARN of the group.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The list of key-value pairs that are associated with the canary.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the group was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time that the group was most recently updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This structure contains information about one group.' })

export type Group = z.infer<typeof GroupSchema>

export const CreateGroupResponseSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains information about the group that was just created.',
        }),
    )
    .exactOptional(),
})

export type CreateGroupResponse = z.infer<typeof CreateGroupResponseSchema>

export const DeleteCanaryResponseSchema = z.object({})

export type DeleteCanaryResponse = z.infer<typeof DeleteCanaryResponseSchema>

export const DeleteGroupResponseSchema = z.object({})

export type DeleteGroupResponse = z.infer<typeof DeleteGroupResponseSchema>

export const CanariesSchema = z.array(CanarySchema)

export type Canaries = z.infer<typeof CanariesSchema>

export const TokenSchema = z.string().min(4).max(252)

export type Token = z.infer<typeof TokenSchema>

export const DescribeCanariesResponseSchema = z.object({
  Canaries: z
    .intersection(
      CanariesSchema,
      z
        .any()
        .meta({
          description:
            'Returns an array. Each item in the array contains the full information about one canary.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanaries</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeCanariesResponse = z.infer<typeof DescribeCanariesResponseSchema>

export const CanaryRunStateSchema = z.enum(['RUNNING', 'PASSED', 'FAILED'])

export type CanaryRunState = z.infer<typeof CanaryRunStateSchema>

export const CanaryRunStateReasonCodeSchema = z.enum(['CANARY_FAILURE', 'EXECUTION_FAILURE'])

export type CanaryRunStateReasonCode = z.infer<typeof CanaryRunStateReasonCodeSchema>

export const CanaryRunStatusSchema = z
  .object({
    State: z
      .intersection(
        CanaryRunStateSchema,
        z.any().meta({ description: 'The current state of the run.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If run of the canary failed, this field contains the reason for the error.',
          }),
      )
      .exactOptional(),
    StateReasonCode: z
      .intersection(
        CanaryRunStateReasonCodeSchema,
        z
          .any()
          .meta({
            description:
              'If this value is <code>CANARY_FAILURE</code>, an exception occurred in the canary code. If this value is <code>EXECUTION_FAILURE</code>, an exception occurred in CloudWatch Synthetics.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This structure contains the status information about a canary run.' })

export type CanaryRunStatus = z.infer<typeof CanaryRunStatusSchema>

export const CanaryRunTimelineSchema = z
  .object({
    Started: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The start time of the run.' }))
      .exactOptional(),
    Completed: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The end time of the run.' }))
      .exactOptional(),
  })
  .meta({ description: 'This structure contains the start and end times of a single canary run.' })

export type CanaryRunTimeline = z.infer<typeof CanaryRunTimelineSchema>

export const CanaryRunSchema = z
  .object({
    Id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'A unique ID that identifies this canary run.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(CanaryNameSchema, z.any().meta({ description: 'The name of the canary.' }))
      .exactOptional(),
    Status: z
      .intersection(CanaryRunStatusSchema, z.any().meta({ description: 'The status of this run.' }))
      .exactOptional(),
    Timeline: z
      .intersection(
        CanaryRunTimelineSchema,
        z
          .any()
          .meta({ description: 'A structure that contains the start and end times of this run.' }),
      )
      .exactOptional(),
    ArtifactS3Location: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location where the canary stored artifacts from the run. Artifacts include the log file, screenshots, and HAR files.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This structure contains the details about one run of one canary.' })

export type CanaryRun = z.infer<typeof CanaryRunSchema>

export const CanaryLastRunSchema = z
  .object({
    CanaryName: z
      .intersection(CanaryNameSchema, z.any().meta({ description: 'The name of the canary.' }))
      .exactOptional(),
    LastRun: z
      .intersection(
        CanaryRunSchema,
        z.any().meta({ description: "The results from this canary's most recent run." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure contains information about the most recent run of a single canary.',
  })

export type CanaryLastRun = z.infer<typeof CanaryLastRunSchema>

export const CanariesLastRunSchema = z.array(CanaryLastRunSchema)

export type CanariesLastRun = z.infer<typeof CanariesLastRunSchema>

export const DescribeCanariesLastRunResponseSchema = z.object({
  CanariesLastRun: z
    .intersection(
      CanariesLastRunSchema,
      z
        .any()
        .meta({
          description:
            'An array that contains the information from the most recent run of each canary.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeCanariesLastRunResponse = z.infer<typeof DescribeCanariesLastRunResponseSchema>

export const RuntimeVersionSchema = z
  .object({
    VersionName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the runtime version. For a list of valid runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the runtime version, created by Amazon.' }),
      )
      .exactOptional(),
    ReleaseDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the runtime version was released.' }),
      )
      .exactOptional(),
    DeprecationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'If this runtime version is deprecated, this value is the date of deprecation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure contains information about one canary runtime version. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
  })

export type RuntimeVersion = z.infer<typeof RuntimeVersionSchema>

export const RuntimeVersionListSchema = z.array(RuntimeVersionSchema)

export type RuntimeVersionList = z.infer<typeof RuntimeVersionListSchema>

export const DescribeRuntimeVersionsResponseSchema = z.object({
  RuntimeVersions: z
    .intersection(
      RuntimeVersionListSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects that display the details about each Synthetics canary runtime version.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeRuntimeVersionsResponse = z.infer<typeof DescribeRuntimeVersionsResponseSchema>

export const DisassociateResourceResponseSchema = z.object({})

export type DisassociateResourceResponse = z.infer<typeof DisassociateResourceResponseSchema>

export const GetCanaryResponseSchema = z.object({
  Canary: z
    .intersection(
      CanarySchema,
      z
        .any()
        .meta({ description: 'A structure that contains the full information about the canary.' }),
    )
    .exactOptional(),
})

export type GetCanaryResponse = z.infer<typeof GetCanaryResponseSchema>

export const CanaryRunsSchema = z.array(CanaryRunSchema)

export type CanaryRuns = z.infer<typeof CanaryRunsSchema>

export const GetCanaryRunsResponseSchema = z.object({
  CanaryRuns: z
    .intersection(
      CanaryRunsSchema,
      z
        .any()
        .meta({
          description:
            'An array of structures. Each structure contains the details of one of the retrieved canary runs.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetCanaryRunsResponse = z.infer<typeof GetCanaryRunsResponseSchema>

export const GetGroupResponseSchema = z.object({
  Group: z
    .intersection(
      GroupSchema,
      z.any().meta({ description: 'A structure that contains information about the group.' }),
    )
    .exactOptional(),
})

export type GetGroupResponse = z.infer<typeof GetGroupResponseSchema>

export const GroupSummarySchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The unique ID of the group.' }))
      .exactOptional(),
    Name: z
      .intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    Arn: z
      .intersection(GroupArnSchema, z.any().meta({ description: 'The ARN of the group.' }))
      .exactOptional(),
  })
  .meta({ description: 'A structure containing some information about a group.' })

export type GroupSummary = z.infer<typeof GroupSummarySchema>

export const GroupSummaryListSchema = z.array(GroupSummarySchema)

export type GroupSummaryList = z.infer<typeof GroupSummaryListSchema>

export const PaginationTokenSchema = z.string().regex(/^.+$/).min(1).max(512)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListAssociatedGroupsResponseSchema = z.object({
  Groups: z
    .intersection(
      GroupSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'An array of structures that contain information about the groups that this canary is associated with.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListAssociatedGroups</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListAssociatedGroupsResponse = z.infer<typeof ListAssociatedGroupsResponseSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ListGroupResourcesResponseSchema = z.object({
  Resources: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'An array of ARNs. These ARNs are for the canaries that are associated with the group.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroupResources</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListGroupResourcesResponse = z.infer<typeof ListGroupResourcesResponseSchema>

export const ListGroupsResponseSchema = z.object({
  Groups: z
    .intersection(
      GroupSummaryListSchema,
      z
        .any()
        .meta({
          description: 'An array of structures that each contain information about one group.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>ListGroups</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The list of tag keys and values associated with the resource that you specified.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const StartCanaryResponseSchema = z.object({})

export type StartCanaryResponse = z.infer<typeof StartCanaryResponseSchema>

export const StopCanaryResponseSchema = z.object({})

export type StopCanaryResponse = z.infer<typeof StopCanaryResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateCanaryResponseSchema = z.object({})

export type UpdateCanaryResponse = z.infer<typeof UpdateCanaryResponseSchema>

export const ArtifactConfigInputSchema = z
  .object({
    S3Encryption: z
      .intersection(
        S3EncryptionConfigSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  })

export type ArtifactConfigInput = z.infer<typeof ArtifactConfigInputSchema>

export const GroupIdentifierSchema = z.string().min(1).max(128)

export type GroupIdentifier = z.infer<typeof GroupIdentifierSchema>

export const CanaryArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
  )
  .min(1)
  .max(2048)

export type CanaryArn = z.infer<typeof CanaryArnSchema>

export const AssociateResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    CanaryArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the canary that you want to associate with the specified group.',
      }),
  ),
})

export type AssociateResourceRequest = z.infer<typeof AssociateResourceRequestSchema>

export const CanaryCodeInputSchema = z
  .object({
    S3Bucket: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
          }),
      )
      .exactOptional(),
    S3Key: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    S3Version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The S3 version ID of your script.' }),
      )
      .exactOptional(),
    ZipFile: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
          }),
      )
      .exactOptional(),
    Handler: z.intersection(
      CodeHandlerSchema,
      z
        .any()
        .meta({
          description:
            'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
        }),
    ),
  })
  .meta({
    description:
      'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
  })

export type CanaryCodeInput = z.infer<typeof CanaryCodeInputSchema>

export const CanaryRunConfigInputSchema = z
  .object({
    TimeoutInSeconds: z
      .intersection(
        MaxFifteenMinutesInSecondsSchema,
        z
          .any()
          .meta({
            description:
              "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
          }),
      )
      .exactOptional(),
    MemoryInMB: z
      .intersection(
        MaxSize3008Schema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
          }),
      )
      .exactOptional(),
    ActiveTracing: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
          }),
      )
      .exactOptional(),
    EnvironmentVariables: z
      .intersection(
        EnvironmentVariablesMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains input information for a canary run.' })

export type CanaryRunConfigInput = z.infer<typeof CanaryRunConfigInputSchema>

export const CanaryScheduleInputSchema = z
  .object({
    Expression: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
        }),
    ),
    DurationInSeconds: z
      .intersection(
        MaxOneYearInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
  })

export type CanaryScheduleInput = z.infer<typeof CanaryScheduleInputSchema>

export const VpcConfigInputSchema = z
  .object({
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z.any().meta({ description: 'The IDs of the subnets where this canary is to run.' }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z.any().meta({ description: 'The IDs of the security groups for this canary.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  })

export type VpcConfigInput = z.infer<typeof VpcConfigInputSchema>

export const CreateCanaryRequestSchema = z.object({
  Name: z.intersection(
    CanaryNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
      }),
  ),
  Code: z.intersection(
    CanaryCodeInputSchema,
    z
      .any()
      .meta({
        description:
          'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
      }),
  ),
  ArtifactS3Location: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      }),
  ),
  ExecutionRoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
      }),
  ),
  Schedule: z.intersection(
    CanaryScheduleInputSchema,
    z
      .any()
      .meta({
        description:
          'A structure that contains information about how often the canary is to run and when these test runs are to stop.',
      }),
  ),
  RunConfig: z
    .intersection(
      CanaryRunConfigInputSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure that contains the configuration for individual canary runs, such as timeout value and environment variables.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        }),
    )
    .exactOptional(),
  SuccessRetentionPeriodInDays: z
    .intersection(
      MaxSize1024Schema,
      z
        .any()
        .meta({
          description:
            'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        }),
    )
    .exactOptional(),
  FailureRetentionPeriodInDays: z
    .intersection(
      MaxSize1024Schema,
      z
        .any()
        .meta({
          description:
            'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
        }),
    )
    .exactOptional(),
  RuntimeVersion: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      }),
  ),
  VpcConfig: z
    .intersection(
      VpcConfigInputSchema,
      z
        .any()
        .meta({
          description:
            'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        }),
    )
    .exactOptional(),
  ArtifactConfig: z
    .intersection(
      ArtifactConfigInputSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        }),
    )
    .exactOptional(),
})

export type CreateCanaryRequest = z.infer<typeof CreateCanaryRequestSchema>

export const CreateGroupRequestSchema = z.object({
  Name: z.intersection(
    GroupNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
      }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DeleteCanaryRequestSchema = z.object({})

export type DeleteCanaryRequest = z.infer<typeof DeleteCanaryRequestSchema>

export const DeleteGroupRequestSchema = z.object({})

export type DeleteGroupRequest = z.infer<typeof DeleteGroupRequestSchema>

export const DescribeCanariesLastRunNameFilterSchema = z.array(CanaryNameSchema).min(1).max(5)

export type DescribeCanariesLastRunNameFilter = z.infer<
  typeof DescribeCanariesLastRunNameFilterSchema
>

export const MaxSize100Schema = z.int().min(1).max(100)

export type MaxSize100 = z.infer<typeof MaxSize100Schema>

export const DescribeCanariesLastRunRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxSize100Schema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
    )
    .exactOptional(),
  Names: z
    .intersection(
      DescribeCanariesLastRunNameFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeCanariesLastRunRequest = z.infer<typeof DescribeCanariesLastRunRequestSchema>

export const DescribeCanariesNameFilterSchema = z.array(CanaryNameSchema).min(1).max(5)

export type DescribeCanariesNameFilter = z.infer<typeof DescribeCanariesNameFilterSchema>

export const MaxCanaryResultsSchema = z.int().min(1).max(20)

export type MaxCanaryResults = z.infer<typeof MaxCanaryResultsSchema>

export const DescribeCanariesRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxCanaryResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
    )
    .exactOptional(),
  Names: z
    .intersection(
      DescribeCanariesNameFilterSchema,
      z
        .any()
        .meta({
          description:
            '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
        }),
    )
    .exactOptional(),
})

export type DescribeCanariesRequest = z.infer<typeof DescribeCanariesRequestSchema>

export const DescribeRuntimeVersionsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxSize100Schema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
    )
    .exactOptional(),
})

export type DescribeRuntimeVersionsRequest = z.infer<typeof DescribeRuntimeVersionsRequestSchema>

export const DisassociateResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    CanaryArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the canary that you want to remove from the specified group.',
      }),
  ),
})

export type DisassociateResourceRequest = z.infer<typeof DisassociateResourceRequestSchema>

export const EnvironmentVariableNameSchema = z.string().regex(/[a-zA-Z]([a-zA-Z0-9_])+/)

export type EnvironmentVariableName = z.infer<typeof EnvironmentVariableNameSchema>

export const GetCanaryRequestSchema = z.object({})

export type GetCanaryRequest = z.infer<typeof GetCanaryRequestSchema>

export const GetCanaryRunsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxSize100Schema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
        }),
    )
    .exactOptional(),
})

export type GetCanaryRunsRequest = z.infer<typeof GetCanaryRunsRequestSchema>

export const GetGroupRequestSchema = z.object({})

export type GetGroupRequest = z.infer<typeof GetGroupRequestSchema>

export const MaxGroupResultsSchema = z.int().min(1).max(20)

export type MaxGroupResults = z.infer<typeof MaxGroupResultsSchema>

export const ListAssociatedGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxGroupResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        }),
    )
    .exactOptional(),
})

export type ListAssociatedGroupsRequest = z.infer<typeof ListAssociatedGroupsRequestSchema>

export const ListGroupResourcesRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxGroupResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
        }),
    )
    .exactOptional(),
})

export type ListGroupResourcesRequest = z.infer<typeof ListGroupResourcesRequestSchema>

export const ListGroupsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxGroupResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
        }),
    )
    .exactOptional(),
})

export type ListGroupsRequest = z.infer<typeof ListGroupsRequestSchema>

export const ResourceArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
  )
  .min(1)
  .max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartCanaryRequestSchema = z.object({})

export type StartCanaryRequest = z.infer<typeof StartCanaryRequestSchema>

export const StopCanaryRequestSchema = z.object({})

export type StopCanaryRequest = z.infer<typeof StopCanaryRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The list of key-value pairs to associate with the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const VisualReferenceInputSchema = z
  .object({
    BaseScreenshots: z
      .intersection(
        BaseScreenshotsSchema,
        z
          .any()
          .meta({
            description:
              "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
          }),
      )
      .exactOptional(),
    BaseCanaryRunId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
        }),
    ),
  })
  .meta({
    description:
      '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
  })

export type VisualReferenceInput = z.infer<typeof VisualReferenceInputSchema>

export const UpdateCanaryRequestSchema = z.object({
  Code: z
    .intersection(
      CanaryCodeInputSchema,
      z
        .any()
        .meta({
          description:
            'A structure that includes the entry point from which the canary should start running your script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. ',
        }),
    )
    .exactOptional(),
  ExecutionRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  RuntimeVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
        }),
    )
    .exactOptional(),
  Schedule: z
    .intersection(
      CanaryScheduleInputSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains information about how often the canary is to run, and when these runs are to stop.',
        }),
    )
    .exactOptional(),
  RunConfig: z
    .intersection(
      CanaryRunConfigInputSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure that contains the timeout value that is used for each individual run of the canary.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
        }),
    )
    .exactOptional(),
  SuccessRetentionPeriodInDays: z
    .intersection(
      MaxSize1024Schema,
      z
        .any()
        .meta({
          description: 'The number of days to retain data about successful runs of this canary.',
        }),
    )
    .exactOptional(),
  FailureRetentionPeriodInDays: z
    .intersection(
      MaxSize1024Schema,
      z
        .any()
        .meta({
          description: 'The number of days to retain data about failed runs of this canary.',
        }),
    )
    .exactOptional(),
  VpcConfig: z
    .intersection(
      VpcConfigInputSchema,
      z
        .any()
        .meta({
          description:
            'If this canary is to test an endpoint in a VPC, this structure contains information about the subnet and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
        }),
    )
    .exactOptional(),
  VisualReference: z
    .intersection(
      VisualReferenceInputSchema,
      z
        .any()
        .meta({
          description:
            '<p>Defines the screenshots to use as the baseline for comparisons during visual monitoring comparisons during future runs of this canary. If you omit this parameter, no changes are made to any baseline screenshots that the canary might be using already.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
        }),
    )
    .exactOptional(),
  ArtifactS3Location: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
        }),
    )
    .exactOptional(),
  ArtifactConfig: z
    .intersection(
      ArtifactConfigInputSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
        }),
    )
    .exactOptional(),
})

export type UpdateCanaryRequest = z.infer<typeof UpdateCanaryRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const patchGroupGroupIdentifierAssociateHandler = defineHandler({
  param: z.object({ groupIdentifier: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
      )
      .min(1)
      .max(2048)
      .meta({
        description: 'The ARN of the canary that you want to associate with the specified group.',
      }),
  }),
  response: AssociateResourceResponseSchema,
})

export const postGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>The name for the group. It can include any Unicode characters.</p> <p>The names for all groups in your account, across all Regions, must be unique.</p>',
      }),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>A list of key-value pairs to associate with the group. You can associate as many as 50 tags with a group.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
      })
      .exactOptional(),
  }),
  response: CreateGroupResponseSchema,
})

export const getGroupGroupIdentifierHandler = defineHandler({
  param: z.object({ groupIdentifier: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetGroupResponseSchema,
})

export const deleteGroupGroupIdentifierHandler = defineHandler({
  param: z.object({ groupIdentifier: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteGroupResponseSchema,
})

export const patchGroupGroupIdentifierDisassociateHandler = defineHandler({
  param: z.object({ groupIdentifier: z.string().min(1).max(128) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
      )
      .min(1)
      .max(2048)
      .meta({
        description: 'The ARN of the canary that you want to remove from the specified group.',
      }),
  }),
  response: DisassociateResourceResponseSchema,
})

export const postGroupGroupIdentifierResourcesHandler = defineHandler({
  param: z.object({ groupIdentifier: z.string().min(1).max(128) }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(512)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(20)
      .meta({
        description:
          'Specify this parameter to limit how many canary ARNs are returned each time you use the <code>ListGroupResources</code> operation. If you omit this parameter, the default of 20 is used.',
      })
      .exactOptional(),
  }),
  response: ListGroupResourcesResponseSchema,
})

export const postCanaryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21)
      .meta({
        description:
          '<p>The name for this canary. Be sure to give it a descriptive name that distinguishes it from other canaries in your account.</p> <p>Do not include secrets or proprietary information in your canary names. The canary name makes up part of the canary ARN, and the ARN is included in outbound calls over the internet. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_canaries_security.html">Security Considerations for Synthetics Canaries</a>.</p>',
      }),
    Code: z
      .object({
        S3Bucket: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
              }),
          )
          .exactOptional(),
        S3Key: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
              }),
          )
          .exactOptional(),
        S3Version: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The S3 version ID of your script.' }),
          )
          .exactOptional(),
        ZipFile: z
          .intersection(
            BlobSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
              }),
          )
          .exactOptional(),
        Handler: z
          .intersection(
            CodeHandlerSchema,
            z
              .any()
              .meta({
                description:
                  'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
      }),
    ArtifactS3Location: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      }),
    ExecutionRoleArn: z
      .string()
      .regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
      .min(1)
      .max(2048)
      .meta({
        description:
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:PutLogEvents</code> </p> </li> </ul>',
      }),
    Schedule: z
      .object({
        Expression: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
              }),
          )
          .exactOptional(),
        DurationInSeconds: z
          .intersection(
            MaxOneYearInSecondsSchema,
            z
              .any()
              .meta({
                description:
                  'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
      }),
    RunConfig: z
      .object({
        TimeoutInSeconds: z
          .intersection(
            MaxFifteenMinutesInSecondsSchema,
            z
              .any()
              .meta({
                description:
                  "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
              }),
          )
          .exactOptional(),
        MemoryInMB: z
          .intersection(
            MaxSize3008Schema,
            z
              .any()
              .meta({
                description:
                  'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
              }),
          )
          .exactOptional(),
        ActiveTracing: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
              }),
          )
          .exactOptional(),
        EnvironmentVariables: z
          .intersection(
            EnvironmentVariablesMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A structure that contains input information for a canary run.' })
      .exactOptional(),
    SuccessRetentionPeriodInDays: z
      .int()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The number of days to retain data about successful runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
      })
      .exactOptional(),
    FailureRetentionPeriodInDays: z
      .int()
      .min(1)
      .max(1024)
      .meta({
        description:
          'The number of days to retain data about failed runs of this canary. If you omit this field, the default of 31 days is used. The valid range is 1 to 455 days.',
      })
      .exactOptional(),
    RuntimeVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      }),
    VpcConfig: z
      .object({
        SubnetIds: z
          .intersection(
            SubnetIdsSchema,
            z.any().meta({ description: 'The IDs of the subnets where this canary is to run.' }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            SecurityGroupIdsSchema,
            z.any().meta({ description: 'The IDs of the security groups for this canary.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>A list of key-value pairs to associate with the canary. You can associate as many as 50 tags with a canary.</p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only the resources that have certain tag values.</p>',
      })
      .exactOptional(),
    ArtifactConfig: z
      .object({
        S3Encryption: z
          .intersection(
            S3EncryptionConfigSchema,
            z
              .any()
              .meta({
                description:
                  'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
      })
      .exactOptional(),
  }),
  response: CreateCanaryResponseSchema,
})

export const getCanaryNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetCanaryResponseSchema,
})

export const deleteCanaryNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21),
  }),
  query: z.object({ deleteLambda: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteCanaryResponseSchema,
})

export const patchCanaryNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Code: z
      .object({
        S3Bucket: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'If your canary script is located in S3, specify the bucket name here. Do not include <code>s3://</code> as the start of the bucket name.',
              }),
          )
          .exactOptional(),
        S3Key: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The S3 key of your script. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/UsingObjects.html">Working with Amazon S3 Objects</a>.',
              }),
          )
          .exactOptional(),
        S3Version: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The S3 version ID of your script.' }),
          )
          .exactOptional(),
        ZipFile: z
          .intersection(
            BlobSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If you input your canary script directly into the canary instead of referring to an S3 location, the value of this parameter is the base64-encoded contents of the .zip file that contains the script. It must be smaller than 225 Kb.</p> <p>For large canary scripts, we recommend that you use an S3 location instead of inputting it directly with this parameter.</p>',
              }),
          )
          .exactOptional(),
        Handler: z
          .intersection(
            CodeHandlerSchema,
            z
              .any()
              .meta({
                description:
                  'The entry point to use for the source code when running the canary. For canaries that use the <code>syn-python-selenium-1.0</code> runtime or a <code>syn-nodejs.puppeteer</code> runtime earlier than <code>syn-nodejs.puppeteer-3.4</code>, the handler must be specified as <code> <i>fileName</i>.handler</code>. For <code>syn-python-selenium-1.1</code>, <code>syn-nodejs.puppeteer-3.4</code>, and later runtimes, the handler can be specified as <code> <i>fileName</i>.<i>functionName</i> </code>, or you can specify a folder where canary scripts reside as <code> <i>folder</i>/<i>fileName</i>.<i>functionName</i> </code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
      })
      .exactOptional(),
    ExecutionRoleArn: z
      .string()
      .regex(/arn:(aws[a-zA-Z-]*)?:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
      .min(1)
      .max(2048)
      .meta({
        description:
          '<p>The ARN of the IAM role to be used to run the canary. This role must already exist, and must include <code>lambda.amazonaws.com</code> as a principal in the trust policy. The role must also have the following permissions:</p> <ul> <li> <p> <code>s3:PutObject</code> </p> </li> <li> <p> <code>s3:GetBucketLocation</code> </p> </li> <li> <p> <code>s3:ListAllMyBuckets</code> </p> </li> <li> <p> <code>cloudwatch:PutMetricData</code> </p> </li> <li> <p> <code>logs:CreateLogGroup</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> <li> <p> <code>logs:CreateLogStream</code> </p> </li> </ul>',
      })
      .exactOptional(),
    RuntimeVersion: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          'Specifies the runtime version to use for the canary. For a list of valid runtime versions and for more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
      })
      .exactOptional(),
    Schedule: z
      .object({
        Expression: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A <code>rate</code> expression or a <code>cron</code> expression that defines how often the canary is to run.</p> <p>For a rate expression, The syntax is <code>rate(<i>number unit</i>)</code>. <i>unit</i> can be <code>minute</code>, <code>minutes</code>, or <code>hour</code>. </p> <p>For example, <code>rate(1 minute)</code> runs the canary once a minute, <code>rate(10 minutes)</code> runs it once every 10 minutes, and <code>rate(1 hour)</code> runs it once every hour. You can specify a frequency between <code>rate(1 minute)</code> and <code>rate(1 hour)</code>.</p> <p>Specifying <code>rate(0 minute)</code> or <code>rate(0 hour)</code> is a special value that causes the canary to run only once when it is started.</p> <p>Use <code>cron(<i>expression</i>)</code> to specify a cron expression. You can\'t schedule a canary to wait for more than a year before running. For information about the syntax for cron expressions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_cron.html"> Scheduling canary runs using cron</a>.</p>',
              }),
          )
          .exactOptional(),
        DurationInSeconds: z
          .intersection(
            MaxOneYearInSecondsSchema,
            z
              .any()
              .meta({
                description:
                  'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value. If you specify 0, the canary continues making runs until you stop it. If you omit this field, the default of 0 is used.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
      })
      .exactOptional(),
    RunConfig: z
      .object({
        TimeoutInSeconds: z
          .intersection(
            MaxFifteenMinutesInSecondsSchema,
            z
              .any()
              .meta({
                description:
                  "<p>How long the canary is allowed to run before it must stop. You can't set this time to be longer than the frequency of the runs of this canary.</p> <p>If you omit this field, the frequency of the canary is used as this value, up to a maximum of 14 minutes.</p>",
              }),
          )
          .exactOptional(),
        MemoryInMB: z
          .intersection(
            MaxSize3008Schema,
            z
              .any()
              .meta({
                description:
                  'The maximum amount of memory available to the canary while it is running, in MB. This value must be a multiple of 64.',
              }),
          )
          .exactOptional(),
        ActiveTracing: z
          .intersection(
            NullableBooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies whether this canary is to use active X-Ray tracing when it runs. Active tracing enables this canary run to be displayed in the ServiceLens and X-Ray service maps even if the canary does not hit an endpoint that has X-Ray tracing enabled. Using X-Ray tracing incurs charges. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_tracing.html"> Canaries and X-Ray tracing</a>.</p> <p>You can enable active tracing only for canaries that use version <code>syn-nodejs-2.0</code> or later for their canary runtime.</p>',
              }),
          )
          .exactOptional(),
        EnvironmentVariables: z
          .intersection(
            EnvironmentVariablesMapSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the keys and values to use for any environment variables used in the canary script. Use the following format:</p> <p>{ "key1" : "value1", "key2" : "value2", ...}</p> <p>Keys must start with a letter and be at least two characters. The total size of your environment variables cannot exceed 4 KB. You can\'t specify any Lambda reserved environment variables as the keys for your environment variables. For more information about reserved keys, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime"> Runtime environment variables</a>.</p> <important> <p>The environment variables keys and values are not encrypted. Do not store sensitive information in this field.</p> </important>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'A structure that contains input information for a canary run.' })
      .exactOptional(),
    SuccessRetentionPeriodInDays: z
      .int()
      .min(1)
      .max(1024)
      .meta({
        description: 'The number of days to retain data about successful runs of this canary.',
      })
      .exactOptional(),
    FailureRetentionPeriodInDays: z
      .int()
      .min(1)
      .max(1024)
      .meta({ description: 'The number of days to retain data about failed runs of this canary.' })
      .exactOptional(),
    VpcConfig: z
      .object({
        SubnetIds: z
          .intersection(
            SubnetIdsSchema,
            z.any().meta({ description: 'The IDs of the subnets where this canary is to run.' }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            SecurityGroupIdsSchema,
            z.any().meta({ description: 'The IDs of the security groups for this canary.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
      })
      .exactOptional(),
    VisualReference: z
      .object({
        BaseScreenshots: z
          .intersection(
            BaseScreenshotsSchema,
            z
              .any()
              .meta({
                description:
                  "An array of screenshots that will be used as the baseline for visual monitoring in future runs of this canary. If there is a screenshot that you don't want to be used for visual monitoring, remove it from this array.",
              }),
          )
          .exactOptional(),
        BaseCanaryRunId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies which canary run to use the screenshots from as the baseline for future visual monitoring with this canary. Valid values are <code>nextrun</code> to use the screenshots from the next run after this update is made, <code>lastrun</code> to use the screenshots from the most recent run before this update was made, or the value of <code>Id</code> in the <a href="https://docs.aws.amazon.com/AmazonSynthetics/latest/APIReference/API_CanaryRun.html"> CanaryRun</a> from any past run of this canary.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
      })
      .exactOptional(),
    ArtifactS3Location: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description:
          "The location in Amazon S3 where Synthetics stores artifacts from the test runs of this canary. Artifacts include the log file, screenshots, and HAR files. The name of the S3 bucket can't include a period (.).",
      })
      .exactOptional(),
    ArtifactConfig: z
      .object({
        S3Encryption: z
          .intersection(
            S3EncryptionConfigSchema,
            z
              .any()
              .meta({
                description:
                  'A structure that contains the configuration of the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3. Artifact encryption functionality is available only for canaries that use Synthetics runtime version syn-nodejs-puppeteer-3.3 or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
      })
      .exactOptional(),
  }),
  response: UpdateCanaryResponseSchema,
})

export const postCanaryNameRunsHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .min(4)
      .max(252)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>GetCanaryRuns</code> operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Specify this parameter to limit how many runs are returned each time you use the <code>GetCanaryRuns</code> operation. If you omit this parameter, the default of 100 is used.',
      })
      .exactOptional(),
  }),
  response: GetCanaryRunsResponseSchema,
})

export const postCanaryNameStartHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StartCanaryResponseSchema,
})

export const postCanaryNameStopHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9a-z_\-]+$/)
      .min(1)
      .max(21),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: StopCanaryResponseSchema,
})

export const postCanariesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .min(4)
      .max(252)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(20)
      .meta({
        description:
          'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
      })
      .exactOptional(),
    Names: z
      .array(CanaryNameSchema)
      .min(1)
      .max(5)
      .meta({
        description:
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
      })
      .exactOptional(),
  }),
  response: DescribeCanariesResponseSchema,
})

export const postCanariesLastRunHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .min(4)
      .max(252)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
      })
      .exactOptional(),
    Names: z
      .array(CanaryNameSchema)
      .min(1)
      .max(5)
      .meta({
        description:
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
      })
      .exactOptional(),
  }),
  response: DescribeCanariesLastRunResponseSchema,
})

export const postRuntimeVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .min(4)
      .max(252)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description:
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
      })
      .exactOptional(),
  }),
  response: DescribeRuntimeVersionsResponseSchema,
})

export const postResourceResourceArnGroupsHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:canary:[0-9a-z_\-]{1,21}/,
      )
      .min(1)
      .max(2048),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(512)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(20)
      .meta({
        description:
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
      })
      .exactOptional(),
  }),
  response: ListAssociatedGroupsResponseSchema,
})

export const postGroupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .regex(/^.+$/)
      .min(1)
      .max(512)
      .meta({
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(20)
      .meta({
        description:
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListGroups</code> operation. If you omit this parameter, the default of 20 is used.',
      })
      .exactOptional(),
  }),
  response: ListGroupsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
      )
      .min(1)
      .max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
      )
      .min(1)
      .max(2048),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The list of key-value pairs to associate with the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1}:\d{12}:(canary|group):[0-9a-z_\-]+/,
      )
      .min(1)
      .max(2048),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
