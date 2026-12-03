import { t } from 'elysia'

export const AssociationIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const ArnSchema = t.String({
  pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
  minLength: 1,
  maxLength: 1600,
})

export const ConnectionArnSchema = t.String({
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 0,
  maxLength: 256,
})

export const NameSchema = t.String({ pattern: '^\\S[\\w.-]*$', minLength: 1, maxLength: 100 })

export const OwnerSchema = t.String({ pattern: '^\\S(.*\\S)?$', minLength: 1, maxLength: 100 })

export const ProviderTypeSchema = t.UnionEnum(
  ['CodeCommit', 'GitHub', 'Bitbucket', 'GitHubEnterpriseServer', 'S3Bucket'],
  { default: undefined },
)

export const RepositoryAssociationStateSchema = t.UnionEnum(
  ['Associated', 'Associating', 'Failed', 'Disassociating', 'Disassociated'],
  { default: undefined },
)

export const StateReasonSchema = t.String({ minLength: 0, maxLength: 256 })

export const TimeStampSchema = t.Date()

export const KMSKeyIdSchema = t.String({ pattern: '[a-zA-Z0-9-]+', minLength: 1, maxLength: 2048 })

export const EncryptionOptionSchema = t.UnionEnum(['AWS_OWNED_CMK', 'CUSTOMER_MANAGED_CMK'], {
  default: undefined,
})

export const KMSKeyDetailsSchema = t.Object(
  {
    KMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
    EncryptionOption: t.Optional(t.Intersect([EncryptionOptionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
  },
)

export const S3BucketNameSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 3,
  maxLength: 63,
})

export const SourceCodeArtifactsObjectKeySchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1024,
})

export const BuildArtifactsObjectKeySchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1024,
})

