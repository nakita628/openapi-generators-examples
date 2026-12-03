import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociationIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'AssociationId' }),
)

export type AssociationId = v.InferOutput<typeof AssociationIdSchema>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(1600),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ConnectionArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ConnectionArn' }),
)

export type ConnectionArn = v.InferOutput<typeof ConnectionArnSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S[\w.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const OwnerSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Owner' }),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const ProviderTypeSchema = v.pipe(
  v.picklist(['CodeCommit', 'GitHub', 'Bitbucket', 'GitHubEnterpriseServer', 'S3Bucket']),
  v.metadata({ ref: 'ProviderType' }),
)

export type ProviderType = v.InferOutput<typeof ProviderTypeSchema>

export const RepositoryAssociationStateSchema = v.pipe(
  v.picklist(['Associated', 'Associating', 'Failed', 'Disassociating', 'Disassociated']),
  v.metadata({ ref: 'RepositoryAssociationState' }),
)

export type RepositoryAssociationState = v.InferOutput<typeof RepositoryAssociationStateSchema>

export const StateReasonSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'StateReason' }),
)

export type StateReason = v.InferOutput<typeof StateReasonSchema>

export const TimeStampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimeStamp' }),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const KMSKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KMSKeyId' }),
)

export type KMSKeyId = v.InferOutput<typeof KMSKeyIdSchema>

export const EncryptionOptionSchema = v.pipe(
  v.picklist(['AWS_OWNED_CMK', 'CUSTOMER_MANAGED_CMK']),
  v.metadata({ ref: 'EncryptionOption' }),
)

export type EncryptionOption = v.InferOutput<typeof EncryptionOptionSchema>

export const KMSKeyDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KMSKeyId: v.intersect([
          KMSKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
            ),
          ),
        ]),
        EncryptionOption: v.intersect([
          EncryptionOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'KMSKeyDetails' }),
)

export type KMSKeyDetails = v.InferOutput<typeof KMSKeyDetailsSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const SourceCodeArtifactsObjectKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'SourceCodeArtifactsObjectKey' }),
)

export type SourceCodeArtifactsObjectKey = v.InferOutput<typeof SourceCodeArtifactsObjectKeySchema>

export const BuildArtifactsObjectKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'BuildArtifactsObjectKey' }),
)

export type BuildArtifactsObjectKey = v.InferOutput<typeof BuildArtifactsObjectKeySchema>

export const CodeArtifactsSchema = v.pipe(
  v.pipe(
    v.object({
      SourceCodeArtifactsObjectKey: v.intersect([
        SourceCodeArtifactsObjectKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 object key for a source code .zip file. This is required for all code reviews.',
          ),
        ),
      ]),
      BuildArtifactsObjectKey: v.optional(
        v.intersect([
          BuildArtifactsObjectKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 object key for a build artifacts .zip file that contains .jar or .class files. This is required for a code review with security analysis. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/working-with-cicd.html">Create code reviews with GitHub Actions</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Code artifacts are source code artifacts and build artifacts used in a repository analysis or a pull request review.</p> <ul> <li> <p>Source code artifacts are source code files in a Git repository that are compressed into a .zip file.</p> </li> <li> <p>Build artifacts are .jar or .class files that are compressed in a .zip file.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'CodeArtifacts' }),
)

export type CodeArtifacts = v.InferOutput<typeof CodeArtifactsSchema>

export const S3RepositoryDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketName: v.intersect([
          S3BucketNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
            ),
          ),
        ]),
        CodeArtifacts: v.intersect([
          CodeArtifactsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object key for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object that contains the S3 object keys for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
    ),
  ),
  v.metadata({ ref: 'S3RepositoryDetails' }),
)

export type S3RepositoryDetails = v.InferOutput<typeof S3RepositoryDetailsSchema>

export const RepositoryAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociationId: v.intersect([
          AssociationIdSchema,
          v.pipe(v.any(), v.description('The ID of the repository association.')),
        ]),
        AssociationArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) identifying the repository association.'),
          ),
        ]),
        ConnectionArn: v.intersect([
          ConnectionArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
            ),
          ),
        ]),
        Name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the repository.')),
        ]),
        Owner: v.intersect([
          OwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
            ),
          ),
        ]),
        ProviderType: v.intersect([
          ProviderTypeSchema,
          v.pipe(v.any(), v.description('The provider type of the repository association.')),
        ]),
        State: v.intersect([
          RepositoryAssociationStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
            ),
          ),
        ]),
        StateReason: v.intersect([
          StateReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of why the repository association is in the current state.',
            ),
          ),
        ]),
        LastUpdatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the repository association was last updated.',
            ),
          ),
        ]),
        CreatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the repository association was created.',
            ),
          ),
        ]),
        KMSKeyDetails: v.intersect([
          KMSKeyDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
            ),
          ),
        ]),
        S3RepositoryDetails: S3RepositoryDetailsSchema,
      }),
    ),
    v.description(
      'Information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_DescribeRepositoryAssociation.html">DescribeRepositoryAssociation</a> operation returns a <code>RepositoryAssociation</code> object.',
    ),
  ),
  v.metadata({ ref: 'RepositoryAssociation' }),
)

