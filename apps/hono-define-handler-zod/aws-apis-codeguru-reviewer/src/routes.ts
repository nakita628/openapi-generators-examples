import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociationIdSchema = z.string().min(1).max(64)

export type AssociationId = z.infer<typeof AssociationIdSchema>

export const ArnSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
  .min(1)
  .max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const ConnectionArnSchema = z
  .string()
  .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
  .min(0)
  .max(256)

export type ConnectionArn = z.infer<typeof ConnectionArnSchema>

export const NameSchema = z
  .string()
  .regex(/^\S[\w.-]*$/)
  .min(1)
  .max(100)

export type Name = z.infer<typeof NameSchema>

export const OwnerSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(100)

export type Owner = z.infer<typeof OwnerSchema>

export const ProviderTypeSchema = z.enum([
  'CodeCommit',
  'GitHub',
  'Bitbucket',
  'GitHubEnterpriseServer',
  'S3Bucket',
])

export type ProviderType = z.infer<typeof ProviderTypeSchema>

export const RepositoryAssociationStateSchema = z.enum([
  'Associated',
  'Associating',
  'Failed',
  'Disassociating',
  'Disassociated',
])

export type RepositoryAssociationState = z.infer<typeof RepositoryAssociationStateSchema>

export const StateReasonSchema = z.string().min(0).max(256)

export type StateReason = z.infer<typeof StateReasonSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const KMSKeyIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(2048)

export type KMSKeyId = z.infer<typeof KMSKeyIdSchema>

export const EncryptionOptionSchema = z.enum(['AWS_OWNED_CMK', 'CUSTOMER_MANAGED_CMK'])

export type EncryptionOption = z.infer<typeof EncryptionOptionSchema>

export const KMSKeyDetailsSchema = z
  .object({
    KMSKeyId: z
      .intersection(
        KMSKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
          }),
      )
      .exactOptional(),
    EncryptionOption: z
      .intersection(
        EncryptionOptionSchema,
        z
          .any()
          .meta({
            description:
              'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
  })

export type KMSKeyDetails = z.infer<typeof KMSKeyDetailsSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(3)
  .max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const SourceCodeArtifactsObjectKeySchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(1024)

export type SourceCodeArtifactsObjectKey = z.infer<typeof SourceCodeArtifactsObjectKeySchema>

export const BuildArtifactsObjectKeySchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(1024)

export type BuildArtifactsObjectKey = z.infer<typeof BuildArtifactsObjectKeySchema>

export const CodeArtifactsSchema = z
  .object({
    SourceCodeArtifactsObjectKey: z.intersection(
      SourceCodeArtifactsObjectKeySchema,
      z
        .any()
        .meta({
          description:
            'The S3 object key for a source code .zip file. This is required for all code reviews.',
        }),
    ),
    BuildArtifactsObjectKey: z
      .intersection(
        BuildArtifactsObjectKeySchema,
        z
          .any()
          .meta({
            description:
              'The S3 object key for a build artifacts .zip file that contains .jar or .class files. This is required for a code review with security analysis. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/working-with-cicd.html">Create code reviews with GitHub Actions</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Code artifacts are source code artifacts and build artifacts used in a repository analysis or a pull request review.</p> <ul> <li> <p>Source code artifacts are source code files in a Git repository that are compressed into a .zip file.</p> </li> <li> <p>Build artifacts are .jar or .class files that are compressed in a .zip file.</p> </li> </ul>',
  })

export type CodeArtifacts = z.infer<typeof CodeArtifactsSchema>

export const S3RepositoryDetailsSchema = z
  .object({
    BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
          }),
      )
      .exactOptional(),
    CodeArtifacts: z
      .intersection(
        CodeArtifactsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object key for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object that contains the S3 object keys for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
  })

export type S3RepositoryDetails = z.infer<typeof S3RepositoryDetailsSchema>

export const RepositoryAssociationSchema = z
  .object({
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z.any().meta({ description: 'The ID of the repository association.' }),
      )
      .exactOptional(),
    AssociationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) identifying the repository association.',
          }),
      )
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        ConnectionArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the repository.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
          }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z.any().meta({ description: 'The provider type of the repository association.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        RepositoryAssociationStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StateReasonSchema,
        z
          .any()
          .meta({
            description: 'A description of why the repository association is in the current state.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the repository association was last updated.',
          }),
      )
      .exactOptional(),
    CreatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the repository association was created.',
          }),
      )
      .exactOptional(),
    KMSKeyDetails: z
      .intersection(
        KMSKeyDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    S3RepositoryDetails: S3RepositoryDetailsSchema.exactOptional(),
  })
  .meta({
    description:
      'Information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_DescribeRepositoryAssociation.html">DescribeRepositoryAssociation</a> operation returns a <code>RepositoryAssociation</code> object.',
  })

