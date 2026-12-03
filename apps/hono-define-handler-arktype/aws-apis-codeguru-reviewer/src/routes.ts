import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AssociationId = typeof AssociationIdSchema.infer

export const ArnSchema = type('string')
  .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type Arn = typeof ArnSchema.infer

export const ConnectionArnSchema = type('string')
  .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ConnectionArn = typeof ConnectionArnSchema.infer

export const NameSchema = type('string')
  .and(/^\S[\w.-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Name = typeof NameSchema.infer

export const OwnerSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Owner = typeof OwnerSchema.infer

export const ProviderTypeSchema = type(
  "'CodeCommit' | 'GitHub' | 'Bitbucket' | 'GitHubEnterpriseServer' | 'S3Bucket'",
)

export type ProviderType = typeof ProviderTypeSchema.infer

export const RepositoryAssociationStateSchema = type(
  "'Associated' | 'Associating' | 'Failed' | 'Disassociating' | 'Disassociated'",
)

export type RepositoryAssociationState = typeof RepositoryAssociationStateSchema.infer

export const StateReasonSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StateReason = typeof StateReasonSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStamp = typeof TimeStampSchema.infer

export const KMSKeyIdSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KMSKeyId = typeof KMSKeyIdSchema.infer

export const EncryptionOptionSchema = type("'AWS_OWNED_CMK' | 'CUSTOMER_MANAGED_CMK'")

export type EncryptionOption = typeof EncryptionOptionSchema.infer

export const KMSKeyDetailsSchema = type({
  'KMSKeyId?': type(KMSKeyIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
    ),
  ),
  'EncryptionOption?': type(EncryptionOptionSchema).and(
    type('unknown').describe(
      'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
    ),
  ),
}).describe(
  '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
)

export type KMSKeyDetails = typeof KMSKeyDetailsSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const SourceCodeArtifactsObjectKeySchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SourceCodeArtifactsObjectKey = typeof SourceCodeArtifactsObjectKeySchema.infer

export const BuildArtifactsObjectKeySchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type BuildArtifactsObjectKey = typeof BuildArtifactsObjectKeySchema.infer

export const CodeArtifactsSchema = type({
  SourceCodeArtifactsObjectKey: type(SourceCodeArtifactsObjectKeySchema).and(
    type('unknown').describe(
      'The S3 object key for a source code .zip file. This is required for all code reviews.',
    ),
  ),
  'BuildArtifactsObjectKey?': type(BuildArtifactsObjectKeySchema).and(
    type('unknown').describe(
      'The S3 object key for a build artifacts .zip file that contains .jar or .class files. This is required for a code review with security analysis. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/working-with-cicd.html">Create code reviews with GitHub Actions</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.',
    ),
  ),
}).describe(
  '<p>Code artifacts are source code artifacts and build artifacts used in a repository analysis or a pull request review.</p> <ul> <li> <p>Source code artifacts are source code files in a Git repository that are compressed into a .zip file.</p> </li> <li> <p>Build artifacts are .jar or .class files that are compressed in a .zip file.</p> </li> </ul>',
)

export type CodeArtifacts = typeof CodeArtifactsSchema.infer

export const S3RepositoryDetailsSchema = type({
  'BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
    ),
  ),
  'CodeArtifacts?': type(CodeArtifactsSchema).and(
    type('unknown').describe(
      'A <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object key for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
    ),
  ),
}).describe(
  'Specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object that contains the S3 object keys for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
)

export type S3RepositoryDetails = typeof S3RepositoryDetailsSchema.infer

export const RepositoryAssociationSchema = type({
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe('The ID of the repository association.'),
  ),
  'AssociationArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) identifying the repository association.',
    ),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
    ),
  ),
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the repository.')),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
    ),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe('The provider type of the repository association.'),
  ),
  'State?': type(RepositoryAssociationStateSchema).and(
    type('unknown').describe(
      '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
    ),
  ),
  'StateReason?': type(StateReasonSchema).and(
    type('unknown').describe(
      'A description of why the repository association is in the current state.',
    ),
  ),
  'LastUpdatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the repository association was last updated.',
    ),
  ),
  'CreatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the repository association was created.',
    ),
  ),
  'KMSKeyDetails?': type(KMSKeyDetailsSchema).and(
    type('unknown').describe(
      '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
    ),
  ),
  'S3RepositoryDetails?': S3RepositoryDetailsSchema,
}).describe(
  'Information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_DescribeRepositoryAssociation.html">DescribeRepositoryAssociation</a> operation returns a <code>RepositoryAssociation</code> object.',
)

export type RepositoryAssociation = typeof RepositoryAssociationSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const AssociateRepositoryResponseSchema = type({
  'RepositoryAssociation?': type(RepositoryAssociationSchema).and(
    type('unknown').describe('Information about the repository association.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
    ),
  ),
})

export type AssociateRepositoryResponse = typeof AssociateRepositoryResponseSchema.infer