export type RepositoryAssociation = v.InferOutput<typeof RepositoryAssociationSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const AssociateRepositoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      RepositoryAssociation: v.intersect([
        RepositoryAssociationSchema,
        v.pipe(v.any(), v.description('Information about the repository association.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateRepositoryResponse' }),
)

export type AssociateRepositoryResponse = v.InferOutput<typeof AssociateRepositoryResponseSchema>

export const CodeCommitRepositorySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Web Services CodeCommit repository. For more information, see <a href="https://docs.aws.amazon.com/codecommit/latest/APIReference/API_GetRepository.html#CodeCommit-GetRepository-request-repositoryName">repositoryName</a> in the <i>Amazon Web Services CodeCommit API Reference</i>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Information about an Amazon Web Services CodeCommit repository. The CodeCommit repository must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.',
    ),
  ),
  v.metadata({ ref: 'CodeCommitRepository' }),
)

export type CodeCommitRepository = v.InferOutput<typeof CodeCommitRepositorySchema>

export const ThirdPartySourceRepositorySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the third party source repository.')),
      ]),
      ConnectionArn: v.intersect([
        ConnectionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
          ),
        ),
      ]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The owner of the repository. For a GitHub, GitHub Enterprise, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, this can be the username or Amazon Web Services account ID ',
          ),
        ),
      ]),
    }),
    v.description(
      'Information about a third-party source repository connected to CodeGuru Reviewer.',
    ),
  ),
  v.metadata({ ref: 'ThirdPartySourceRepository' }),
)

export type ThirdPartySourceRepository = v.InferOutput<typeof ThirdPartySourceRepositorySchema>

export const S3RepositorySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the repository in the S3 bucket.')),
      ]),
      BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
          ),
        ),
      ]),
    }),
    v.description('Information about a repository in an S3 bucket.'),
  ),
  v.metadata({ ref: 'S3Repository' }),
)

export type S3Repository = v.InferOutput<typeof S3RepositorySchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const JobStateSchema = v.pipe(
  v.picklist(['Completed', 'Pending', 'Failed', 'Deleting']),
  v.metadata({ ref: 'JobState' }),
)

export type JobState = v.InferOutput<typeof JobStateSchema>

export const TypeSchema = v.pipe(
  v.picklist(['PullRequest', 'RepositoryAnalysis']),
  v.metadata({ ref: 'Type' }),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const PullRequestIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'PullRequestId' }),
)

export type PullRequestId = v.InferOutput<typeof PullRequestIdSchema>

export const CommitIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(64)),
  v.metadata({ ref: 'CommitId' }),
)

export type CommitId = v.InferOutput<typeof CommitIdSchema>

export const CommitDiffSourceCodeTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SourceCommit: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The SHA of the source commit used to generate a commit diff. This field is required for a pull request code review.',
            ),
          ),
        ]),
        DestinationCommit: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The SHA of the destination commit used to generate a commit diff. This field is required for a pull request code review.',
            ),
          ),
        ]),
        MergeBaseCommit: v.intersect([
          CommitIdSchema,
          v.pipe(v.any(), v.description('The SHA of the merge base of a commit.')),
        ]),
      }),
    ),
    v.description(
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the commit diff for a pull request on an associated repository. The <code>SourceCommit</code> and <code>DestinationCommit</code> fields are required to do a pull request code review.',
    ),
  ),
  v.metadata({ ref: 'CommitDiffSourceCodeType' }),
)

export type CommitDiffSourceCodeType = v.InferOutput<typeof CommitDiffSourceCodeTypeSchema>

export const BranchNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'BranchName' }),
)

export type BranchName = v.InferOutput<typeof BranchNameSchema>

export const RepositoryHeadSourceCodeTypeSchema = v.pipe(
  v.pipe(
    v.object({
      BranchName: v.intersect([
        BranchNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the branch in an associated repository. The <code>RepositoryHeadSourceCodeType</code> specifies the tip of this branch.',
          ),
        ),
      ]),
    }),
    v.description(
      'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
    ),
  ),
  v.metadata({ ref: 'RepositoryHeadSourceCodeType' }),
)

export type RepositoryHeadSourceCodeType = v.InferOutput<typeof RepositoryHeadSourceCodeTypeSchema>

export const BranchDiffSourceCodeTypeSchema = v.pipe(
  v.pipe(
    v.object({
      SourceBranchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The source branch for a diff in an associated repository.')),
      ]),
      DestinationBranchName: v.intersect([
        BranchNameSchema,
        v.pipe(
          v.any(),
          v.description('The destination branch for a diff in an associated repository.'),
        ),
      ]),
    }),
    v.description(
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a code diff between a source and destination branch in an associated repository.',
    ),
  ),
  v.metadata({ ref: 'BranchDiffSourceCodeType' }),
)

export type BranchDiffSourceCodeType = v.InferOutput<typeof BranchDiffSourceCodeTypeSchema>

export const S3BucketRepositorySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository when the <code>ProviderType</code> is <code>S3Bucket</code>.',
          ),
        ),
      ]),
      Details: v.optional(
        v.intersect([
          S3RepositoryDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An <code>S3RepositoryDetails</code> object that specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object keys for a source code .zip file and for a build artifacts .zip file.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Information about an associated repository in an S3 bucket. The associated repository contains a source code .zip file and a build artifacts .zip file that contains .jar or .class files.',
    ),
  ),
  v.metadata({ ref: 'S3BucketRepository' }),
)

export type S3BucketRepository = v.InferOutput<typeof S3BucketRepositorySchema>

export const RequestIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'RequestId' }),
)

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const RequesterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'Requester' }),
)

export type Requester = v.InferOutput<typeof RequesterSchema>

export const EventNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ \-A-Z_a-z]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'EventName' }),
)

export type EventName = v.InferOutput<typeof EventNameSchema>

export const EventStateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ \-A-Z_a-z]+$/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'EventState' }),
)

export type EventState = v.InferOutput<typeof EventStateSchema>

export const EventInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          EventNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the event. The possible names are <code>pull_request</code>, <code>workflow_dispatch</code>, <code>schedule</code>, and <code>push</code> ',
            ),
          ),
        ]),
        State: v.intersect([
          EventStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The state of an event. The state might be open, closed, or another state.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about an event. The event might be a push, pull request, scheduled request, or another type of event.',
    ),
  ),
  v.metadata({ ref: 'EventInfo' }),
)

export type EventInfo = v.InferOutput<typeof EventInfoSchema>

export const VendorNameSchema = v.pipe(
  v.picklist(['GitHub', 'GitLab', 'NativeS3']),
  v.metadata({ ref: 'VendorName' }),
)

export type VendorName = v.InferOutput<typeof VendorNameSchema>

export const RequestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RequestId: v.intersect([
          RequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the request. This is required for a pull request code review.',
            ),
          ),
        ]),
        Requester: v.intersect([
          RequesterSchema,
          v.pipe(
            v.any(),
            v.description(
              'An identifier, such as a name or account ID, that is associated with the requester. The <code>Requester</code> is used to capture the <code>author/actor</code> name of the event request.',
            ),
          ),
        ]),
        EventInfo: v.intersect([
          EventInfoSchema,
          v.pipe(
            v.any(),
            v.description('Information about the event associated with a code review.'),
          ),
        ]),
        VendorName: v.intersect([
          VendorNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the repository vendor used to upload code to an S3 bucket for a CI/CD code review. For example, if code and artifacts are uploaded to an S3 bucket for a CI/CD code review by GitHub scripts from a GitHub repository, then the repository association\'s <code>ProviderType</code> is <code>S3Bucket</code> and the CI/CD repository vendor name is GitHub. For more information, see the definition for <code>ProviderType</code> in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Metadata that is associated with a code review. This applies to both pull request and repository analysis code reviews.',
    ),
  ),
  v.metadata({ ref: 'RequestMetadata' }),
)

export type RequestMetadata = v.InferOutput<typeof RequestMetadataSchema>

export const SourceCodeTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CommitDiff: v.intersect([
          CommitDiffSourceCodeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a commit diff created by a pull request on an associated repository.',
            ),
          ),
        ]),
        RepositoryHead: RepositoryHeadSourceCodeTypeSchema,
        BranchDiff: v.intersect([
          BranchDiffSourceCodeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a source branch name and a destination branch name in an associated repository.',
            ),
          ),
        ]),
        S3BucketRepository: v.intersect([
          S3BucketRepositorySchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about an associated repository in an S3 bucket that includes its name and an <code>S3RepositoryDetails</code> object. The <code>S3RepositoryDetails</code> object includes the name of an S3 bucket, an S3 key for a source code .zip file, and an S3 key for a build artifacts .zip file. <code>S3BucketRepository</code> is required in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> for <code>S3BucketRepository</code> based code reviews.',
            ),
          ),
        ]),
        RequestMetadata: v.intersect([
          RequestMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Metadata that is associated with a code review. This applies to any type of code review supported by CodeGuru Reviewer. The <code>RequestMetadaa</code> field captures any event metadata. For example, it might capture metadata associated with an event trigger, such as a push or a pull request.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the source code that is analyzed in a code review.'),
  ),
  v.metadata({ ref: 'SourceCodeType' }),
)

export type SourceCodeType = v.InferOutput<typeof SourceCodeTypeSchema>

export const AssociationArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(1600),
  ),
  v.metadata({ ref: 'AssociationArn' }),
)

export type AssociationArn = v.InferOutput<typeof AssociationArnSchema>

export const LinesOfCodeCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LinesOfCodeCount' }),
)

export type LinesOfCodeCount = v.InferOutput<typeof LinesOfCodeCountSchema>

export const FindingsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'FindingsCount' }),
)

export type FindingsCount = v.InferOutput<typeof FindingsCountSchema>

export const MetricsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MeteredLinesOfCodeCount: v.intersect([
          LinesOfCodeCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>MeteredLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened. This does not include non-code lines such as comments and blank lines.',
            ),
          ),
        ]),
        SuppressedLinesOfCodeCount: v.intersect([
          LinesOfCodeCountSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>SuppressedLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened that CodeGuru Reviewer did not analyze. The lines suppressed in the analysis is based on the <code>excludeFiles</code> variable in the <code>aws-codeguru-reviewer.yml</code> file. This number does not include non-code lines such as comments and blank lines. ',
            ),
          ),
        ]),
        FindingsCount: v.intersect([
          FindingsCountSchema,
          v.pipe(
            v.any(),
            v.description('Total number of recommendations found in the code review.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the statistics from the code review.'),
  ),
  v.metadata({ ref: 'Metrics' }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const AnalysisTypeSchema = v.pipe(
  v.picklist(['Security', 'CodeQuality']),
  v.metadata({ ref: 'AnalysisType' }),
)

export type AnalysisType = v.InferOutput<typeof AnalysisTypeSchema>

export const AnalysisTypesSchema = v.pipe(
  v.array(AnalysisTypeSchema),
  v.metadata({ ref: 'AnalysisTypes' }),
)

export type AnalysisTypes = v.InferOutput<typeof AnalysisTypesSchema>

export const ConfigFileStateSchema = v.pipe(
  v.picklist(['Present', 'Absent', 'PresentWithErrors']),
  v.metadata({ ref: 'ConfigFileState' }),
)

export type ConfigFileState = v.InferOutput<typeof ConfigFileStateSchema>

export const CodeReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the code review.')),
        ]),
        CodeReviewArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
            ),
          ),
        ]),
        RepositoryName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the repository.')),
        ]),
        Owner: v.intersect([
          OwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
            ),
          ),
        ]),
        ProviderType: v.intersect([
          ProviderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of repository that contains the reviewed code (for example, GitHub or Bitbucket).',
            ),
          ),
        ]),
        State: v.intersect([
          JobStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
            ),
          ),
        ]),
        StateReason: v.intersect([
          StateReasonSchema,
          v.pipe(v.any(), v.description('The reason for the state of the code review.')),
        ]),
        CreatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the code review was created.',
            ),
          ),
        ]),
        LastUpdatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the code review was last updated.',
            ),
          ),
        ]),
        Type: v.intersect([TypeSchema, v.pipe(v.any(), v.description('The type of code review.'))]),
        PullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(v.any(), v.description('The pull request ID for the code review.')),
        ]),
        SourceCodeType: v.intersect([
          SourceCodeTypeSchema,
          v.pipe(v.any(), v.description('The type of the source code for the code review.')),
        ]),
        AssociationArn: v.intersect([
          AssociationArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> that contains the reviewed source code. You can retrieve associated repository ARNs by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
            ),
          ),
        ]),
        Metrics: v.intersect([
          MetricsSchema,
          v.pipe(v.any(), v.description('The statistics from the code review.')),
        ]),
        AnalysisTypes: v.intersect([
          AnalysisTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
            ),
          ),
        ]),
        ConfigFileState: v.intersect([
          ConfigFileStateSchema,
          v.pipe(
            v.any(),
            v.description(
              "The state of the <code>aws-codeguru-reviewer.yml</code> configuration file that allows the configuration of the CodeGuru Reviewer analysis. The file either exists, doesn't exist, or exists with errors at the root directory of your repository.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about a code review. A code review belongs to the associated repository that contains the reviewed code.',
    ),
  ),
  v.metadata({ ref: 'CodeReview' }),
)

export type CodeReview = v.InferOutput<typeof CodeReviewSchema>

export const CreateCodeReviewResponseSchema = v.pipe(
  v.partial(v.object({ CodeReview: CodeReviewSchema })),
  v.metadata({ ref: 'CreateCodeReviewResponse' }),
)

export type CreateCodeReviewResponse = v.InferOutput<typeof CreateCodeReviewResponseSchema>

export const RepositoryAnalysisSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RepositoryHead: v.intersect([
          RepositoryHeadSourceCodeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
            ),
          ),
        ]),
        SourceCodeType: SourceCodeTypeSchema,
      }),
    ),
    v.description(
      'A code review type that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN when you call <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
    ),
  ),
  v.metadata({ ref: 'RepositoryAnalysis' }),
)

export type RepositoryAnalysis = v.InferOutput<typeof RepositoryAnalysisSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DescribeCodeReviewResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeReview: v.intersect([
        CodeReviewSchema,
        v.pipe(v.any(), v.description('Information about the code review.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCodeReviewResponse' }),
)

export type DescribeCodeReviewResponse = v.InferOutput<typeof DescribeCodeReviewResponseSchema>

export const RecommendationIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'RecommendationId' }),
)

export type RecommendationId = v.InferOutput<typeof RecommendationIdSchema>

export const ReactionSchema = v.pipe(
  v.picklist(['ThumbsUp', 'ThumbsDown']),
  v.metadata({ ref: 'Reaction' }),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const ReactionsSchema = v.pipe(
  v.pipe(v.array(ReactionSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'Reactions' }),
)

export type Reactions = v.InferOutput<typeof ReactionsSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const RecommendationFeedbackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CodeReviewArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
            ),
          ),
        ]),
        RecommendationId: v.intersect([
          RecommendationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
            ),
          ),
        ]),
        Reactions: v.intersect([
          ReactionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'List for storing reactions. Reactions are utf-8 text code for emojis. You can send an empty list to clear off all your feedback.',
            ),
          ),
        ]),
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the user that made the API call.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
            ),
          ),
        ]),
        CreatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(v.any(), v.description('The time at which the feedback was created.')),
        ]),
        LastUpdatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(v.any(), v.description('The time at which the feedback was last updated.')),
        ]),
      }),
    ),
    v.description('Information about the recommendation feedback.'),
  ),
  v.metadata({ ref: 'RecommendationFeedback' }),
)

export type RecommendationFeedback = v.InferOutput<typeof RecommendationFeedbackSchema>

export const DescribeRecommendationFeedbackResponseSchema = v.pipe(
  v.partial(
    v.object({
      RecommendationFeedback: v.intersect([
        RecommendationFeedbackSchema,
        v.pipe(v.any(), v.description('The recommendation feedback given by the user.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRecommendationFeedbackResponse' }),
)

export type DescribeRecommendationFeedbackResponse = v.InferOutput<
  typeof DescribeRecommendationFeedbackResponseSchema
>

export const DescribeRepositoryAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      RepositoryAssociation: v.intersect([
        RepositoryAssociationSchema,
        v.pipe(v.any(), v.description('Information about the repository association.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeRepositoryAssociationResponse' }),
)

export type DescribeRepositoryAssociationResponse = v.InferOutput<
  typeof DescribeRepositoryAssociationResponseSchema
>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const DisassociateRepositoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      RepositoryAssociation: v.intersect([
        RepositoryAssociationSchema,
        v.pipe(v.any(), v.description('Information about the disassociated repository.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DisassociateRepositoryResponse' }),
)

export type DisassociateRepositoryResponse = v.InferOutput<
  typeof DisassociateRepositoryResponseSchema
>

export const MetricsSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MeteredLinesOfCodeCount: v.intersect([
          LinesOfCodeCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'Lines of code metered in the code review. For the initial code review pull request and all subsequent revisions, this includes all lines of code in the files added to the pull request. In subsequent revisions, for files that already existed in the pull request, this includes only the changed lines of code. In both cases, this does not include non-code lines such as comments and import statements. For example, if you submit a pull request containing 5 files, each with 500 lines of code, and in a subsequent revision you added a new file with 200 lines of code, and also modified a total of 25 lines across the initial 5 files, <code>MeteredLinesOfCodeCount</code> includes the first 5 files (5 * 500 = 2,500 lines), the new file (200 lines) and the 25 changed lines of code for a total of 2,725 lines of code.',
            ),
          ),
        ]),
        SuppressedLinesOfCodeCount: v.intersect([
          LinesOfCodeCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'Lines of code suppressed in the code review based on the <code>excludeFiles</code> element in the <code>aws-codeguru-reviewer.yml</code> file. For full repository analyses, this number includes all lines of code in the files that are suppressed. For pull requests, this number only includes the <i>changed</i> lines of code that are suppressed. In both cases, this number does not include non-code lines such as comments and import statements. For example, if you initiate a full repository analysis on a repository containing 5 files, each file with 100 lines of code, and 2 files are listed as excluded in the <code>aws-codeguru-reviewer.yml</code> file, then <code>SuppressedLinesOfCodeCount</code> returns 200 (2 * 100) as the total number of lines of code suppressed. However, if you submit a pull request for the same repository, then <code>SuppressedLinesOfCodeCount</code> only includes the lines in the 2 files that changed. If only 1 of the 2 files changed in the pull request, then <code>SuppressedLinesOfCodeCount</code> returns 100 (1 * 100) as the total number of lines of code suppressed.',
            ),
          ),
        ]),
        FindingsCount: v.intersect([
          FindingsCountSchema,
          v.pipe(
            v.any(),
            v.description('Total number of recommendations found in the code review.'),
          ),
        ]),
      }),
    ),
    v.description('Information about metrics summaries.'),
  ),
  v.metadata({ ref: 'MetricsSummary' }),
)

export type MetricsSummary = v.InferOutput<typeof MetricsSummarySchema>

export const CodeReviewSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the code review.')),
        ]),
        CodeReviewArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
            ),
          ),
        ]),
        RepositoryName: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the repository.')),
        ]),
        Owner: v.intersect([
          OwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
            ),
          ),
        ]),
        ProviderType: v.intersect([
          ProviderTypeSchema,
          v.pipe(v.any(), v.description('The provider type of the repository association.')),
        ]),
        State: v.intersect([
          JobStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state of the code review.</p> <p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
            ),
          ),
        ]),
        CreatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the code review was created.',
            ),
          ),
        ]),
        LastUpdatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, when the code review was last updated.',
            ),
          ),
        ]),
        Type: v.intersect([
          TypeSchema,
          v.pipe(v.any(), v.description('The type of the code review.')),
        ]),
        PullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(v.any(), v.description('The pull request ID for the code review.')),
        ]),
        MetricsSummary: v.intersect([
          MetricsSummarySchema,
          v.pipe(v.any(), v.description('The statistics from the code review.')),
        ]),
        SourceCodeType: SourceCodeTypeSchema,
      }),
    ),
    v.description('Information about the summary of the code review.'),
  ),
  v.metadata({ ref: 'CodeReviewSummary' }),
)