export type RepositoryAssociation = z.infer<typeof RepositoryAssociationSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const AssociateRepositoryResponseSchema = z.object({
  RepositoryAssociation: z
    .intersection(
      RepositoryAssociationSchema,
      z.any().meta({ description: 'Information about the repository association.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type AssociateRepositoryResponse = z.infer<typeof AssociateRepositoryResponseSchema>

export const CodeCommitRepositorySchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon Web Services CodeCommit repository. For more information, see <a href="https://docs.aws.amazon.com/codecommit/latest/APIReference/API_GetRepository.html#CodeCommit-GetRepository-request-repositoryName">repositoryName</a> in the <i>Amazon Web Services CodeCommit API Reference</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Information about an Amazon Web Services CodeCommit repository. The CodeCommit repository must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.',
  })

export type CodeCommitRepository = z.infer<typeof CodeCommitRepositorySchema>

export const ThirdPartySourceRepositorySchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the third party source repository.' }),
    ),
    ConnectionArn: z.intersection(
      ConnectionArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
        }),
    ),
    Owner: z.intersection(
      OwnerSchema,
      z
        .any()
        .meta({
          description:
            'The owner of the repository. For a GitHub, GitHub Enterprise, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, this can be the username or Amazon Web Services account ID ',
        }),
    ),
  })
  .meta({
    description:
      'Information about a third-party source repository connected to CodeGuru Reviewer.',
  })

export type ThirdPartySourceRepository = z.infer<typeof ThirdPartySourceRepositorySchema>

export const S3RepositorySchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the repository in the S3 bucket.' }),
    ),
    BucketName: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
        }),
    ),
  })
  .meta({ description: 'Information about a repository in an S3 bucket.' })

export type S3Repository = z.infer<typeof S3RepositorySchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const JobStateSchema = z.enum(['Completed', 'Pending', 'Failed', 'Deleting'])

export type JobState = z.infer<typeof JobStateSchema>

export const TypeSchema = z.enum(['PullRequest', 'RepositoryAnalysis'])

export type Type = z.infer<typeof TypeSchema>

export const PullRequestIdSchema = z.string().min(1).max(64)

export type PullRequestId = z.infer<typeof PullRequestIdSchema>

export const CommitIdSchema = z.string().min(6).max(64)

export type CommitId = z.infer<typeof CommitIdSchema>

export const CommitDiffSourceCodeTypeSchema = z
  .object({
    SourceCommit: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The SHA of the source commit used to generate a commit diff. This field is required for a pull request code review.',
          }),
      )
      .exactOptional(),
    DestinationCommit: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description:
              'The SHA of the destination commit used to generate a commit diff. This field is required for a pull request code review.',
          }),
      )
      .exactOptional(),
    MergeBaseCommit: z
      .intersection(
        CommitIdSchema,
        z.any().meta({ description: 'The SHA of the merge base of a commit.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the commit diff for a pull request on an associated repository. The <code>SourceCommit</code> and <code>DestinationCommit</code> fields are required to do a pull request code review.',
  })

export type CommitDiffSourceCodeType = z.infer<typeof CommitDiffSourceCodeTypeSchema>

export const BranchNameSchema = z.string().min(1).max(256)

export type BranchName = z.infer<typeof BranchNameSchema>

export const RepositoryHeadSourceCodeTypeSchema = z
  .object({
    BranchName: z.intersection(
      BranchNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the branch in an associated repository. The <code>RepositoryHeadSourceCodeType</code> specifies the tip of this branch.',
        }),
    ),
  })
  .meta({
    description:
      'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
  })

export type RepositoryHeadSourceCodeType = z.infer<typeof RepositoryHeadSourceCodeTypeSchema>

export const BranchDiffSourceCodeTypeSchema = z
  .object({
    SourceBranchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: 'The source branch for a diff in an associated repository.' }),
    ),
    DestinationBranchName: z.intersection(
      BranchNameSchema,
      z
        .any()
        .meta({ description: 'The destination branch for a diff in an associated repository.' }),
    ),
  })
  .meta({
    description:
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a code diff between a source and destination branch in an associated repository.',
  })

export type BranchDiffSourceCodeType = z.infer<typeof BranchDiffSourceCodeTypeSchema>