export const CodeCommitRepositorySchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the Amazon Web Services CodeCommit repository. For more information, see <a href="https://docs.aws.amazon.com/codecommit/latest/APIReference/API_GetRepository.html#CodeCommit-GetRepository-request-repositoryName">repositoryName</a> in the <i>Amazon Web Services CodeCommit API Reference</i>.',
    ),
  ),
}).describe(
  'Information about an Amazon Web Services CodeCommit repository. The CodeCommit repository must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.',
)

export type CodeCommitRepository = typeof CodeCommitRepositorySchema.infer

export const ThirdPartySourceRepositorySchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe('The name of the third party source repository.'),
  ),
  ConnectionArn: type(ConnectionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
    ),
  ),
  Owner: type(OwnerSchema).and(
    type('unknown').describe(
      'The owner of the repository. For a GitHub, GitHub Enterprise, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, this can be the username or Amazon Web Services account ID ',
    ),
  ),
}).describe('Information about a third-party source repository connected to CodeGuru Reviewer.')

export type ThirdPartySourceRepository = typeof ThirdPartySourceRepositorySchema.infer

export const S3RepositorySchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe('The name of the repository in the S3 bucket.'),
  ),
  BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
    ),
  ),
}).describe('Information about a repository in an S3 bucket.')

export type S3Repository = typeof S3RepositorySchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const JobStateSchema = type("'Completed' | 'Pending' | 'Failed' | 'Deleting'")

export type JobState = typeof JobStateSchema.infer

export const TypeSchema = type("'PullRequest' | 'RepositoryAnalysis'")

export type Type = typeof TypeSchema.infer

export const PullRequestIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PullRequestId = typeof PullRequestIdSchema.infer

export const CommitIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CommitId = typeof CommitIdSchema.infer

export const CommitDiffSourceCodeTypeSchema = type({
  'SourceCommit?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The SHA of the source commit used to generate a commit diff. This field is required for a pull request code review.',
    ),
  ),
  'DestinationCommit?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The SHA of the destination commit used to generate a commit diff. This field is required for a pull request code review.',
    ),
  ),
  'MergeBaseCommit?': type(CommitIdSchema).and(
    type('unknown').describe('The SHA of the merge base of a commit.'),
  ),
}).describe(
  'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the commit diff for a pull request on an associated repository. The <code>SourceCommit</code> and <code>DestinationCommit</code> fields are required to do a pull request code review.',
)

export type CommitDiffSourceCodeType = typeof CommitDiffSourceCodeTypeSchema.infer

export const BranchNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type BranchName = typeof BranchNameSchema.infer

export const RepositoryHeadSourceCodeTypeSchema = type({
  BranchName: type(BranchNameSchema).and(
    type('unknown').describe(
      'The name of the branch in an associated repository. The <code>RepositoryHeadSourceCodeType</code> specifies the tip of this branch.',
    ),
  ),
}).describe(
  'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
)

export type RepositoryHeadSourceCodeType = typeof RepositoryHeadSourceCodeTypeSchema.infer

export const BranchDiffSourceCodeTypeSchema = type({
  SourceBranchName: type(BranchNameSchema).and(
    type('unknown').describe('The source branch for a diff in an associated repository.'),
  ),
  DestinationBranchName: type(BranchNameSchema).and(
    type('unknown').describe('The destination branch for a diff in an associated repository.'),
  ),
}).describe(
  'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a code diff between a source and destination branch in an associated repository.',
)

export type BranchDiffSourceCodeType = typeof BranchDiffSourceCodeTypeSchema.infer

export const S3BucketRepositorySchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the repository when the <code>ProviderType</code> is <code>S3Bucket</code>.',
    ),
  ),
  'Details?': type(S3RepositoryDetailsSchema).and(
    type('unknown').describe(
      'An <code>S3RepositoryDetails</code> object that specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object keys for a source code .zip file and for a build artifacts .zip file.',
    ),
  ),
}).describe(
  'Information about an associated repository in an S3 bucket. The associated repository contains a source code .zip file and a build artifacts .zip file that contains .jar or .class files.',
)

export type S3BucketRepository = typeof S3BucketRepositorySchema.infer

export const RequestIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RequestId = typeof RequestIdSchema.infer

export const RequesterSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type Requester = typeof RequesterSchema.infer