export type CodeReviewSummary = v.InferOutput<typeof CodeReviewSummarySchema>

export const CodeReviewSummariesSchema = v.pipe(
  v.array(CodeReviewSummarySchema),
  v.metadata({ ref: 'CodeReviewSummaries' }),
)

export type CodeReviewSummaries = v.InferOutput<typeof CodeReviewSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListCodeReviewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CodeReviewSummaries: v.intersect([
        CodeReviewSummariesSchema,
        v.pipe(
          v.any(),
          v.description('A list of code reviews that meet the criteria of the request.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('Pagination token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCodeReviewsResponse' }),
)

export type ListCodeReviewsResponse = v.InferOutput<typeof ListCodeReviewsResponseSchema>

export const RecommendationFeedbackSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecommendationId: v.intersect([
          RecommendationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
            ),
          ),
        ]),
        Reactions: v.intersect([
          ReactionsSchema,
          v.pipe(
            v.any(),
            v.description('List for storing reactions. Reactions are utf-8 text code for emojis.'),
          ),
        ]),
        UserId: v.intersect([
          UserIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the user that gave the feedback.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about recommendation feedback summaries.'),
  ),
  v.metadata({ ref: 'RecommendationFeedbackSummary' }),
)

export type RecommendationFeedbackSummary = v.InferOutput<
  typeof RecommendationFeedbackSummarySchema
>

export const RecommendationFeedbackSummariesSchema = v.pipe(
  v.array(RecommendationFeedbackSummarySchema),
  v.metadata({ ref: 'RecommendationFeedbackSummaries' }),
)

export type RecommendationFeedbackSummaries = v.InferOutput<
  typeof RecommendationFeedbackSummariesSchema
>

export const ListRecommendationFeedbackResponseSchema = v.pipe(
  v.partial(
    v.object({
      RecommendationFeedbackSummaries: v.intersect([
        RecommendationFeedbackSummariesSchema,
        v.pipe(
          v.any(),
          v.description('Recommendation feedback summaries corresponding to the code review ARN.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendationFeedbackResponse' }),
)

export type ListRecommendationFeedbackResponse = v.InferOutput<
  typeof ListRecommendationFeedbackResponseSchema
>

export const FilePathSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'FilePath' }),
)

export type FilePath = v.InferOutput<typeof FilePathSchema>

export const LineNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LineNumber' }),
)

export type LineNumber = v.InferOutput<typeof LineNumberSchema>

export const TextSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
  v.metadata({ ref: 'Text' }),
)

export type Text = v.InferOutput<typeof TextSchema>

export const RecommendationCategorySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'RecommendationCategory' }),
)

export type RecommendationCategory = v.InferOutput<typeof RecommendationCategorySchema>

export const RuleIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^\S+\/[a-zA-Z0-9-]+@v\d+\.\d+$/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'RuleId' }),
)

export type RuleId = v.InferOutput<typeof RuleIdSchema>

export const RuleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'RuleName' }),
)

export type RuleName = v.InferOutput<typeof RuleNameSchema>

export const ShortDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(200)),
  v.metadata({ ref: 'ShortDescription' }),
)

export type ShortDescription = v.InferOutput<typeof ShortDescriptionSchema>

export const LongDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'LongDescription' }),
)

export type LongDescription = v.InferOutput<typeof LongDescriptionSchema>

export const RuleTagSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S(.*\S)?$/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'RuleTag' }),
)

export type RuleTag = v.InferOutput<typeof RuleTagSchema>

export const RuleTagsSchema = v.pipe(
  v.pipe(v.array(RuleTagSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'RuleTags' }),
)

export type RuleTags = v.InferOutput<typeof RuleTagsSchema>

export const RuleMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RuleId: v.intersect([RuleIdSchema, v.pipe(v.any(), v.description('The ID of the rule.'))]),
        RuleName: v.intersect([
          RuleNameSchema,
          v.pipe(v.any(), v.description('The name of the rule.')),
        ]),
        ShortDescription: v.intersect([
          ShortDescriptionSchema,
          v.pipe(v.any(), v.description('A short description of the rule.')),
        ]),
        LongDescription: v.intersect([
          LongDescriptionSchema,
          v.pipe(v.any(), v.description('A long description of the rule.')),
        ]),
        RuleTags: v.intersect([
          RuleTagsSchema,
          v.pipe(v.any(), v.description('Tags that are associated with the rule.')),
        ]),
      }),
    ),
    v.description(
      "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
    ),
  ),
  v.metadata({ ref: 'RuleMetadata' }),
)

export type RuleMetadata = v.InferOutput<typeof RuleMetadataSchema>

export const SeveritySchema = v.pipe(
  v.picklist(['Info', 'Low', 'Medium', 'High', 'Critical']),
  v.metadata({ ref: 'Severity' }),
)

export type Severity = v.InferOutput<typeof SeveritySchema>