export const S3BucketRepositorySchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the repository when the <code>ProviderType</code> is <code>S3Bucket</code>.',
        }),
    ),
    Details: z
      .intersection(
        S3RepositoryDetailsSchema,
        z
          .any()
          .meta({
            description:
              'An <code>S3RepositoryDetails</code> object that specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object keys for a source code .zip file and for a build artifacts .zip file.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an associated repository in an S3 bucket. The associated repository contains a source code .zip file and a build artifacts .zip file that contains .jar or .class files.',
  })

export type S3BucketRepository = z.infer<typeof S3BucketRepositorySchema>

export const RequestIdSchema = z.string().min(1).max(64)

export type RequestId = z.infer<typeof RequestIdSchema>

export const RequesterSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(100)

export type Requester = z.infer<typeof RequesterSchema>

export const EventNameSchema = z
  .string()
  .regex(/^[ \-A-Z_a-z]+$/)
  .min(1)
  .max(32)

export type EventName = z.infer<typeof EventNameSchema>

export const EventStateSchema = z
  .string()
  .regex(/^[ \-A-Z_a-z]+$/)
  .min(1)
  .max(32)

export type EventState = z.infer<typeof EventStateSchema>

export const EventInfoSchema = z
  .object({
    Name: z
      .intersection(
        EventNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the event. The possible names are <code>pull_request</code>, <code>workflow_dispatch</code>, <code>schedule</code>, and <code>push</code> ',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EventStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of an event. The state might be open, closed, or another state.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an event. The event might be a push, pull request, scheduled request, or another type of event.',
  })

export type EventInfo = z.infer<typeof EventInfoSchema>

export const VendorNameSchema = z.enum(['GitHub', 'GitLab', 'NativeS3'])

export type VendorName = z.infer<typeof VendorNameSchema>

export const RequestMetadataSchema = z
  .object({
    RequestId: z
      .intersection(
        RequestIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the request. This is required for a pull request code review.',
          }),
      )
      .exactOptional(),
    Requester: z
      .intersection(
        RequesterSchema,
        z
          .any()
          .meta({
            description:
              'An identifier, such as a name or account ID, that is associated with the requester. The <code>Requester</code> is used to capture the <code>author/actor</code> name of the event request.',
          }),
      )
      .exactOptional(),
    EventInfo: z
      .intersection(
        EventInfoSchema,
        z.any().meta({ description: 'Information about the event associated with a code review.' }),
      )
      .exactOptional(),
    VendorName: z
      .intersection(
        VendorNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the repository vendor used to upload code to an S3 bucket for a CI/CD code review. For example, if code and artifacts are uploaded to an S3 bucket for a CI/CD code review by GitHub scripts from a GitHub repository, then the repository association\'s <code>ProviderType</code> is <code>S3Bucket</code> and the CI/CD repository vendor name is GitHub. For more information, see the definition for <code>ProviderType</code> in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata that is associated with a code review. This applies to both pull request and repository analysis code reviews.',
  })

export type RequestMetadata = z.infer<typeof RequestMetadataSchema>

export const SourceCodeTypeSchema = z
  .object({
    CommitDiff: z
      .intersection(
        CommitDiffSourceCodeTypeSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a commit diff created by a pull request on an associated repository.',
          }),
      )
      .exactOptional(),
    RepositoryHead: RepositoryHeadSourceCodeTypeSchema.exactOptional(),
    BranchDiff: z
      .intersection(
        BranchDiffSourceCodeTypeSchema,
        z
          .any()
          .meta({
            description:
              'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a source branch name and a destination branch name in an associated repository.',
          }),
      )
      .exactOptional(),
    S3BucketRepository: z
      .intersection(
        S3BucketRepositorySchema,
        z
          .any()
          .meta({
            description:
              'Information about an associated repository in an S3 bucket that includes its name and an <code>S3RepositoryDetails</code> object. The <code>S3RepositoryDetails</code> object includes the name of an S3 bucket, an S3 key for a source code .zip file, and an S3 key for a build artifacts .zip file. <code>S3BucketRepository</code> is required in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> for <code>S3BucketRepository</code> based code reviews.',
          }),
      )
      .exactOptional(),
    RequestMetadata: z
      .intersection(
        RequestMetadataSchema,
        z
          .any()
          .meta({
            description:
              'Metadata that is associated with a code review. This applies to any type of code review supported by CodeGuru Reviewer. The <code>RequestMetadaa</code> field captures any event metadata. For example, it might capture metadata associated with an event trigger, such as a push or a pull request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the source code that is analyzed in a code review.' })

export type SourceCodeType = z.infer<typeof SourceCodeTypeSchema>

export const AssociationArnSchema = z
  .string()
  .regex(
    /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
  )
  .min(1)
  .max(1600)

export type AssociationArn = z.infer<typeof AssociationArnSchema>

export const LinesOfCodeCountSchema = z.int()

export type LinesOfCodeCount = z.infer<typeof LinesOfCodeCountSchema>

export const FindingsCountSchema = z.int()

export type FindingsCount = z.infer<typeof FindingsCountSchema>

export const MetricsSchema = z
  .object({
    MeteredLinesOfCodeCount: z
      .intersection(
        LinesOfCodeCountSchema,
        z
          .any()
          .meta({
            description:
              ' <code>MeteredLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened. This does not include non-code lines such as comments and blank lines.',
          }),
      )
      .exactOptional(),
    SuppressedLinesOfCodeCount: z
      .intersection(
        LinesOfCodeCountSchema,
        z
          .any()
          .meta({
            description:
              ' <code>SuppressedLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened that CodeGuru Reviewer did not analyze. The lines suppressed in the analysis is based on the <code>excludeFiles</code> variable in the <code>aws-codeguru-reviewer.yml</code> file. This number does not include non-code lines such as comments and blank lines. ',
          }),
      )
      .exactOptional(),
    FindingsCount: z
      .intersection(
        FindingsCountSchema,
        z.any().meta({ description: 'Total number of recommendations found in the code review.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the statistics from the code review.' })

export type Metrics = z.infer<typeof MetricsSchema>

export const AnalysisTypeSchema = z.enum(['Security', 'CodeQuality'])

export type AnalysisType = z.infer<typeof AnalysisTypeSchema>

export const AnalysisTypesSchema = z.array(AnalysisTypeSchema)

export type AnalysisTypes = z.infer<typeof AnalysisTypesSchema>

export const ConfigFileStateSchema = z.enum(['Present', 'Absent', 'PresentWithErrors'])

export type ConfigFileState = z.infer<typeof ConfigFileStateSchema>

export const CodeReviewSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the code review.' }))
      .exactOptional(),
    CodeReviewArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
          }),
      )
      .exactOptional(),
    RepositoryName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the repository.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
          }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of repository that contains the reviewed code (for example, GitHub or Bitbucket).',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        JobStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        StateReasonSchema,
        z.any().meta({ description: 'The reason for the state of the code review.' }),
      )
      .exactOptional(),
    CreatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the code review was created.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the code review was last updated.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(TypeSchema, z.any().meta({ description: 'The type of code review.' }))
      .exactOptional(),
    PullRequestId: z
      .intersection(
        PullRequestIdSchema,
        z.any().meta({ description: 'The pull request ID for the code review.' }),
      )
      .exactOptional(),
    SourceCodeType: z
      .intersection(
        SourceCodeTypeSchema,
        z.any().meta({ description: 'The type of the source code for the code review.' }),
      )
      .exactOptional(),
    AssociationArn: z
      .intersection(
        AssociationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> that contains the reviewed source code. You can retrieve associated repository ARNs by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricsSchema,
        z.any().meta({ description: 'The statistics from the code review.' }),
      )
      .exactOptional(),
    AnalysisTypes: z
      .intersection(
        AnalysisTypesSchema,
        z
          .any()
          .meta({
            description:
              'The types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
          }),
      )
      .exactOptional(),
    ConfigFileState: z
      .intersection(
        ConfigFileStateSchema,
        z
          .any()
          .meta({
            description:
              "The state of the <code>aws-codeguru-reviewer.yml</code> configuration file that allows the configuration of the CodeGuru Reviewer analysis. The file either exists, doesn't exist, or exists with errors at the root directory of your repository.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a code review. A code review belongs to the associated repository that contains the reviewed code.',
  })

export type CodeReview = z.infer<typeof CodeReviewSchema>

export const CreateCodeReviewResponseSchema = z.object({
  CodeReview: CodeReviewSchema.exactOptional(),
})

export type CreateCodeReviewResponse = z.infer<typeof CreateCodeReviewResponseSchema>

export const RepositoryAnalysisSchema = z
  .object({
    RepositoryHead: z
      .intersection(
        RepositoryHeadSourceCodeTypeSchema,
        z
          .any()
          .meta({
            description:
              'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
          }),
      )
      .exactOptional(),
    SourceCodeType: SourceCodeTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'A code review type that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN when you call <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
  })

export type RepositoryAnalysis = z.infer<typeof RepositoryAnalysisSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DescribeCodeReviewResponseSchema = z.object({
  CodeReview: z
    .intersection(
      CodeReviewSchema,
      z.any().meta({ description: 'Information about the code review.' }),
    )
    .exactOptional(),
})

export type DescribeCodeReviewResponse = z.infer<typeof DescribeCodeReviewResponseSchema>

export const RecommendationIdSchema = z.string().min(1).max(64)

export type RecommendationId = z.infer<typeof RecommendationIdSchema>

export const ReactionSchema = z.enum(['ThumbsUp', 'ThumbsDown'])

export type Reaction = z.infer<typeof ReactionSchema>

export const ReactionsSchema = z.array(ReactionSchema).min(0).max(1)

export type Reactions = z.infer<typeof ReactionsSchema>

export const UserIdSchema = z.string().min(1).max(256)

export type UserId = z.infer<typeof UserIdSchema>

export const RecommendationFeedbackSchema = z
  .object({
    CodeReviewArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
          }),
      )
      .exactOptional(),
    RecommendationId: z
      .intersection(
        RecommendationIdSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
          }),
      )
      .exactOptional(),
    Reactions: z
      .intersection(
        ReactionsSchema,
        z
          .any()
          .meta({
            description:
              'List for storing reactions. Reactions are utf-8 text code for emojis. You can send an empty list to clear off all your feedback.',
          }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the user that made the API call.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CreatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The time at which the feedback was created.' }),
      )
      .exactOptional(),
    LastUpdatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The time at which the feedback was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the recommendation feedback.' })

export type RecommendationFeedback = z.infer<typeof RecommendationFeedbackSchema>

export const DescribeRecommendationFeedbackResponseSchema = z.object({
  RecommendationFeedback: z
    .intersection(
      RecommendationFeedbackSchema,
      z.any().meta({ description: 'The recommendation feedback given by the user.' }),
    )
    .exactOptional(),
})

export type DescribeRecommendationFeedbackResponse = z.infer<
  typeof DescribeRecommendationFeedbackResponseSchema
>

export const DescribeRepositoryAssociationResponseSchema = z.object({
  RepositoryAssociation: z
    .intersection(
      RepositoryAssociationSchema,
      z.any().meta({ description: 'Information about the repository association.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DescribeRepositoryAssociationResponse = z.infer<
  typeof DescribeRepositoryAssociationResponseSchema
>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const DisassociateRepositoryResponseSchema = z.object({
  RepositoryAssociation: z
    .intersection(
      RepositoryAssociationSchema,
      z.any().meta({ description: 'Information about the disassociated repository.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DisassociateRepositoryResponse = z.infer<typeof DisassociateRepositoryResponseSchema>

export const MetricsSummarySchema = z
  .object({
    MeteredLinesOfCodeCount: z
      .intersection(
        LinesOfCodeCountSchema,
        z
          .any()
          .meta({
            description:
              'Lines of code metered in the code review. For the initial code review pull request and all subsequent revisions, this includes all lines of code in the files added to the pull request. In subsequent revisions, for files that already existed in the pull request, this includes only the changed lines of code. In both cases, this does not include non-code lines such as comments and import statements. For example, if you submit a pull request containing 5 files, each with 500 lines of code, and in a subsequent revision you added a new file with 200 lines of code, and also modified a total of 25 lines across the initial 5 files, <code>MeteredLinesOfCodeCount</code> includes the first 5 files (5 * 500 = 2,500 lines), the new file (200 lines) and the 25 changed lines of code for a total of 2,725 lines of code.',
          }),
      )
      .exactOptional(),
    SuppressedLinesOfCodeCount: z
      .intersection(
        LinesOfCodeCountSchema,
        z
          .any()
          .meta({
            description:
              'Lines of code suppressed in the code review based on the <code>excludeFiles</code> element in the <code>aws-codeguru-reviewer.yml</code> file. For full repository analyses, this number includes all lines of code in the files that are suppressed. For pull requests, this number only includes the <i>changed</i> lines of code that are suppressed. In both cases, this number does not include non-code lines such as comments and import statements. For example, if you initiate a full repository analysis on a repository containing 5 files, each file with 100 lines of code, and 2 files are listed as excluded in the <code>aws-codeguru-reviewer.yml</code> file, then <code>SuppressedLinesOfCodeCount</code> returns 200 (2 * 100) as the total number of lines of code suppressed. However, if you submit a pull request for the same repository, then <code>SuppressedLinesOfCodeCount</code> only includes the lines in the 2 files that changed. If only 1 of the 2 files changed in the pull request, then <code>SuppressedLinesOfCodeCount</code> returns 100 (1 * 100) as the total number of lines of code suppressed.',
          }),
      )
      .exactOptional(),
    FindingsCount: z
      .intersection(
        FindingsCountSchema,
        z.any().meta({ description: 'Total number of recommendations found in the code review.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about metrics summaries.' })

export type MetricsSummary = z.infer<typeof MetricsSummarySchema>

export const CodeReviewSummarySchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the code review.' }))
      .exactOptional(),
    CodeReviewArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
          }),
      )
      .exactOptional(),
    RepositoryName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the repository.' }))
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
          }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z.any().meta({ description: 'The provider type of the repository association.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        JobStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the code review.</p> <p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CreatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the code review was created.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, when the code review was last updated.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(TypeSchema, z.any().meta({ description: 'The type of the code review.' }))
      .exactOptional(),
    PullRequestId: z
      .intersection(
        PullRequestIdSchema,
        z.any().meta({ description: 'The pull request ID for the code review.' }),
      )
      .exactOptional(),
    MetricsSummary: z
      .intersection(
        MetricsSummarySchema,
        z.any().meta({ description: 'The statistics from the code review.' }),
      )
      .exactOptional(),
    SourceCodeType: SourceCodeTypeSchema.exactOptional(),
  })
  .meta({ description: 'Information about the summary of the code review.' })

export type CodeReviewSummary = z.infer<typeof CodeReviewSummarySchema>

export const CodeReviewSummariesSchema = z.array(CodeReviewSummarySchema)

export type CodeReviewSummaries = z.infer<typeof CodeReviewSummariesSchema>

export const NextTokenSchema = z.string().min(1).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListCodeReviewsResponseSchema = z.object({
  CodeReviewSummaries: z
    .intersection(
      CodeReviewSummariesSchema,
      z
        .any()
        .meta({ description: 'A list of code reviews that meet the criteria of the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListCodeReviewsResponse = z.infer<typeof ListCodeReviewsResponseSchema>

export const RecommendationFeedbackSummarySchema = z
  .object({
    RecommendationId: z
      .intersection(
        RecommendationIdSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
          }),
      )
      .exactOptional(),
    Reactions: z
      .intersection(
        ReactionsSchema,
        z
          .any()
          .meta({
            description: 'List for storing reactions. Reactions are utf-8 text code for emojis.',
          }),
      )
      .exactOptional(),
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the user that gave the feedback.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about recommendation feedback summaries.' })

export type RecommendationFeedbackSummary = z.infer<typeof RecommendationFeedbackSummarySchema>

export const RecommendationFeedbackSummariesSchema = z.array(RecommendationFeedbackSummarySchema)

export type RecommendationFeedbackSummaries = z.infer<typeof RecommendationFeedbackSummariesSchema>

export const ListRecommendationFeedbackResponseSchema = z.object({
  RecommendationFeedbackSummaries: z
    .intersection(
      RecommendationFeedbackSummariesSchema,
      z
        .any()
        .meta({
          description: 'Recommendation feedback summaries corresponding to the code review ARN.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.',
        }),
    )
    .exactOptional(),
})

export type ListRecommendationFeedbackResponse = z.infer<
  typeof ListRecommendationFeedbackResponseSchema
>

export const FilePathSchema = z.string().min(1).max(1024)

export type FilePath = z.infer<typeof FilePathSchema>

export const LineNumberSchema = z.int()

export type LineNumber = z.infer<typeof LineNumberSchema>

export const TextSchema = z.string().min(1).max(5000)

export type Text = z.infer<typeof TextSchema>

export const RecommendationCategorySchema = z.enum([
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
])

export type RecommendationCategory = z.infer<typeof RecommendationCategorySchema>

export const RuleIdSchema = z
  .string()
  .regex(/^\S+\/[a-zA-Z0-9-]+@v\d+\.\d+$/)
  .min(1)
  .max(64)

export type RuleId = z.infer<typeof RuleIdSchema>

export const RuleNameSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(100)

export type RuleName = z.infer<typeof RuleNameSchema>

export const ShortDescriptionSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(200)

export type ShortDescription = z.infer<typeof ShortDescriptionSchema>

export const LongDescriptionSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(1000)

export type LongDescription = z.infer<typeof LongDescriptionSchema>

export const RuleTagSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(50)

export type RuleTag = z.infer<typeof RuleTagSchema>

export const RuleTagsSchema = z.array(RuleTagSchema).min(1).max(20)

export type RuleTags = z.infer<typeof RuleTagsSchema>

export const RuleMetadataSchema = z
  .object({
    RuleId: z
      .intersection(RuleIdSchema, z.any().meta({ description: 'The ID of the rule.' }))
      .exactOptional(),
    RuleName: z
      .intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' }))
      .exactOptional(),
    ShortDescription: z
      .intersection(
        ShortDescriptionSchema,
        z.any().meta({ description: 'A short description of the rule.' }),
      )
      .exactOptional(),
    LongDescription: z
      .intersection(
        LongDescriptionSchema,
        z.any().meta({ description: 'A long description of the rule.' }),
      )
      .exactOptional(),
    RuleTags: z
      .intersection(
        RuleTagsSchema,
        z.any().meta({ description: 'Tags that are associated with the rule.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
  })

export type RuleMetadata = z.infer<typeof RuleMetadataSchema>

export const SeveritySchema = z.enum(['Info', 'Low', 'Medium', 'High', 'Critical'])

export type Severity = z.infer<typeof SeveritySchema>

export const RecommendationSummarySchema = z
  .object({
    FilePath: z
      .intersection(
        FilePathSchema,
        z.any().meta({ description: 'Name of the file on which a recommendation is provided.' }),
      )
      .exactOptional(),
    RecommendationId: z
      .intersection(
        RecommendationIdSchema,
        z
          .any()
          .meta({
            description:
              'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
          }),
      )
      .exactOptional(),
    StartLine: z
      .intersection(
        LineNumberSchema,
        z
          .any()
          .meta({
            description:
              'Start line from where the recommendation is applicable in the source commit or source branch.',
          }),
      )
      .exactOptional(),
    EndLine: z
      .intersection(
        LineNumberSchema,
        z
          .any()
          .meta({
            description:
              'Last line where the recommendation is applicable in the source commit or source branch. For a single line comment the start line and end line values are the same.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({
            description:
              'A description of the recommendation generated by CodeGuru Reviewer for the lines of code between the start line and the end line.',
          }),
      )
      .exactOptional(),
    RecommendationCategory: z
      .intersection(
        RecommendationCategorySchema,
        z.any().meta({ description: 'The type of a recommendation.' }),
      )
      .exactOptional(),
    RuleMetadata: z
      .intersection(
        RuleMetadataSchema,
        z
          .any()
          .meta({
            description:
              "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
          }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        SeveritySchema,
        z
          .any()
          .meta({
            description:
              'The severity of the issue in the code that generated this recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about recommendations.' })

export type RecommendationSummary = z.infer<typeof RecommendationSummarySchema>

export const RecommendationSummariesSchema = z.array(RecommendationSummarySchema)

export type RecommendationSummaries = z.infer<typeof RecommendationSummariesSchema>

export const ListRecommendationsResponseSchema = z.object({
  RecommendationSummaries: z
    .intersection(
      RecommendationSummariesSchema,
      z.any().meta({ description: 'List of recommendations for the requested code review.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'Pagination token.' }))
    .exactOptional(),
})

export type ListRecommendationsResponse = z.infer<typeof ListRecommendationsResponseSchema>

export const RepositoryAssociationSummarySchema = z
  .object({
    AssociationArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
          }),
      )
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        ConnectionArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
          }),
      )
      .exactOptional(),
    LastUpdatedTimeStamp: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The time, in milliseconds since the epoch, since the repository association was last updated.',
          }),
      )
      .exactOptional(),
    AssociationId: z
      .intersection(
        AssociationIdSchema,
        z.any().meta({ description: 'The repository association ID.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the repository association.' }),
      )
      .exactOptional(),
    Owner: z
      .intersection(
        OwnerSchema,
        z
          .any()
          .meta({
            description:
              'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
          }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        ProviderTypeSchema,
        z.any().meta({ description: 'The provider type of the repository association.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        RepositoryAssociationStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a> operation returns a list of <code>RepositoryAssociationSummary</code> objects.',
  })

export type RepositoryAssociationSummary = z.infer<typeof RepositoryAssociationSummarySchema>

export const RepositoryAssociationSummariesSchema = z.array(RepositoryAssociationSummarySchema)

export type RepositoryAssociationSummaries = z.infer<typeof RepositoryAssociationSummariesSchema>

export const ListRepositoryAssociationsResponseSchema = z.object({
  RepositoryAssociationSummaries: z
    .intersection(
      RepositoryAssociationSummariesSchema,
      z
        .any()
        .meta({
          description: 'A list of repository associations that meet the criteria of the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListRecommendations</code> request. When the results of a <code>ListRecommendations</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
    )
    .exactOptional(),
})

export type ListRepositoryAssociationsResponse = z.infer<
  typeof ListRepositoryAssociationsResponseSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutRecommendationFeedbackResponseSchema = z.object({})

export type PutRecommendationFeedbackResponse = z.infer<
  typeof PutRecommendationFeedbackResponseSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const RepositorySchema = z
  .object({
    CodeCommit: z
      .intersection(
        CodeCommitRepositorySchema,
        z
          .any()
          .meta({ description: 'Information about an Amazon Web Services CodeCommit repository.' }),
      )
      .exactOptional(),
    Bitbucket: z
      .intersection(
        ThirdPartySourceRepositorySchema,
        z.any().meta({ description: ' Information about a Bitbucket repository. ' }),
      )
      .exactOptional(),
    GitHubEnterpriseServer: z
      .intersection(
        ThirdPartySourceRepositorySchema,
        z.any().meta({ description: 'Information about a GitHub Enterprise Server repository.' }),
      )
      .exactOptional(),
    S3Bucket: S3RepositorySchema.exactOptional(),
  })
  .meta({
    description:
      'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
  })

export type Repository = z.infer<typeof RepositorySchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[\w-]+$/)
  .min(1)
  .max(64)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const AssociateRepositoryRequestSchema = z.object({
  Repository: z.intersection(
    RepositorySchema,
    z.any().meta({ description: 'The repository to associate.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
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
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  KMSKeyDetails: z
    .intersection(
      KMSKeyDetailsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type AssociateRepositoryRequest = z.infer<typeof AssociateRepositoryRequestSchema>

export const CodeReviewNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_]*/)
  .min(1)
  .max(100)

export type CodeReviewName = z.infer<typeof CodeReviewNameSchema>

export const CodeReviewTypeSchema = z
  .object({
    RepositoryAnalysis: z.intersection(
      RepositoryAnalysisSchema,
      z
        .any()
        .meta({
          description:
            'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
        }),
    ),
    AnalysisTypes: z
      .intersection(
        AnalysisTypesSchema,
        z
          .any()
          .meta({
            description:
              'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
  })

export type CodeReviewType = z.infer<typeof CodeReviewTypeSchema>

export const CreateCodeReviewRequestSchema = z.object({
  Name: z.intersection(
    CodeReviewNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
      }),
  ),
  RepositoryAssociationArn: z.intersection(
    AssociationArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
      }),
  ),
  Type: z.intersection(
    CodeReviewTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of code review to create. This is specified using a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReviewType.html">CodeReviewType</a> object. You can create a code review only of type <code>RepositoryAnalysis</code>.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
        }),
    )
    .exactOptional(),
})

export type CreateCodeReviewRequest = z.infer<typeof CreateCodeReviewRequestSchema>

export const DescribeCodeReviewRequestSchema = z.object({})

export type DescribeCodeReviewRequest = z.infer<typeof DescribeCodeReviewRequestSchema>

export const DescribeRecommendationFeedbackRequestSchema = z.object({})

export type DescribeRecommendationFeedbackRequest = z.infer<
  typeof DescribeRecommendationFeedbackRequestSchema
>

export const DescribeRepositoryAssociationRequestSchema = z.object({})

export type DescribeRepositoryAssociationRequest = z.infer<
  typeof DescribeRepositoryAssociationRequestSchema
>

export const DisassociateRepositoryRequestSchema = z.object({})

export type DisassociateRepositoryRequest = z.infer<typeof DisassociateRepositoryRequestSchema>

export const JobStatesSchema = z.array(JobStateSchema).min(1).max(3)

export type JobStates = z.infer<typeof JobStatesSchema>

export const ListCodeReviewsMaxResultsSchema = z.int().min(1).max(100)

export type ListCodeReviewsMaxResults = z.infer<typeof ListCodeReviewsMaxResultsSchema>

export const ProviderTypesSchema = z.array(ProviderTypeSchema).min(1).max(3)

export type ProviderTypes = z.infer<typeof ProviderTypesSchema>

export const RepositoryNamesSchema = z.array(NameSchema).min(1).max(100)

export type RepositoryNames = z.infer<typeof RepositoryNamesSchema>

export const ListCodeReviewsRequestSchema = z.object({})

export type ListCodeReviewsRequest = z.infer<typeof ListCodeReviewsRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const UserIdsSchema = z.array(UserIdSchema).min(1).max(100)

export type UserIds = z.infer<typeof UserIdsSchema>

export const RecommendationIdsSchema = z.array(RecommendationIdSchema).min(1).max(100)

export type RecommendationIds = z.infer<typeof RecommendationIdsSchema>

export const ListRecommendationFeedbackRequestSchema = z.object({})

export type ListRecommendationFeedbackRequest = z.infer<
  typeof ListRecommendationFeedbackRequestSchema
>

export const ListRecommendationsMaxResultsSchema = z.int().min(1).max(300)

export type ListRecommendationsMaxResults = z.infer<typeof ListRecommendationsMaxResultsSchema>

export const ListRecommendationsRequestSchema = z.object({})

export type ListRecommendationsRequest = z.infer<typeof ListRecommendationsRequestSchema>

export const RepositoryAssociationStatesSchema = z
  .array(RepositoryAssociationStateSchema)
  .min(1)
  .max(5)

export type RepositoryAssociationStates = z.infer<typeof RepositoryAssociationStatesSchema>

export const NamesSchema = z.array(NameSchema).min(1).max(3)

export type Names = z.infer<typeof NamesSchema>

export const OwnersSchema = z.array(OwnerSchema).min(1).max(3)

export type Owners = z.infer<typeof OwnersSchema>

export const ListRepositoryAssociationsRequestSchema = z.object({})

export type ListRepositoryAssociationsRequest = z.infer<
  typeof ListRepositoryAssociationsRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutRecommendationFeedbackRequestSchema = z.object({
  CodeReviewArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
      }),
  ),
  RecommendationId: z.intersection(
    RecommendationIdSchema,
    z
      .any()
      .meta({
        description:
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
      }),
  ),
  Reactions: z.intersection(
    ReactionsSchema,
    z
      .any()
      .meta({
        description:
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
      }),
  ),
})

export type PutRecommendationFeedbackRequest = z.infer<
  typeof PutRecommendationFeedbackRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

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

export const getAssociationsHandler = defineHandler({
  query: z.object({
    ProviderType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProviderTypeSchema).min(1).max(3),
      )
      .exactOptional(),
    State: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RepositoryAssociationStateSchema).min(1).max(5),
      )
      .exactOptional(),
    Name: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NameSchema).min(1).max(3),
      )
      .exactOptional(),
    Owner: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(OwnerSchema).min(1).max(3),
      )
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    NextToken: z.string().min(1).max(2048).exactOptional(),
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
  response: ListRepositoryAssociationsResponseSchema,
})

export const postAssociationsHandler = defineHandler({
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
    Repository: z
      .object({
        CodeCommit: z
          .intersection(
            CodeCommitRepositorySchema,
            z
              .any()
              .meta({
                description: 'Information about an Amazon Web Services CodeCommit repository.',
              }),
          )
          .exactOptional(),
        Bitbucket: z
          .intersection(
            ThirdPartySourceRepositorySchema,
            z.any().meta({ description: ' Information about a Bitbucket repository. ' }),
          )
          .exactOptional(),
        GitHubEnterpriseServer: z
          .intersection(
            ThirdPartySourceRepositorySchema,
            z
              .any()
              .meta({ description: 'Information about a GitHub Enterprise Server repository.' }),
          )
          .exactOptional(),
        S3Bucket: S3RepositorySchema.exactOptional(),
      })
      .meta({
        description:
          'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
      }),
    ClientRequestToken: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
      })
      .exactOptional(),
    KMSKeyDetails: z
      .object({
        KMSKeyId: z
          .intersection(
            KMSKeyIdSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
              }),
          )
          .exactOptional(),
        EncryptionOption: z
          .intersection(
            EncryptionOptionSchema,
            z
              .any()
              .meta({
                description:
                  'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: AssociateRepositoryResponseSchema,
})

export const getAssociationsAssociationArnHandler = defineHandler({
  param: z.object({
    AssociationArn: z
      .string()
      .regex(
        /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      )
      .min(1)
      .max(1600),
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
  response: DescribeRepositoryAssociationResponseSchema,
})

export const deleteAssociationsAssociationArnHandler = defineHandler({
  param: z.object({
    AssociationArn: z
      .string()
      .regex(
        /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      )
      .min(1)
      .max(1600),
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
  response: DisassociateRepositoryResponseSchema,
})

export const postCodereviewsHandler = defineHandler({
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
      .regex(/[a-zA-Z0-9-_]*/)
      .min(1)
      .max(100)
      .meta({
        description:
          'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
      }),
    RepositoryAssociationArn: z
      .string()
      .regex(
        /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      )
      .min(1)
      .max(1600)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
      }),
    Type: z
      .object({
        RepositoryAnalysis: z
          .intersection(
            RepositoryAnalysisSchema,
            z
              .any()
              .meta({
                description:
                  'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
              }),
          )
          .exactOptional(),
        AnalysisTypes: z
          .intersection(
            AnalysisTypesSchema,
            z
              .any()
              .meta({
                description:
                  'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
      }),
    ClientRequestToken: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
      })
      .exactOptional(),
  }),
  response: CreateCodeReviewResponseSchema,
})

export const getCodereviewsCodeReviewArnHandler = defineHandler({
  param: z.object({
    CodeReviewArn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
      .min(1)
      .max(1600),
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
  response: DescribeCodeReviewResponseSchema,
})

export const getCodereviewsCodeReviewArnRecommendationsHandler = defineHandler({
  param: z.object({
    CodeReviewArn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
      .min(1)
      .max(1600),
  }),
  query: z.object({
    NextToken: z.string().min(1).max(2048).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(300),
      )
      .exactOptional(),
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
  response: ListRecommendationsResponseSchema,
})

export const getFeedbackCodeReviewArnRecommendationIdHandler = defineHandler({
  param: z.object({
    CodeReviewArn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
      .min(1)
      .max(1600),
  }),
  query: z.object({
    RecommendationId: z.string().min(1).max(64),
    UserId: z.string().min(1).max(256).exactOptional(),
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
  response: DescribeRecommendationFeedbackResponseSchema,
})

export const getFeedbackCodeReviewArnRecommendationFeedbackHandler = defineHandler({
  param: z.object({
    CodeReviewArn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
      .min(1)
      .max(1600),
  }),
  query: z.object({
    NextToken: z.string().min(1).max(2048).exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    UserIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(UserIdSchema).min(1).max(100),
      )
      .exactOptional(),
    RecommendationIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RecommendationIdSchema).min(1).max(100),
      )
      .exactOptional(),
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
  response: ListRecommendationFeedbackResponseSchema,
})

export const putFeedbackHandler = defineHandler({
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
    CodeReviewArn: z
      .string()
      .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
      .min(1)
      .max(1600)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
      }),
    RecommendationId: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
      }),
    Reactions: z
      .array(ReactionSchema)
      .min(0)
      .max(1)
      .meta({
        description:
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
      }),
  }),
  response: PutRecommendationFeedbackResponseSchema,
})

export const getCodereviewsTypeHandler = defineHandler({
  query: z.object({
    ProviderTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProviderTypeSchema).min(1).max(3),
      )
      .exactOptional(),
    States: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(JobStateSchema).min(1).max(3),
      )
      .exactOptional(),
    RepositoryNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(NameSchema).min(1).max(100),
      )
      .exactOptional(),
    Type: z.enum(['PullRequest', 'RepositoryAnalysis']),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    NextToken: z.string().min(1).max(2048).exactOptional(),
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
  response: ListCodeReviewsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      )
      .min(1)
      .max(1600),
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
        /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      )
      .min(1)
      .max(1600),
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
      .meta({
        description:
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({
    resourceArn: z
      .string()
      .regex(
        /^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      )
      .min(1)
      .max(1600),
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