export const CodeArtifactsSchema = t.Object(
  {
    SourceCodeArtifactsObjectKey: t.Intersect([SourceCodeArtifactsObjectKeySchema, t.Unknown()]),
    BuildArtifactsObjectKey: t.Optional(t.Intersect([BuildArtifactsObjectKeySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Code artifacts are source code artifacts and build artifacts used in a repository analysis or a pull request review.</p> <ul> <li> <p>Source code artifacts are source code files in a Git repository that are compressed into a .zip file.</p> </li> <li> <p>Build artifacts are .jar or .class files that are compressed in a .zip file.</p> </li> </ul>',
  },
)

export const S3RepositoryDetailsSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    CodeArtifacts: t.Optional(t.Intersect([CodeArtifactsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object that contains the S3 object keys for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
  },
)

export const RepositoryAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    AssociationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RepositoryAssociationStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    LastUpdatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    CreatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    KMSKeyDetails: t.Optional(t.Intersect([KMSKeyDetailsSchema, t.Unknown()])),
    S3RepositoryDetails: t.Optional(S3RepositoryDetailsSchema),
  },
  {
    description:
      'Information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_DescribeRepositoryAssociation.html">DescribeRepositoryAssociation</a> operation returns a <code>RepositoryAssociation</code> object.',
  },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const AssociateRepositoryResponseSchema = t.Object({
  RepositoryAssociation: t.Optional(t.Intersect([RepositoryAssociationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const CodeCommitRepositorySchema = t.Object(
  { Name: t.Intersect([NameSchema, t.Unknown()]) },
  {
    description:
      'Information about an Amazon Web Services CodeCommit repository. The CodeCommit repository must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.',
  },
)

export const ThirdPartySourceRepositorySchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    ConnectionArn: t.Intersect([ConnectionArnSchema, t.Unknown()]),
    Owner: t.Intersect([OwnerSchema, t.Unknown()]),
  },
  {
    description:
      'Information about a third-party source repository connected to CodeGuru Reviewer.',
  },
)

export const S3RepositorySchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
  },
  { description: 'Information about a repository in an S3 bucket.' },
)

export const InternalServerExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const JobStateSchema = t.UnionEnum(['Completed', 'Pending', 'Failed', 'Deleting'], {
  default: undefined,
})

export const TypeSchema = t.UnionEnum(['PullRequest', 'RepositoryAnalysis'], { default: undefined })

export const PullRequestIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const CommitIdSchema = t.String({ minLength: 6, maxLength: 64 })

export const CommitDiffSourceCodeTypeSchema = t.Object(
  {
    SourceCommit: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    DestinationCommit: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    MergeBaseCommit: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  },
  {
    description:
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the commit diff for a pull request on an associated repository. The <code>SourceCommit</code> and <code>DestinationCommit</code> fields are required to do a pull request code review.',
  },
)

export const BranchNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const RepositoryHeadSourceCodeTypeSchema = t.Object(
  { BranchName: t.Intersect([BranchNameSchema, t.Unknown()]) },
  {
    description:
      'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
  },
)

export const BranchDiffSourceCodeTypeSchema = t.Object(
  {
    SourceBranchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    DestinationBranchName: t.Intersect([BranchNameSchema, t.Unknown()]),
  },
  {
    description:
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a code diff between a source and destination branch in an associated repository.',
  },
)

export const S3BucketRepositorySchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Details: t.Optional(t.Intersect([S3RepositoryDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an associated repository in an S3 bucket. The associated repository contains a source code .zip file and a build artifacts .zip file that contains .jar or .class files.',
  },
)

export const RequestIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const RequesterSchema = t.String({ pattern: '^\\S(.*\\S)?$', minLength: 1, maxLength: 100 })

export const EventNameSchema = t.String({
  pattern: '^[ \\-A-Z_a-z]+$',
  minLength: 1,
  maxLength: 32,
})

export const EventStateSchema = t.String({
  pattern: '^[ \\-A-Z_a-z]+$',
  minLength: 1,
  maxLength: 32,
})

export const EventInfoSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EventNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EventStateSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an event. The event might be a push, pull request, scheduled request, or another type of event.',
  },
)

export const VendorNameSchema = t.UnionEnum(['GitHub', 'GitLab', 'NativeS3'], {
  default: undefined,
})

export const RequestMetadataSchema = t.Object(
  {
    RequestId: t.Optional(t.Intersect([RequestIdSchema, t.Unknown()])),
    Requester: t.Optional(t.Intersect([RequesterSchema, t.Unknown()])),
    EventInfo: t.Optional(t.Intersect([EventInfoSchema, t.Unknown()])),
    VendorName: t.Optional(t.Intersect([VendorNameSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata that is associated with a code review. This applies to both pull request and repository analysis code reviews.',
  },
)

export const SourceCodeTypeSchema = t.Object(
  {
    CommitDiff: t.Optional(t.Intersect([CommitDiffSourceCodeTypeSchema, t.Unknown()])),
    RepositoryHead: t.Optional(RepositoryHeadSourceCodeTypeSchema),
    BranchDiff: t.Optional(t.Intersect([BranchDiffSourceCodeTypeSchema, t.Unknown()])),
    S3BucketRepository: t.Optional(t.Intersect([S3BucketRepositorySchema, t.Unknown()])),
    RequestMetadata: t.Optional(t.Intersect([RequestMetadataSchema, t.Unknown()])),
  },
  { description: 'Specifies the source code that is analyzed in a code review.' },
)

export const AssociationArnSchema = t.String({
  pattern:
    '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 1,
  maxLength: 1600,
})

export const LinesOfCodeCountSchema = t.Integer({ maximum: 9007199254740991 })

export const FindingsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const MetricsSchema = t.Object(
  {
    MeteredLinesOfCodeCount: t.Optional(t.Intersect([LinesOfCodeCountSchema, t.Unknown()])),
    SuppressedLinesOfCodeCount: t.Optional(t.Intersect([LinesOfCodeCountSchema, t.Unknown()])),
    FindingsCount: t.Optional(t.Intersect([FindingsCountSchema, t.Unknown()])),
  },
  { description: 'Information about the statistics from the code review.' },
)

export const AnalysisTypeSchema = t.UnionEnum(['Security', 'CodeQuality'], { default: undefined })

export const AnalysisTypesSchema = t.Array(AnalysisTypeSchema)

export const ConfigFileStateSchema = t.UnionEnum(['Present', 'Absent', 'PresentWithErrors'], {
  default: undefined,
})

export const CodeReviewSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    CodeReviewArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RepositoryName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([JobStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([StateReasonSchema, t.Unknown()])),
    CreatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    LastUpdatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
    PullRequestId: t.Optional(t.Intersect([PullRequestIdSchema, t.Unknown()])),
    SourceCodeType: t.Optional(t.Intersect([SourceCodeTypeSchema, t.Unknown()])),
    AssociationArn: t.Optional(t.Intersect([AssociationArnSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
    AnalysisTypes: t.Optional(t.Intersect([AnalysisTypesSchema, t.Unknown()])),
    ConfigFileState: t.Optional(t.Intersect([ConfigFileStateSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a code review. A code review belongs to the associated repository that contains the reviewed code.',
  },
)

export const CreateCodeReviewResponseSchema = t.Object({ CodeReview: t.Optional(CodeReviewSchema) })

export const RepositoryAnalysisSchema = t.Object(
  {
    RepositoryHead: t.Optional(t.Intersect([RepositoryHeadSourceCodeTypeSchema, t.Unknown()])),
    SourceCodeType: t.Optional(SourceCodeTypeSchema),
  },
  {
    description:
      'A code review type that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN when you call <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DescribeCodeReviewResponseSchema = t.Object({
  CodeReview: t.Optional(t.Intersect([CodeReviewSchema, t.Unknown()])),
})

export const RecommendationIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const ReactionSchema = t.UnionEnum(['ThumbsUp', 'ThumbsDown'], { default: undefined })

export const ReactionsSchema = t.Array(ReactionSchema, { minItems: 0, maxItems: 1 })

export const UserIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const RecommendationFeedbackSchema = t.Object(
  {
    CodeReviewArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RecommendationId: t.Optional(t.Intersect([RecommendationIdSchema, t.Unknown()])),
    Reactions: t.Optional(t.Intersect([ReactionsSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    CreatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    LastUpdatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
  },
  { description: 'Information about the recommendation feedback.' },
)

export const DescribeRecommendationFeedbackResponseSchema = t.Object({
  RecommendationFeedback: t.Optional(t.Intersect([RecommendationFeedbackSchema, t.Unknown()])),
})

export const DescribeRepositoryAssociationResponseSchema = t.Object({
  RepositoryAssociation: t.Optional(t.Intersect([RepositoryAssociationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const DisassociateRepositoryResponseSchema = t.Object({
  RepositoryAssociation: t.Optional(t.Intersect([RepositoryAssociationSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const MetricsSummarySchema = t.Object(
  {
    MeteredLinesOfCodeCount: t.Optional(t.Intersect([LinesOfCodeCountSchema, t.Unknown()])),
    SuppressedLinesOfCodeCount: t.Optional(t.Intersect([LinesOfCodeCountSchema, t.Unknown()])),
    FindingsCount: t.Optional(t.Intersect([FindingsCountSchema, t.Unknown()])),
  },
  { description: 'Information about metrics summaries.' },
)

export const CodeReviewSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    CodeReviewArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RepositoryName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([JobStateSchema, t.Unknown()])),
    CreatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    LastUpdatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
    PullRequestId: t.Optional(t.Intersect([PullRequestIdSchema, t.Unknown()])),
    MetricsSummary: t.Optional(t.Intersect([MetricsSummarySchema, t.Unknown()])),
    SourceCodeType: t.Optional(SourceCodeTypeSchema),
  },
  { description: 'Information about the summary of the code review.' },
)

export const CodeReviewSummariesSchema = t.Array(CodeReviewSummarySchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ListCodeReviewsResponseSchema = t.Object({
  CodeReviewSummaries: t.Optional(t.Intersect([CodeReviewSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RecommendationFeedbackSummarySchema = t.Object(
  {
    RecommendationId: t.Optional(t.Intersect([RecommendationIdSchema, t.Unknown()])),
    Reactions: t.Optional(t.Intersect([ReactionsSchema, t.Unknown()])),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
  },
  { description: 'Information about recommendation feedback summaries.' },
)

export const RecommendationFeedbackSummariesSchema = t.Array(RecommendationFeedbackSummarySchema)

export const ListRecommendationFeedbackResponseSchema = t.Object({
  RecommendationFeedbackSummaries: t.Optional(
    t.Intersect([RecommendationFeedbackSummariesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilePathSchema = t.String({ minLength: 1, maxLength: 1024 })

export const LineNumberSchema = t.Integer({ maximum: 9007199254740991 })

export const TextSchema = t.String({ minLength: 1, maxLength: 5000 })

export const RecommendationCategorySchema = t.UnionEnum(
  [
    'AWSBestPractices',
    'AWSCloudFormationIssues',
    'DuplicateCode',
    'CodeMaintenanceIssues',
    'ConcurrencyIssues',
    'InputValidations',
    'PythonBestPractices',
    'JavaBestPractices',
    'ResourceLeaks',
    'SecurityIssues',
    'CodeInconsistencies',
  ],
  { default: undefined },
)

export const RuleIdSchema = t.String({
  pattern: '^\\S+\\/[a-zA-Z0-9-]+@v\\d+\\.\\d+$',
  minLength: 1,
  maxLength: 64,
})

export const RuleNameSchema = t.String({ pattern: '^\\S(.*\\S)?$', minLength: 1, maxLength: 100 })

export const ShortDescriptionSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 200,
})

export const LongDescriptionSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1000,
})

export const RuleTagSchema = t.String({ pattern: '^\\S(.*\\S)?$', minLength: 1, maxLength: 50 })

export const RuleTagsSchema = t.Array(RuleTagSchema, { minItems: 1, maxItems: 20 })

export const RuleMetadataSchema = t.Object(
  {
    RuleId: t.Optional(t.Intersect([RuleIdSchema, t.Unknown()])),
    RuleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    ShortDescription: t.Optional(t.Intersect([ShortDescriptionSchema, t.Unknown()])),
    LongDescription: t.Optional(t.Intersect([LongDescriptionSchema, t.Unknown()])),
    RuleTags: t.Optional(t.Intersect([RuleTagsSchema, t.Unknown()])),
  },
  {
    description:
      "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
  },
)

export const SeveritySchema = t.UnionEnum(['Info', 'Low', 'Medium', 'High', 'Critical'], {
  default: undefined,
})

export const RecommendationSummarySchema = t.Object(
  {
    FilePath: t.Optional(t.Intersect([FilePathSchema, t.Unknown()])),
    RecommendationId: t.Optional(t.Intersect([RecommendationIdSchema, t.Unknown()])),
    StartLine: t.Optional(t.Intersect([LineNumberSchema, t.Unknown()])),
    EndLine: t.Optional(t.Intersect([LineNumberSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
    RecommendationCategory: t.Optional(t.Intersect([RecommendationCategorySchema, t.Unknown()])),
    RuleMetadata: t.Optional(t.Intersect([RuleMetadataSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([SeveritySchema, t.Unknown()])),
  },
  { description: 'Information about recommendations.' },
)

export const RecommendationSummariesSchema = t.Array(RecommendationSummarySchema)

export const ListRecommendationsResponseSchema = t.Object({
  RecommendationSummaries: t.Optional(t.Intersect([RecommendationSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RepositoryAssociationSummarySchema = t.Object(
  {
    AssociationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    LastUpdatedTimeStamp: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    AssociationId: t.Optional(t.Intersect([AssociationIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([OwnerSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([ProviderTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RepositoryAssociationStateSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a> operation returns a list of <code>RepositoryAssociationSummary</code> objects.',
  },
)

export const RepositoryAssociationSummariesSchema = t.Array(RepositoryAssociationSummarySchema)

export const ListRepositoryAssociationsResponseSchema = t.Object({
  RepositoryAssociationSummaries: t.Optional(
    t.Intersect([RepositoryAssociationSummariesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const PutRecommendationFeedbackResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const RepositorySchema = t.Object(
  {
    CodeCommit: t.Optional(t.Intersect([CodeCommitRepositorySchema, t.Unknown()])),
    Bitbucket: t.Optional(t.Intersect([ThirdPartySourceRepositorySchema, t.Unknown()])),
    GitHubEnterpriseServer: t.Optional(
      t.Intersect([ThirdPartySourceRepositorySchema, t.Unknown()]),
    ),
    S3Bucket: t.Optional(S3RepositorySchema),
  },
  {
    description:
      'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
  },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 64,
})

export const AssociateRepositoryRequestSchema = t.Object(
  {
    Repository: t.Intersect([RepositorySchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    KMSKeyDetails: t.Optional(t.Intersect([KMSKeyDetailsSchema, t.Unknown()])),
  },
  { title: 'AssociateRepositoryRequest' },
)

export const CodeReviewNameSchema = t.String({
  pattern: '[a-zA-Z0-9-_]*',
  minLength: 1,
  maxLength: 100,
})

export const CodeReviewTypeSchema = t.Object(
  {
    RepositoryAnalysis: t.Intersect([RepositoryAnalysisSchema, t.Unknown()]),
    AnalysisTypes: t.Optional(t.Intersect([AnalysisTypesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
  },
)

export const CreateCodeReviewRequestSchema = t.Object(
  {
    Name: t.Intersect([CodeReviewNameSchema, t.Unknown()]),
    RepositoryAssociationArn: t.Intersect([AssociationArnSchema, t.Unknown()]),
    Type: t.Intersect([CodeReviewTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateCodeReviewRequest' },
)

export const DescribeCodeReviewRequestSchema = t.Object({}, { title: 'DescribeCodeReviewRequest' })

export const DescribeRecommendationFeedbackRequestSchema = t.Object(
  {},
  { title: 'DescribeRecommendationFeedbackRequest' },
)

export const DescribeRepositoryAssociationRequestSchema = t.Object(
  {},
  { title: 'DescribeRepositoryAssociationRequest' },
)

export const DisassociateRepositoryRequestSchema = t.Object(
  {},
  { title: 'DisassociateRepositoryRequest' },
)

export const JobStatesSchema = t.Array(JobStateSchema, { minItems: 1, maxItems: 3 })

export const ListCodeReviewsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ProviderTypesSchema = t.Array(ProviderTypeSchema, { minItems: 1, maxItems: 3 })

export const RepositoryNamesSchema = t.Array(NameSchema, { minItems: 1, maxItems: 100 })

export const ListCodeReviewsRequestSchema = t.Object({}, { title: 'ListCodeReviewsRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const UserIdsSchema = t.Array(UserIdSchema, { minItems: 1, maxItems: 100 })

export const RecommendationIdsSchema = t.Array(RecommendationIdSchema, {
  minItems: 1,
  maxItems: 100,
})

export const ListRecommendationFeedbackRequestSchema = t.Object(
  {},
  { title: 'ListRecommendationFeedbackRequest' },
)

export const ListRecommendationsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 300 })

export const ListRecommendationsRequestSchema = t.Object(
  {},
  { title: 'ListRecommendationsRequest' },
)

export const RepositoryAssociationStatesSchema = t.Array(RepositoryAssociationStateSchema, {
  minItems: 1,
  maxItems: 5,
})

export const NamesSchema = t.Array(NameSchema, { minItems: 1, maxItems: 3 })

export const OwnersSchema = t.Array(OwnerSchema, { minItems: 1, maxItems: 3 })

export const ListRepositoryAssociationsRequestSchema = t.Object(
  {},
  { title: 'ListRepositoryAssociationsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutRecommendationFeedbackRequestSchema = t.Object(
  {
    CodeReviewArn: t.Intersect([ArnSchema, t.Unknown()]),
    RecommendationId: t.Intersect([RecommendationIdSchema, t.Unknown()]),
    Reactions: t.Intersect([ReactionsSchema, t.Unknown()]),
  },
  { title: 'PutRecommendationFeedbackRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })
