import { t } from 'elysia'

export const AssociateResourceResponseSchema = t.Object({})

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const UUIDSchema = t.String({
  pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
})

export const CanaryNameSchema = t.String({
  pattern: '^[0-9a-z_\\-]+$',
  minLength: 1,
  maxLength: 21,
})

export const StringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const CanaryCodeOutputSchema = t.Object(
  {
    SourceLocationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Handler: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "This structure contains information about the canary's Lambda handler and where its code is stored by CloudWatch Synthetics.",
  },
)

export const RoleArnSchema = t.String({
  pattern: 'arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 1,
  maxLength: 2048,
})

export const MaxOneYearInSecondsSchema = t.Integer({ minimum: 0, maximum: 31622400 })

export const CanaryScheduleOutputSchema = t.Object(
  {
    Expression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DurationInSeconds: t.Optional(t.Intersect([MaxOneYearInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      'How long, in seconds, for the canary to continue making regular runs according to the schedule in the <code>Expression</code> value.',
  },
)

export const MaxFifteenMinutesInSecondsSchema = t.Integer({ minimum: 3, maximum: 840 })

export const MaxSize3008Schema = t.Integer({ minimum: 960, maximum: 3008 })

export const NullableBooleanSchema = t.Boolean()

export const CanaryRunConfigOutputSchema = t.Object(
  {
    TimeoutInSeconds: t.Optional(t.Intersect([MaxFifteenMinutesInSecondsSchema, t.Unknown()])),
    MemoryInMB: t.Optional(t.Intersect([MaxSize3008Schema, t.Unknown()])),
    ActiveTracing: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'A structure that contains information about a canary run.' },
)

export const MaxSize1024Schema = t.Integer({ minimum: 1, maximum: 1024 })

export const CanaryStateSchema = t.UnionEnum(
  [
    'CREATING',
    'READY',
    'STARTING',
    'RUNNING',
    'UPDATING',
    'STOPPING',
    'STOPPED',
    'ERROR',
    'DELETING',
  ],
  { default: undefined },
)

export const CanaryStateReasonCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CanaryStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([CanaryStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateReasonCode: t.Optional(t.Intersect([CanaryStateReasonCodeSchema, t.Unknown()])),
  },
  { description: 'A structure that contains the current state of the canary.' },
)

export const TimestampSchema = t.Date()

export const CanaryTimelineSchema = t.Object(
  {
    Created: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastStarted: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastStopped: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'This structure contains information about when the canary was created and modified.',
  },
)

export const FunctionArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
  minLength: 1,
  maxLength: 2048,
})

export const VpcIdSchema = t.String()

export const SubnetIdSchema = t.String()

export const SubnetIdsSchema = t.Array(SubnetIdSchema, { minItems: 0, maxItems: 16 })

export const SecurityGroupIdSchema = t.String()

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { minItems: 0, maxItems: 5 })

export const VpcConfigOutputSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  },
  {
    description:
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  },
)

export const BaseScreenshotConfigIgnoreCoordinateSchema = t.String({
  pattern: '^(-?\\d{1,5}\\.?\\d{0,2},){3}(-?\\d{1,5}\\.?\\d{0,2}){1}$',
})

export const BaseScreenshotIgnoreCoordinatesSchema = t.Array(
  BaseScreenshotConfigIgnoreCoordinateSchema,
  { minItems: 0, maxItems: 20 },
)

export const BaseScreenshotSchema = t.Object(
  {
    ScreenshotName: t.Intersect([StringSchema, t.Unknown()]),
    IgnoreCoordinates: t.Optional(
      t.Intersect([BaseScreenshotIgnoreCoordinatesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A structure representing a screenshot that is used as a baseline during visual monitoring comparisons made by the canary.',
  },
)

export const BaseScreenshotsSchema = t.Array(BaseScreenshotSchema)

export const VisualReferenceOutputSchema = t.Object(
  {
    BaseScreenshots: t.Optional(t.Intersect([BaseScreenshotsSchema, t.Unknown()])),
    BaseCanaryRunId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>If this canary performs visual monitoring by comparing screenshots, this structure contains the ID of the canary run that is used as the baseline for screenshots, and the coordinates of any parts of those screenshots that are ignored during visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later.</p>',
  },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const EncryptionModeSchema = t.UnionEnum(['SSE_S3', 'SSE_KMS'], { default: undefined })

export const KmsKeyArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:kms:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:key/[\\w\\-\\/]+',
  minLength: 1,
  maxLength: 2048,
})

export const S3EncryptionConfigSchema = t.Object(
  {
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure that contains the configuration of encryption-at-rest settings for canary artifacts that the canary uploads to Amazon S3. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_artifact_encryption.html">Encrypting canary artifacts</a> </p>',
  },
)

export const ArtifactConfigOutputSchema = t.Object(
  { S3Encryption: t.Optional(t.Intersect([S3EncryptionConfigSchema, t.Unknown()])) },
  {
    description:
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  },
)

export const CanarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CanaryNameSchema, t.Unknown()])),
    Code: t.Optional(CanaryCodeOutputSchema),
    ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([CanaryScheduleOutputSchema, t.Unknown()])),
    RunConfig: t.Optional(CanaryRunConfigOutputSchema),
    SuccessRetentionPeriodInDays: t.Optional(t.Intersect([MaxSize1024Schema, t.Unknown()])),
    FailureRetentionPeriodInDays: t.Optional(t.Intersect([MaxSize1024Schema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CanaryStatusSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([CanaryTimelineSchema, t.Unknown()])),
    ArtifactS3Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EngineArn: t.Optional(t.Intersect([FunctionArnSchema, t.Unknown()])),
    RuntimeVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcConfig: t.Optional(VpcConfigOutputSchema),
    VisualReference: t.Optional(t.Intersect([VisualReferenceOutputSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ArtifactConfig: t.Optional(t.Intersect([ArtifactConfigOutputSchema, t.Unknown()])),
  },
  { description: 'This structure contains all information about one canary in your account.' },
)

export const CreateCanaryResponseSchema = t.Object({
  Canary: t.Optional(t.Intersect([CanarySchema, t.Unknown()])),
})

export const BlobSchema = t.String({ minLength: 1, maxLength: 10000000 })

export const CodeHandlerSchema = t.String({
  pattern: '^([0-9a-zA-Z_-]+\\/)*[0-9A-Za-z_\\\\-]+\\.[A-Za-z_][A-Za-z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export const EnvironmentVariableValueSchema = t.String()

export const EnvironmentVariablesMapSchema = t.Record(t.String(), EnvironmentVariableValueSchema)

export const RequestEntityTooLargeExceptionSchema = t.Unknown()

export const GroupNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const GroupArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:group:[0-9a-z]+',
  minLength: 1,
  maxLength: 128,
})

export const GroupSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([GroupArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'This structure contains information about one group.' },
)

export const CreateGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const DeleteCanaryResponseSchema = t.Object({})

export const DeleteGroupResponseSchema = t.Object({})

export const CanariesSchema = t.Array(CanarySchema)

export const TokenSchema = t.String({ minLength: 4, maxLength: 252 })

export const DescribeCanariesResponseSchema = t.Object({
  Canaries: t.Optional(t.Intersect([CanariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const CanaryRunStateSchema = t.UnionEnum(['RUNNING', 'PASSED', 'FAILED'], {
  default: undefined,
})

export const CanaryRunStateReasonCodeSchema = t.UnionEnum(['CANARY_FAILURE', 'EXECUTION_FAILURE'], {
  default: undefined,
})

export const CanaryRunStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([CanaryRunStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateReasonCode: t.Optional(t.Intersect([CanaryRunStateReasonCodeSchema, t.Unknown()])),
  },
  { description: 'This structure contains the status information about a canary run.' },
)

export const CanaryRunTimelineSchema = t.Object(
  {
    Started: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Completed: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'This structure contains the start and end times of a single canary run.' },
)

export const CanaryRunSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([CanaryNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CanaryRunStatusSchema, t.Unknown()])),
    Timeline: t.Optional(t.Intersect([CanaryRunTimelineSchema, t.Unknown()])),
    ArtifactS3Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'This structure contains the details about one run of one canary.' },
)

export const CanaryLastRunSchema = t.Object(
  {
    CanaryName: t.Optional(t.Intersect([CanaryNameSchema, t.Unknown()])),
    LastRun: t.Optional(t.Intersect([CanaryRunSchema, t.Unknown()])),
  },
  {
    description:
      'This structure contains information about the most recent run of a single canary.',
  },
)

export const CanariesLastRunSchema = t.Array(CanaryLastRunSchema)

export const DescribeCanariesLastRunResponseSchema = t.Object({
  CanariesLastRun: t.Optional(t.Intersect([CanariesLastRunSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const RuntimeVersionSchema = t.Object(
  {
    VersionName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReleaseDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DeprecationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'This structure contains information about one canary runtime version. For more information about runtime versions, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
  },
)

export const RuntimeVersionListSchema = t.Array(RuntimeVersionSchema)

export const DescribeRuntimeVersionsResponseSchema = t.Object({
  RuntimeVersions: t.Optional(t.Intersect([RuntimeVersionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const DisassociateResourceResponseSchema = t.Object({})

export const GetCanaryResponseSchema = t.Object({
  Canary: t.Optional(t.Intersect([CanarySchema, t.Unknown()])),
})

export const CanaryRunsSchema = t.Array(CanaryRunSchema)

export const GetCanaryRunsResponseSchema = t.Object({
  CanaryRuns: t.Optional(t.Intersect([CanaryRunsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetGroupResponseSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const GroupSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([GroupArnSchema, t.Unknown()])),
  },
  { description: 'A structure containing some information about a group.' },
)

export const GroupSummaryListSchema = t.Array(GroupSummarySchema)

export const PaginationTokenSchema = t.String({ pattern: '^.+$', minLength: 1, maxLength: 512 })

export const ListAssociatedGroupsResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const StringListSchema = t.Array(StringSchema)

export const ListGroupResourcesResponseSchema = t.Object({
  Resources: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListGroupsResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const StartCanaryResponseSchema = t.Object({})

export const StopCanaryResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateCanaryResponseSchema = t.Object({})

export const ArtifactConfigInputSchema = t.Object(
  { S3Encryption: t.Optional(t.Intersect([S3EncryptionConfigSchema, t.Unknown()])) },
  {
    description:
      'A structure that contains the configuration for canary artifacts, including the encryption-at-rest settings for artifacts that the canary uploads to Amazon S3.',
  },
)

export const GroupIdentifierSchema = t.String({ minLength: 1, maxLength: 128 })

export const CanaryArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:canary:[0-9a-z_\\-]{1,21}',
  minLength: 1,
  maxLength: 2048,
})

export const AssociateResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([CanaryArnSchema, t.Unknown()]) },
  { title: 'AssociateResourceRequest' },
)

export const CanaryCodeInputSchema = t.Object(
  {
    S3Bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ZipFile: t.Optional(t.Intersect([BlobSchema, t.Unknown()])),
    Handler: t.Intersect([CodeHandlerSchema, t.Unknown()]),
  },
  {
    description:
      'Use this structure to input your script code for the canary. This structure contains the Lambda handler with the location where the canary should start running the script. If the script is stored in an S3 bucket, the bucket name, key, and version are also included. If the script was passed into the canary directly, the script code is contained in the value of <code>Zipfile</code>. ',
  },
)

export const CanaryRunConfigInputSchema = t.Object(
  {
    TimeoutInSeconds: t.Optional(t.Intersect([MaxFifteenMinutesInSecondsSchema, t.Unknown()])),
    MemoryInMB: t.Optional(t.Intersect([MaxSize3008Schema, t.Unknown()])),
    ActiveTracing: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    EnvironmentVariables: t.Optional(t.Intersect([EnvironmentVariablesMapSchema, t.Unknown()])),
  },
  { description: 'A structure that contains input information for a canary run.' },
)

export const CanaryScheduleInputSchema = t.Object(
  {
    Expression: t.Intersect([StringSchema, t.Unknown()]),
    DurationInSeconds: t.Optional(t.Intersect([MaxOneYearInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      'This structure specifies how often a canary is to make runs and the date and time when it should stop making runs.',
  },
)

export const VpcConfigInputSchema = t.Object(
  {
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  },
  {
    description:
      'If this canary is to test an endpoint in a VPC, this structure contains information about the subnets and security groups of the VPC endpoint. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_VPC.html"> Running a Canary in a VPC</a>.',
  },
)

export const CreateCanaryRequestSchema = t.Object(
  {
    Name: t.Intersect([CanaryNameSchema, t.Unknown()]),
    Code: t.Intersect([CanaryCodeInputSchema, t.Unknown()]),
    ArtifactS3Location: t.Intersect([StringSchema, t.Unknown()]),
    ExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    Schedule: t.Intersect([CanaryScheduleInputSchema, t.Unknown()]),
    RunConfig: t.Optional(t.Intersect([CanaryRunConfigInputSchema, t.Unknown()])),
    SuccessRetentionPeriodInDays: t.Optional(t.Intersect([MaxSize1024Schema, t.Unknown()])),
    FailureRetentionPeriodInDays: t.Optional(t.Intersect([MaxSize1024Schema, t.Unknown()])),
    RuntimeVersion: t.Intersect([StringSchema, t.Unknown()]),
    VpcConfig: t.Optional(t.Intersect([VpcConfigInputSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ArtifactConfig: t.Optional(t.Intersect([ArtifactConfigInputSchema, t.Unknown()])),
  },
  { title: 'CreateCanaryRequest' },
)

export const CreateGroupRequestSchema = t.Object(
  {
    Name: t.Intersect([GroupNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateGroupRequest' },
)

export const BooleanSchema = t.Boolean()

export const DeleteCanaryRequestSchema = t.Object({}, { title: 'DeleteCanaryRequest' })

export const DeleteGroupRequestSchema = t.Object({}, { title: 'DeleteGroupRequest' })

export const DescribeCanariesLastRunNameFilterSchema = t.Array(CanaryNameSchema, {
  minItems: 1,
  maxItems: 5,
})

export const MaxSize100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeCanariesLastRunRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
    Names: t.Optional(t.Intersect([DescribeCanariesLastRunNameFilterSchema, t.Unknown()])),
  },
  { title: 'DescribeCanariesLastRunRequest' },
)

export const DescribeCanariesNameFilterSchema = t.Array(CanaryNameSchema, {
  minItems: 1,
  maxItems: 5,
})

export const MaxCanaryResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const DescribeCanariesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxCanaryResultsSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([DescribeCanariesNameFilterSchema, t.Unknown()])),
  },
  { title: 'DescribeCanariesRequest' },
)

export const DescribeRuntimeVersionsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'DescribeRuntimeVersionsRequest' },
)

export const DisassociateResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([CanaryArnSchema, t.Unknown()]) },
  { title: 'DisassociateResourceRequest' },
)

export const EnvironmentVariableNameSchema = t.String({ pattern: '[a-zA-Z]([a-zA-Z0-9_])+' })

export const GetCanaryRequestSchema = t.Object({}, { title: 'GetCanaryRequest' })

export const GetCanaryRunsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'GetCanaryRunsRequest' },
)

export const GetGroupRequestSchema = t.Object({}, { title: 'GetGroupRequest' })

export const MaxGroupResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListAssociatedGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxGroupResultsSchema, t.Unknown()])),
  },
  { title: 'ListAssociatedGroupsRequest' },
)

export const ListGroupResourcesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxGroupResultsSchema, t.Unknown()])),
  },
  { title: 'ListGroupResourcesRequest' },
)

export const ListGroupsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxGroupResultsSchema, t.Unknown()])),
  },
  { title: 'ListGroupsRequest' },
)