export const RecommendationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FilePath: v.intersect([
          FilePathSchema,
          v.pipe(v.any(), v.description('Name of the file on which a recommendation is provided.')),
        ]),
        RecommendationId: v.intersect([
          RecommendationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
            ),
          ),
        ]),
        StartLine: v.intersect([
          LineNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'Start line from where the recommendation is applicable in the source commit or source branch.',
            ),
          ),
        ]),
        EndLine: v.intersect([
          LineNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'Last line where the recommendation is applicable in the source commit or source branch. For a single line comment the start line and end line values are the same.',
            ),
          ),
        ]),
        Description: v.intersect([
          TextSchema,
          v.pipe(
            v.any(),
            v.description(
              'A description of the recommendation generated by CodeGuru Reviewer for the lines of code between the start line and the end line.',
            ),
          ),
        ]),
        RecommendationCategory: v.intersect([
          RecommendationCategorySchema,
          v.pipe(v.any(), v.description('The type of a recommendation.')),
        ]),
        RuleMetadata: v.intersect([
          RuleMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
            ),
          ),
        ]),
        Severity: v.intersect([
          SeveritySchema,
          v.pipe(
            v.any(),
            v.description(
              'The severity of the issue in the code that generated this recommendation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about recommendations.'),
  ),
  v.metadata({ ref: 'RecommendationSummary' }),
)

export type RecommendationSummary = v.InferOutput<typeof RecommendationSummarySchema>

export const RecommendationSummariesSchema = v.pipe(
  v.array(RecommendationSummarySchema),
  v.metadata({ ref: 'RecommendationSummaries' }),
)

export type RecommendationSummaries = v.InferOutput<typeof RecommendationSummariesSchema>

export const ListRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RecommendationSummaries: v.intersect([
        RecommendationSummariesSchema,
        v.pipe(v.any(), v.description('List of recommendations for the requested code review.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(v.any(), v.description('Pagination token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRecommendationsResponse' }),
)

export type ListRecommendationsResponse = v.InferOutput<typeof ListRecommendationsResponseSchema>

export const RepositoryAssociationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociationArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
            ),
          ),
        ]),
        ConnectionArn: v.intersect([
          ConnectionArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
            ),
          ),
        ]),
        LastUpdatedTimeStamp: v.intersect([
          TimeStampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time, in milliseconds since the epoch, since the repository association was last updated.',
            ),
          ),
        ]),
        AssociationId: v.intersect([
          AssociationIdSchema,
          v.pipe(v.any(), v.description('The repository association ID.')),
        ]),
        Name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the repository association.')),
        ]),
        Owner: v.intersect([
          OwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
            ),
          ),
        ]),
        ProviderType: v.intersect([
          ProviderTypeSchema,
          v.pipe(v.any(), v.description('The provider type of the repository association.')),
        ]),
        State: v.intersect([
          RepositoryAssociationStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Summary information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a> operation returns a list of <code>RepositoryAssociationSummary</code> objects.',
    ),
  ),
  v.metadata({ ref: 'RepositoryAssociationSummary' }),
)

export type RepositoryAssociationSummary = v.InferOutput<typeof RepositoryAssociationSummarySchema>

export const RepositoryAssociationSummariesSchema = v.pipe(
  v.array(RepositoryAssociationSummarySchema),
  v.metadata({ ref: 'RepositoryAssociationSummaries' }),
)

export type RepositoryAssociationSummaries = v.InferOutput<
  typeof RepositoryAssociationSummariesSchema
>

export const ListRepositoryAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      RepositoryAssociationSummaries: v.intersect([
        RepositoryAssociationSummariesSchema,
        v.pipe(
          v.any(),
          v.description('A list of repository associations that meet the criteria of the request.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListRecommendations</code> request. When the results of a <code>ListRecommendations</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRepositoryAssociationsResponse' }),
)

export type ListRepositoryAssociationsResponse = v.InferOutput<
  typeof ListRepositoryAssociationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutRecommendationFeedbackResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PutRecommendationFeedbackResponse' }),
)