export const EventNameSchema = type('string')
  .and(/^[ \-A-Z_a-z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type EventName = typeof EventNameSchema.infer

export const EventStateSchema = type('string')
  .and(/^[ \-A-Z_a-z]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type EventState = typeof EventStateSchema.infer

export const EventInfoSchema = type({
  'Name?': type(EventNameSchema).and(
    type('unknown').describe(
      'The name of the event. The possible names are <code>pull_request</code>, <code>workflow_dispatch</code>, <code>schedule</code>, and <code>push</code> ',
    ),
  ),
  'State?': type(EventStateSchema).and(
    type('unknown').describe(
      'The state of an event. The state might be open, closed, or another state.',
    ),
  ),
}).describe(
  'Information about an event. The event might be a push, pull request, scheduled request, or another type of event.',
)

export type EventInfo = typeof EventInfoSchema.infer

export const VendorNameSchema = type("'GitHub' | 'GitLab' | 'NativeS3'")

export type VendorName = typeof VendorNameSchema.infer

export const RequestMetadataSchema = type({
  'RequestId?': type(RequestIdSchema).and(
    type('unknown').describe(
      'The ID of the request. This is required for a pull request code review.',
    ),
  ),
  'Requester?': type(RequesterSchema).and(
    type('unknown').describe(
      'An identifier, such as a name or account ID, that is associated with the requester. The <code>Requester</code> is used to capture the <code>author/actor</code> name of the event request.',
    ),
  ),
  'EventInfo?': type(EventInfoSchema).and(
    type('unknown').describe('Information about the event associated with a code review.'),
  ),
  'VendorName?': type(VendorNameSchema).and(
    type('unknown').describe(
      'The name of the repository vendor used to upload code to an S3 bucket for a CI/CD code review. For example, if code and artifacts are uploaded to an S3 bucket for a CI/CD code review by GitHub scripts from a GitHub repository, then the repository association\'s <code>ProviderType</code> is <code>S3Bucket</code> and the CI/CD repository vendor name is GitHub. For more information, see the definition for <code>ProviderType</code> in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a>.',
    ),
  ),
}).describe(
  'Metadata that is associated with a code review. This applies to both pull request and repository analysis code reviews.',
)

export type RequestMetadata = typeof RequestMetadataSchema.infer

export const SourceCodeTypeSchema = type({
  'CommitDiff?': type(CommitDiffSourceCodeTypeSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a commit diff created by a pull request on an associated repository.',
    ),
  ),
  'RepositoryHead?': RepositoryHeadSourceCodeTypeSchema,
  'BranchDiff?': type(BranchDiffSourceCodeTypeSchema).and(
    type('unknown').describe(
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a source branch name and a destination branch name in an associated repository.',
    ),
  ),
  'S3BucketRepository?': type(S3BucketRepositorySchema).and(
    type('unknown').describe(
      'Information about an associated repository in an S3 bucket that includes its name and an <code>S3RepositoryDetails</code> object. The <code>S3RepositoryDetails</code> object includes the name of an S3 bucket, an S3 key for a source code .zip file, and an S3 key for a build artifacts .zip file. <code>S3BucketRepository</code> is required in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> for <code>S3BucketRepository</code> based code reviews.',
    ),
  ),
  'RequestMetadata?': type(RequestMetadataSchema).and(
    type('unknown').describe(
      'Metadata that is associated with a code review. This applies to any type of code review supported by CodeGuru Reviewer. The <code>RequestMetadaa</code> field captures any event metadata. For example, it might capture metadata associated with an event trigger, such as a push or a pull request.',
    ),
  ),
}).describe('Specifies the source code that is analyzed in a code review.')

export type SourceCodeType = typeof SourceCodeTypeSchema.infer

export const AssociationArnSchema = type('string')
  .and(
    /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type AssociationArn = typeof AssociationArnSchema.infer

export const LinesOfCodeCountSchema = type('number.integer')

export type LinesOfCodeCount = typeof LinesOfCodeCountSchema.infer

export const FindingsCountSchema = type('number.integer')

export type FindingsCount = typeof FindingsCountSchema.infer

export const MetricsSchema = type({
  'MeteredLinesOfCodeCount?': type(LinesOfCodeCountSchema).and(
    type('unknown').describe(
      ' <code>MeteredLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened. This does not include non-code lines such as comments and blank lines.',
    ),
  ),
  'SuppressedLinesOfCodeCount?': type(LinesOfCodeCountSchema).and(
    type('unknown').describe(
      ' <code>SuppressedLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened that CodeGuru Reviewer did not analyze. The lines suppressed in the analysis is based on the <code>excludeFiles</code> variable in the <code>aws-codeguru-reviewer.yml</code> file. This number does not include non-code lines such as comments and blank lines. ',
    ),
  ),
  'FindingsCount?': type(FindingsCountSchema).and(
    type('unknown').describe('Total number of recommendations found in the code review.'),
  ),
}).describe('Information about the statistics from the code review.')

export type Metrics = typeof MetricsSchema.infer

export const AnalysisTypeSchema = type("'Security' | 'CodeQuality'")

export type AnalysisType = typeof AnalysisTypeSchema.infer

export const AnalysisTypesSchema = type(AnalysisTypeSchema).array()

export type AnalysisTypes = typeof AnalysisTypesSchema.infer

export const ConfigFileStateSchema = type("'Present' | 'Absent' | 'PresentWithErrors'")

export type ConfigFileState = typeof ConfigFileStateSchema.infer

export const CodeReviewSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the code review.')),
  'CodeReviewArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
    ),
  ),
  'RepositoryName?': type(NameSchema).and(type('unknown').describe('The name of the repository.')),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
    ),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe(
      'The type of repository that contains the reviewed code (for example, GitHub or Bitbucket).',
    ),
  ),
  'State?': type(JobStateSchema).and(
    type('unknown').describe(
      '<p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
    ),
  ),
  'StateReason?': type(StateReasonSchema).and(
    type('unknown').describe('The reason for the state of the code review.'),
  ),
  'CreatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the code review was created.',
    ),
  ),
  'LastUpdatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the code review was last updated.',
    ),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of code review.')),
  'PullRequestId?': type(PullRequestIdSchema).and(
    type('unknown').describe('The pull request ID for the code review.'),
  ),
  'SourceCodeType?': type(SourceCodeTypeSchema).and(
    type('unknown').describe('The type of the source code for the code review.'),
  ),
  'AssociationArn?': type(AssociationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> that contains the reviewed source code. You can retrieve associated repository ARNs by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
    ),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe('The statistics from the code review.'),
  ),
  'AnalysisTypes?': type(AnalysisTypesSchema).and(
    type('unknown').describe(
      'The types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
    ),
  ),
  'ConfigFileState?': type(ConfigFileStateSchema).and(
    type('unknown').describe(
      "The state of the <code>aws-codeguru-reviewer.yml</code> configuration file that allows the configuration of the CodeGuru Reviewer analysis. The file either exists, doesn't exist, or exists with errors at the root directory of your repository.",
    ),
  ),
}).describe(
  'Information about a code review. A code review belongs to the associated repository that contains the reviewed code.',
)