export const ResourceArnSchema = t.String({
  pattern:
    'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:(canary|group):[0-9a-z_\\-]+',
  minLength: 1,
  maxLength: 2048,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const StartCanaryRequestSchema = t.Object({}, { title: 'StartCanaryRequest' })

export const StopCanaryRequestSchema = t.Object({}, { title: 'StopCanaryRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const VisualReferenceInputSchema = t.Object(
  {
    BaseScreenshots: t.Optional(t.Intersect([BaseScreenshotsSchema, t.Unknown()])),
    BaseCanaryRunId: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>An object that specifies what screenshots to use as a baseline for visual monitoring by this canary. It can optionally also specify parts of the screenshots to ignore during the visual monitoring comparison.</p> <p>Visual monitoring is supported only on canaries running the <b>syn-puppeteer-node-3.2</b> runtime or later. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Library_SyntheticsLogger_VisualTesting.html"> Visual monitoring</a> and <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Blueprints_VisualTesting.html"> Visual monitoring blueprint</a> </p>',
  },
)

export const UpdateCanaryRequestSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([CanaryCodeInputSchema, t.Unknown()])),
    ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    RuntimeVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([CanaryScheduleInputSchema, t.Unknown()])),
    RunConfig: t.Optional(t.Intersect([CanaryRunConfigInputSchema, t.Unknown()])),
    SuccessRetentionPeriodInDays: t.Optional(t.Intersect([MaxSize1024Schema, t.Unknown()])),
    FailureRetentionPeriodInDays: t.Optional(t.Intersect([MaxSize1024Schema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigInputSchema, t.Unknown()])),
    VisualReference: t.Optional(t.Intersect([VisualReferenceInputSchema, t.Unknown()])),
    ArtifactS3Location: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ArtifactConfig: t.Optional(t.Intersect([ArtifactConfigInputSchema, t.Unknown()])),
  },
  { title: 'UpdateCanaryRequest' },
)