export type PutRecommendationFeedbackResponse = v.InferOutput<
  typeof PutRecommendationFeedbackResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const RepositorySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CodeCommit: v.intersect([
          CodeCommitRepositorySchema,
          v.pipe(
            v.any(),
            v.description('Information about an Amazon Web Services CodeCommit repository.'),
          ),
        ]),
        Bitbucket: v.intersect([
          ThirdPartySourceRepositorySchema,
          v.pipe(v.any(), v.description(' Information about a Bitbucket repository. ')),
        ]),
        GitHubEnterpriseServer: v.intersect([
          ThirdPartySourceRepositorySchema,
          v.pipe(
            v.any(),
            v.description('Information about a GitHub Enterprise Server repository.'),
          ),
        ]),
        S3Bucket: S3RepositorySchema,
      }),
    ),
    v.description(
      'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
    ),
  ),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const AssociateRepositoryRequestSchema = v.pipe(
  v.object({
    Repository: v.intersect([
      RepositorySchema,
      v.pipe(v.any(), v.description('The repository to associate.')),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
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
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    KMSKeyDetails: v.optional(
      v.intersect([
        KMSKeyDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AssociateRepositoryRequest' }),
)

export type AssociateRepositoryRequest = v.InferOutput<typeof AssociateRepositoryRequestSchema>

export const CodeReviewNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]*/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'CodeReviewName' }),
)

export type CodeReviewName = v.InferOutput<typeof CodeReviewNameSchema>

export const CodeReviewTypeSchema = v.pipe(
  v.pipe(
    v.object({
      RepositoryAnalysis: v.intersect([
        RepositoryAnalysisSchema,
        v.pipe(
          v.any(),
          v.description(
            'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
          ),
        ),
      ]),
      AnalysisTypes: v.optional(
        v.intersect([
          AnalysisTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'CodeReviewType' }),
)

export type CodeReviewType = v.InferOutput<typeof CodeReviewTypeSchema>

export const CreateCodeReviewRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      CodeReviewNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
        ),
      ),
    ]),
    RepositoryAssociationArn: v.intersect([
      AssociationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      CodeReviewTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of code review to create. This is specified using a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReviewType.html">CodeReviewType</a> object. You can create a code review only of type <code>RepositoryAnalysis</code>.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCodeReviewRequest' }),
)

export type CreateCodeReviewRequest = v.InferOutput<typeof CreateCodeReviewRequestSchema>

export const DescribeCodeReviewRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeCodeReviewRequest' }),
)

export type DescribeCodeReviewRequest = v.InferOutput<typeof DescribeCodeReviewRequestSchema>

export const DescribeRecommendationFeedbackRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRecommendationFeedbackRequest' }),
)

export type DescribeRecommendationFeedbackRequest = v.InferOutput<
  typeof DescribeRecommendationFeedbackRequestSchema
>

export const DescribeRepositoryAssociationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeRepositoryAssociationRequest' }),
)

export type DescribeRepositoryAssociationRequest = v.InferOutput<
  typeof DescribeRepositoryAssociationRequestSchema
>

export const DisassociateRepositoryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateRepositoryRequest' }),
)

export type DisassociateRepositoryRequest = v.InferOutput<
  typeof DisassociateRepositoryRequestSchema
>

export const JobStatesSchema = v.pipe(
  v.pipe(v.array(JobStateSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'JobStates' }),
)

export type JobStates = v.InferOutput<typeof JobStatesSchema>

export const ListCodeReviewsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ListCodeReviewsMaxResults' }),
)

export type ListCodeReviewsMaxResults = v.InferOutput<typeof ListCodeReviewsMaxResultsSchema>

export const ProviderTypesSchema = v.pipe(
  v.pipe(v.array(ProviderTypeSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'ProviderTypes' }),
)

export type ProviderTypes = v.InferOutput<typeof ProviderTypesSchema>

export const RepositoryNamesSchema = v.pipe(
  v.pipe(v.array(NameSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RepositoryNames' }),
)

export type RepositoryNames = v.InferOutput<typeof RepositoryNamesSchema>

export const ListCodeReviewsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCodeReviewsRequest' }),
)

export type ListCodeReviewsRequest = v.InferOutput<typeof ListCodeReviewsRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const UserIdsSchema = v.pipe(
  v.pipe(v.array(UserIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'UserIds' }),
)

export type UserIds = v.InferOutput<typeof UserIdsSchema>

export const RecommendationIdsSchema = v.pipe(
  v.pipe(v.array(RecommendationIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RecommendationIds' }),
)

export type RecommendationIds = v.InferOutput<typeof RecommendationIdsSchema>

export const ListRecommendationFeedbackRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRecommendationFeedbackRequest' }),
)

export type ListRecommendationFeedbackRequest = v.InferOutput<
  typeof ListRecommendationFeedbackRequestSchema
>

export const ListRecommendationsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
  v.metadata({ ref: 'ListRecommendationsMaxResults' }),
)

export type ListRecommendationsMaxResults = v.InferOutput<
  typeof ListRecommendationsMaxResultsSchema
>

export const ListRecommendationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRecommendationsRequest' }),
)

export type ListRecommendationsRequest = v.InferOutput<typeof ListRecommendationsRequestSchema>

export const RepositoryAssociationStatesSchema = v.pipe(
  v.pipe(v.array(RepositoryAssociationStateSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'RepositoryAssociationStates' }),
)

export type RepositoryAssociationStates = v.InferOutput<typeof RepositoryAssociationStatesSchema>

export const NamesSchema = v.pipe(
  v.pipe(v.array(NameSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'Names' }),
)

export type Names = v.InferOutput<typeof NamesSchema>

export const OwnersSchema = v.pipe(
  v.pipe(v.array(OwnerSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'Owners' }),
)

export type Owners = v.InferOutput<typeof OwnersSchema>

export const ListRepositoryAssociationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRepositoryAssociationsRequest' }),
)

export type ListRepositoryAssociationsRequest = v.InferOutput<
  typeof ListRepositoryAssociationsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutRecommendationFeedbackRequestSchema = v.pipe(
  v.object({
    CodeReviewArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        ),
      ),
    ]),
    RecommendationId: v.intersect([
      RecommendationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
        ),
      ),
    ]),
    Reactions: v.intersect([
      ReactionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutRecommendationFeedbackRequest' }),
)

export type PutRecommendationFeedbackRequest = v.InferOutput<
  typeof PutRecommendationFeedbackRequestSchema
>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