export type CodeReview = typeof CodeReviewSchema.infer

export const CreateCodeReviewResponseSchema = type({ 'CodeReview?': CodeReviewSchema })

export type CreateCodeReviewResponse = typeof CreateCodeReviewResponseSchema.infer

export const RepositoryAnalysisSchema = type({
  'RepositoryHead?': type(RepositoryHeadSourceCodeTypeSchema).and(
    type('unknown').describe(
      'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
    ),
  ),
  'SourceCodeType?': SourceCodeTypeSchema,
}).describe(
  'A code review type that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN when you call <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
)

export type RepositoryAnalysis = typeof RepositoryAnalysisSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DescribeCodeReviewResponseSchema = type({
  'CodeReview?': type(CodeReviewSchema).and(
    type('unknown').describe('Information about the code review.'),
  ),
})

export type DescribeCodeReviewResponse = typeof DescribeCodeReviewResponseSchema.infer

export const RecommendationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RecommendationId = typeof RecommendationIdSchema.infer

export const ReactionSchema = type("'ThumbsUp' | 'ThumbsDown'")

export type Reaction = typeof ReactionSchema.infer

export const ReactionsSchema = type(type(ReactionSchema).array()).and(type('0 <= unknown[] <= 1'))

export type Reactions = typeof ReactionsSchema.infer

export const UserIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UserId = typeof UserIdSchema.infer

export const RecommendationFeedbackSchema = type({
  'CodeReviewArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
    ),
  ),
  'RecommendationId?': type(RecommendationIdSchema).and(
    type('unknown').describe(
      'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
    ),
  ),
  'Reactions?': type(ReactionsSchema).and(
    type('unknown').describe(
      'List for storing reactions. Reactions are utf-8 text code for emojis. You can send an empty list to clear off all your feedback.',
    ),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the user that made the API call.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
    ),
  ),
  'CreatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe('The time at which the feedback was created.'),
  ),
  'LastUpdatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe('The time at which the feedback was last updated.'),
  ),
}).describe('Information about the recommendation feedback.')

export type RecommendationFeedback = typeof RecommendationFeedbackSchema.infer

export const DescribeRecommendationFeedbackResponseSchema = type({
  'RecommendationFeedback?': type(RecommendationFeedbackSchema).and(
    type('unknown').describe('The recommendation feedback given by the user.'),
  ),
})

export type DescribeRecommendationFeedbackResponse =
  typeof DescribeRecommendationFeedbackResponseSchema.infer

export const DescribeRepositoryAssociationResponseSchema = type({
  'RepositoryAssociation?': type(RepositoryAssociationSchema).and(
    type('unknown').describe('Information about the repository association.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
    ),
  ),
})

export type DescribeRepositoryAssociationResponse =
  typeof DescribeRepositoryAssociationResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const DisassociateRepositoryResponseSchema = type({
  'RepositoryAssociation?': type(RepositoryAssociationSchema).and(
    type('unknown').describe('Information about the disassociated repository.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
    ),
  ),
})

export type DisassociateRepositoryResponse = typeof DisassociateRepositoryResponseSchema.infer

export const MetricsSummarySchema = type({
  'MeteredLinesOfCodeCount?': type(LinesOfCodeCountSchema).and(
    type('unknown').describe(
      'Lines of code metered in the code review. For the initial code review pull request and all subsequent revisions, this includes all lines of code in the files added to the pull request. In subsequent revisions, for files that already existed in the pull request, this includes only the changed lines of code. In both cases, this does not include non-code lines such as comments and import statements. For example, if you submit a pull request containing 5 files, each with 500 lines of code, and in a subsequent revision you added a new file with 200 lines of code, and also modified a total of 25 lines across the initial 5 files, <code>MeteredLinesOfCodeCount</code> includes the first 5 files (5 * 500 = 2,500 lines), the new file (200 lines) and the 25 changed lines of code for a total of 2,725 lines of code.',
    ),
  ),
  'SuppressedLinesOfCodeCount?': type(LinesOfCodeCountSchema).and(
    type('unknown').describe(
      'Lines of code suppressed in the code review based on the <code>excludeFiles</code> element in the <code>aws-codeguru-reviewer.yml</code> file. For full repository analyses, this number includes all lines of code in the files that are suppressed. For pull requests, this number only includes the <i>changed</i> lines of code that are suppressed. In both cases, this number does not include non-code lines such as comments and import statements. For example, if you initiate a full repository analysis on a repository containing 5 files, each file with 100 lines of code, and 2 files are listed as excluded in the <code>aws-codeguru-reviewer.yml</code> file, then <code>SuppressedLinesOfCodeCount</code> returns 200 (2 * 100) as the total number of lines of code suppressed. However, if you submit a pull request for the same repository, then <code>SuppressedLinesOfCodeCount</code> only includes the lines in the 2 files that changed. If only 1 of the 2 files changed in the pull request, then <code>SuppressedLinesOfCodeCount</code> returns 100 (1 * 100) as the total number of lines of code suppressed.',
    ),
  ),
  'FindingsCount?': type(FindingsCountSchema).and(
    type('unknown').describe('Total number of recommendations found in the code review.'),
  ),
}).describe('Information about metrics summaries.')

export type MetricsSummary = typeof MetricsSummarySchema.infer

export const CodeReviewSummarySchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the code review.')),
  'CodeReviewArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
    ),
  ),
  'RepositoryName?': type(NameSchema).and(type('unknown').describe('The name of the repository.')),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
    ),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe('The provider type of the repository association.'),
  ),
  'State?': type(JobStateSchema).and(
    type('unknown').describe(
      '<p>The state of the code review.</p> <p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
    ),
  ),
  'CreatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the code review was created.',
    ),
  ),
  'LastUpdatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, when the code review was last updated.',
    ),
  ),
  'Type?': type(TypeSchema).and(type('unknown').describe('The type of the code review.')),
  'PullRequestId?': type(PullRequestIdSchema).and(
    type('unknown').describe('The pull request ID for the code review.'),
  ),
  'MetricsSummary?': type(MetricsSummarySchema).and(
    type('unknown').describe('The statistics from the code review.'),
  ),
  'SourceCodeType?': SourceCodeTypeSchema,
}).describe('Information about the summary of the code review.')

export type CodeReviewSummary = typeof CodeReviewSummarySchema.infer

export const CodeReviewSummariesSchema = type(CodeReviewSummarySchema).array()

export type CodeReviewSummaries = typeof CodeReviewSummariesSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListCodeReviewsResponseSchema = type({
  'CodeReviewSummaries?': type(CodeReviewSummariesSchema).and(
    type('unknown').describe('A list of code reviews that meet the criteria of the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListCodeReviewsResponse = typeof ListCodeReviewsResponseSchema.infer

export const RecommendationFeedbackSummarySchema = type({
  'RecommendationId?': type(RecommendationIdSchema).and(
    type('unknown').describe(
      'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
    ),
  ),
  'Reactions?': type(ReactionsSchema).and(
    type('unknown').describe(
      'List for storing reactions. Reactions are utf-8 text code for emojis.',
    ),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the user that gave the feedback.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
    ),
  ),
}).describe('Information about recommendation feedback summaries.')

export type RecommendationFeedbackSummary = typeof RecommendationFeedbackSummarySchema.infer

export const RecommendationFeedbackSummariesSchema = type(
  RecommendationFeedbackSummarySchema,
).array()

export type RecommendationFeedbackSummaries = typeof RecommendationFeedbackSummariesSchema.infer

export const ListRecommendationFeedbackResponseSchema = type({
  'RecommendationFeedbackSummaries?': type(RecommendationFeedbackSummariesSchema).and(
    type('unknown').describe(
      'Recommendation feedback summaries corresponding to the code review ARN.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.',
    ),
  ),
})

export type ListRecommendationFeedbackResponse =
  typeof ListRecommendationFeedbackResponseSchema.infer

export const FilePathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FilePath = typeof FilePathSchema.infer

export const LineNumberSchema = type('number.integer')

export type LineNumber = typeof LineNumberSchema.infer

export const TextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type Text = typeof TextSchema.infer

export const RecommendationCategorySchema = type(
  "'AWSBestPractices' | 'AWSCloudFormationIssues' | 'DuplicateCode' | 'CodeMaintenanceIssues' | 'ConcurrencyIssues' | 'InputValidations' | 'PythonBestPractices' | 'JavaBestPractices' | 'ResourceLeaks' | 'SecurityIssues' | 'CodeInconsistencies'",
)

export type RecommendationCategory = typeof RecommendationCategorySchema.infer

export const RuleIdSchema = type('string')
  .and(/^\S+\/[a-zA-Z0-9-]+@v\d+\.\d+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RuleId = typeof RuleIdSchema.infer

export const RuleNameSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RuleName = typeof RuleNameSchema.infer

export const ShortDescriptionSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ShortDescription = typeof ShortDescriptionSchema.infer

export const LongDescriptionSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type LongDescription = typeof LongDescriptionSchema.infer

export const RuleTagSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type RuleTag = typeof RuleTagSchema.infer

export const RuleTagsSchema = type(type(RuleTagSchema).array()).and(type('1 <= unknown[] <= 20'))

export type RuleTags = typeof RuleTagsSchema.infer

export const RuleMetadataSchema = type({
  'RuleId?': type(RuleIdSchema).and(type('unknown').describe('The ID of the rule.')),
  'RuleName?': type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'ShortDescription?': type(ShortDescriptionSchema).and(
    type('unknown').describe('A short description of the rule.'),
  ),
  'LongDescription?': type(LongDescriptionSchema).and(
    type('unknown').describe('A long description of the rule.'),
  ),
  'RuleTags?': type(RuleTagsSchema).and(
    type('unknown').describe('Tags that are associated with the rule.'),
  ),
}).describe(
  "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
)

export type RuleMetadata = typeof RuleMetadataSchema.infer

export const SeveritySchema = type("'Info' | 'Low' | 'Medium' | 'High' | 'Critical'")

export type Severity = typeof SeveritySchema.infer

export const RecommendationSummarySchema = type({
  'FilePath?': type(FilePathSchema).and(
    type('unknown').describe('Name of the file on which a recommendation is provided.'),
  ),
  'RecommendationId?': type(RecommendationIdSchema).and(
    type('unknown').describe(
      'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
    ),
  ),
  'StartLine?': type(LineNumberSchema).and(
    type('unknown').describe(
      'Start line from where the recommendation is applicable in the source commit or source branch.',
    ),
  ),
  'EndLine?': type(LineNumberSchema).and(
    type('unknown').describe(
      'Last line where the recommendation is applicable in the source commit or source branch. For a single line comment the start line and end line values are the same.',
    ),
  ),
  'Description?': type(TextSchema).and(
    type('unknown').describe(
      'A description of the recommendation generated by CodeGuru Reviewer for the lines of code between the start line and the end line.',
    ),
  ),
  'RecommendationCategory?': type(RecommendationCategorySchema).and(
    type('unknown').describe('The type of a recommendation.'),
  ),
  'RuleMetadata?': type(RuleMetadataSchema).and(
    type('unknown').describe(
      "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
    ),
  ),
  'Severity?': type(SeveritySchema).and(
    type('unknown').describe(
      'The severity of the issue in the code that generated this recommendation.',
    ),
  ),
}).describe('Information about recommendations.')

export type RecommendationSummary = typeof RecommendationSummarySchema.infer

export const RecommendationSummariesSchema = type(RecommendationSummarySchema).array()

export type RecommendationSummaries = typeof RecommendationSummariesSchema.infer

export const ListRecommendationsResponseSchema = type({
  'RecommendationSummaries?': type(RecommendationSummariesSchema).and(
    type('unknown').describe('List of recommendations for the requested code review.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type ListRecommendationsResponse = typeof ListRecommendationsResponseSchema.infer

export const RepositoryAssociationSummarySchema = type({
  'AssociationArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
    ),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
    ),
  ),
  'LastUpdatedTimeStamp?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The time, in milliseconds since the epoch, since the repository association was last updated.',
    ),
  ),
  'AssociationId?': type(AssociationIdSchema).and(
    type('unknown').describe('The repository association ID.'),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe('The name of the repository association.'),
  ),
  'Owner?': type(OwnerSchema).and(
    type('unknown').describe(
      'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
    ),
  ),
  'ProviderType?': type(ProviderTypeSchema).and(
    type('unknown').describe('The provider type of the repository association.'),
  ),
  'State?': type(RepositoryAssociationStateSchema).and(
    type('unknown').describe(
      '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Summary information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a> operation returns a list of <code>RepositoryAssociationSummary</code> objects.',
)

export type RepositoryAssociationSummary = typeof RepositoryAssociationSummarySchema.infer

export const RepositoryAssociationSummariesSchema = type(RepositoryAssociationSummarySchema).array()

export type RepositoryAssociationSummaries = typeof RepositoryAssociationSummariesSchema.infer

export const ListRepositoryAssociationsResponseSchema = type({
  'RepositoryAssociationSummaries?': type(RepositoryAssociationSummariesSchema).and(
    type('unknown').describe(
      'A list of repository associations that meet the criteria of the request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListRecommendations</code> request. When the results of a <code>ListRecommendations</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
})

export type ListRepositoryAssociationsResponse =
  typeof ListRepositoryAssociationsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutRecommendationFeedbackResponseSchema = type({})

export type PutRecommendationFeedbackResponse = typeof PutRecommendationFeedbackResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const RepositorySchema = type({
  'CodeCommit?': type(CodeCommitRepositorySchema).and(
    type('unknown').describe('Information about an Amazon Web Services CodeCommit repository.'),
  ),
  'Bitbucket?': type(ThirdPartySourceRepositorySchema).and(
    type('unknown').describe(' Information about a Bitbucket repository. '),
  ),
  'GitHubEnterpriseServer?': type(ThirdPartySourceRepositorySchema).and(
    type('unknown').describe('Information about a GitHub Enterprise Server repository.'),
  ),
  'S3Bucket?': S3RepositorySchema,
}).describe(
  'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
)

export type Repository = typeof RepositorySchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^[\w-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const AssociateRepositoryRequestSchema = type({
  Repository: type(RepositorySchema).and(type('unknown').describe('The repository to associate.')),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
    ),
  ),
  'KMSKeyDetails?': type(KMSKeyDetailsSchema).and(
    type('unknown').describe(
      '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
    ),
  ),
})

export type AssociateRepositoryRequest = typeof AssociateRepositoryRequestSchema.infer

export const CodeReviewNameSchema = type('string')
  .and(/[a-zA-Z0-9-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type CodeReviewName = typeof CodeReviewNameSchema.infer

export const CodeReviewTypeSchema = type({
  RepositoryAnalysis: type(RepositoryAnalysisSchema).and(
    type('unknown').describe(
      'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
    ),
  ),
  'AnalysisTypes?': type(AnalysisTypesSchema).and(
    type('unknown').describe(
      'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
    ),
  ),
}).describe(
  '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
)

export type CodeReviewType = typeof CodeReviewTypeSchema.infer

export const CreateCodeReviewRequestSchema = type({
  Name: type(CodeReviewNameSchema).and(
    type('unknown').describe(
      'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
    ),
  ),
  RepositoryAssociationArn: type(AssociationArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
    ),
  ),
  Type: type(CodeReviewTypeSchema).and(
    type('unknown').describe(
      'The type of code review to create. This is specified using a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReviewType.html">CodeReviewType</a> object. You can create a code review only of type <code>RepositoryAnalysis</code>.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
    ),
  ),
})

export type CreateCodeReviewRequest = typeof CreateCodeReviewRequestSchema.infer

export const DescribeCodeReviewRequestSchema = type({})

export type DescribeCodeReviewRequest = typeof DescribeCodeReviewRequestSchema.infer

export const DescribeRecommendationFeedbackRequestSchema = type({})

export type DescribeRecommendationFeedbackRequest =
  typeof DescribeRecommendationFeedbackRequestSchema.infer

export const DescribeRepositoryAssociationRequestSchema = type({})

export type DescribeRepositoryAssociationRequest =
  typeof DescribeRepositoryAssociationRequestSchema.infer

export const DisassociateRepositoryRequestSchema = type({})

export type DisassociateRepositoryRequest = typeof DisassociateRepositoryRequestSchema.infer

export const JobStatesSchema = type(type(JobStateSchema).array()).and(type('1 <= unknown[] <= 3'))

export type JobStates = typeof JobStatesSchema.infer

export const ListCodeReviewsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListCodeReviewsMaxResults = typeof ListCodeReviewsMaxResultsSchema.infer

export const ProviderTypesSchema = type(type(ProviderTypeSchema).array()).and(
  type('1 <= unknown[] <= 3'),
)

export type ProviderTypes = typeof ProviderTypesSchema.infer

export const RepositoryNamesSchema = type(type(NameSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RepositoryNames = typeof RepositoryNamesSchema.infer

export const ListCodeReviewsRequestSchema = type({})

export type ListCodeReviewsRequest = typeof ListCodeReviewsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const UserIdsSchema = type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100'))

export type UserIds = typeof UserIdsSchema.infer

export const RecommendationIdsSchema = type(type(RecommendationIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type RecommendationIds = typeof RecommendationIdsSchema.infer

export const ListRecommendationFeedbackRequestSchema = type({})

export type ListRecommendationFeedbackRequest = typeof ListRecommendationFeedbackRequestSchema.infer

export const ListRecommendationsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 300',
)

export type ListRecommendationsMaxResults = typeof ListRecommendationsMaxResultsSchema.infer

export const ListRecommendationsRequestSchema = type({})

export type ListRecommendationsRequest = typeof ListRecommendationsRequestSchema.infer

export const RepositoryAssociationStatesSchema = type(
  type(RepositoryAssociationStateSchema).array(),
).and(type('1 <= unknown[] <= 5'))

export type RepositoryAssociationStates = typeof RepositoryAssociationStatesSchema.infer

export const NamesSchema = type(type(NameSchema).array()).and(type('1 <= unknown[] <= 3'))

export type Names = typeof NamesSchema.infer

export const OwnersSchema = type(type(OwnerSchema).array()).and(type('1 <= unknown[] <= 3'))

export type Owners = typeof OwnersSchema.infer

export const ListRepositoryAssociationsRequestSchema = type({})

export type ListRepositoryAssociationsRequest = typeof ListRepositoryAssociationsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutRecommendationFeedbackRequestSchema = type({
  CodeReviewArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
    ),
  ),
  RecommendationId: type(RecommendationIdSchema).and(
    type('unknown').describe(
      'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
    ),
  ),
  Reactions: type(ReactionsSchema).and(
    type('unknown').describe(
      'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
    ),
  ),
})

export type PutRecommendationFeedbackRequest = typeof PutRecommendationFeedbackRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const getAssociationsHandler = defineHandler({
  query: {
    '~standard': type({
      'ProviderType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ProviderTypeSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'State?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RepositoryAssociationStateSchema).array()).and(type('1 <= unknown[] <= 5')),
      ),
      'Name?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NameSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'Owner?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(OwnerSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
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
  response: { '~standard': ListRepositoryAssociationsResponseSchema['~standard'] },
})

export const postAssociationsHandler = defineHandler({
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
      Repository: type({
        'CodeCommit?': type(CodeCommitRepositorySchema).and(
          type('unknown').describe(
            'Information about an Amazon Web Services CodeCommit repository.',
          ),
        ),
        'Bitbucket?': type(ThirdPartySourceRepositorySchema).and(
          type('unknown').describe(' Information about a Bitbucket repository. '),
        ),
        'GitHubEnterpriseServer?': type(ThirdPartySourceRepositorySchema).and(
          type('unknown').describe('Information about a GitHub Enterprise Server repository.'),
        ),
        'S3Bucket?': S3RepositorySchema,
      }).describe(
        'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
      ),
      'KMSKeyDetails?': type({
        'KMSKeyId?': type(KMSKeyIdSchema).and(
          type('unknown').describe(
            'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
          ),
        ),
        'EncryptionOption?': type(EncryptionOptionSchema).and(
          type('unknown').describe(
            'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
          ),
        ),
      }).describe(
        '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateRepositoryResponseSchema['~standard'] },
})

export const getAssociationsAssociationArnHandler = defineHandler({
  param: {
    '~standard': type({
      AssociationArn: type('string')
        .and(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  response: { '~standard': DescribeRepositoryAssociationResponseSchema['~standard'] },
})

export const deleteAssociationsAssociationArnHandler = defineHandler({
  param: {
    '~standard': type({
      AssociationArn: type('string')
        .and(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  response: { '~standard': DisassociateRepositoryResponseSchema['~standard'] },
})

export const postCodereviewsHandler = defineHandler({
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
        .and(/[a-zA-Z0-9-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
        ),
      RepositoryAssociationArn: type('string')
        .and(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
        ),
      Type: type({
        'RepositoryAnalysis?': type(RepositoryAnalysisSchema).and(
          type('unknown').describe(
            'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
          ),
        ),
        'AnalysisTypes?': type(AnalysisTypesSchema).and(
          type('unknown').describe(
            'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
          ),
        ),
      }).describe(
        '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
      ),
      'ClientRequestToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateCodeReviewResponseSchema['~standard'] },
})

export const getCodereviewsCodeReviewArnHandler = defineHandler({
  param: {
    '~standard': type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
  response: { '~standard': DescribeCodeReviewResponseSchema['~standard'] },
})

export const getCodereviewsCodeReviewArnRecommendationsHandler = defineHandler({
  param: {
    '~standard': type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 300'),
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
  response: { '~standard': ListRecommendationsResponseSchema['~standard'] },
})

export const getFeedbackCodeReviewArnRecommendationIdHandler = defineHandler({
  param: {
    '~standard': type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      RecommendationId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'UserId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': DescribeRecommendationFeedbackResponseSchema['~standard'] },
})

export const getFeedbackCodeReviewArnRecommendationFeedbackHandler = defineHandler({
  param: {
    '~standard': type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'UserIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'RecommendationIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RecommendationIdSchema).array()).and(type('1 <= unknown[] <= 100')),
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
  response: { '~standard': ListRecommendationFeedbackResponseSchema['~standard'] },
})

export const putFeedbackHandler = defineHandler({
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
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        ),
      RecommendationId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
        ),
      Reactions: type(type(ReactionSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutRecommendationFeedbackResponseSchema['~standard'] },
})

export const getCodereviewsTypeHandler = defineHandler({
  query: {
    '~standard': type({
      'ProviderTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ProviderTypeSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'States?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(JobStateSchema).array()).and(type('1 <= unknown[] <= 3')),
      ),
      'RepositoryNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NameSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      Type: "'PullRequest' | 'RepositoryAnalysis'",
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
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
  response: { '~standard': ListCodeReviewsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
        '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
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
          /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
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
