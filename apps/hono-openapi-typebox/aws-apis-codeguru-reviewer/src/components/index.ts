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

export const AssociationIdSchema = Type.String({
  ref: 'AssociationId',
  minLength: 1,
  maxLength: 64,
})

export type AssociationId = Static<typeof AssociationIdSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
  minLength: 1,
  maxLength: 1600,
})

export type Arn = Static<typeof ArnSchema>

export const ConnectionArnSchema = Type.String({
  ref: 'ConnectionArn',
  pattern: 'arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+',
  minLength: 0,
  maxLength: 256,
})

export type ConnectionArn = Static<typeof ConnectionArnSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^\\S[\\w.-]*$',
  minLength: 1,
  maxLength: 100,
})

export type Name = Static<typeof NameSchema>

export const OwnerSchema = Type.String({
  ref: 'Owner',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export type Owner = Static<typeof OwnerSchema>

export const ProviderTypeSchema = Type.Union(
  [
    Type.Literal('CodeCommit'),
    Type.Literal('GitHub'),
    Type.Literal('Bitbucket'),
    Type.Literal('GitHubEnterpriseServer'),
    Type.Literal('S3Bucket'),
  ],
  { ref: 'ProviderType' },
)

export type ProviderType = Static<typeof ProviderTypeSchema>

export const RepositoryAssociationStateSchema = Type.Union(
  [
    Type.Literal('Associated'),
    Type.Literal('Associating'),
    Type.Literal('Failed'),
    Type.Literal('Disassociating'),
    Type.Literal('Disassociated'),
  ],
  { ref: 'RepositoryAssociationState' },
)

export type RepositoryAssociationState = Static<typeof RepositoryAssociationStateSchema>

export const StateReasonSchema = Type.String({ ref: 'StateReason', minLength: 0, maxLength: 256 })

export type StateReason = Static<typeof StateReasonSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const KMSKeyIdSchema = Type.String({
  ref: 'KMSKeyId',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 2048,
})

export type KMSKeyId = Static<typeof KMSKeyIdSchema>

export const EncryptionOptionSchema = Type.Union(
  [Type.Literal('AWS_OWNED_CMK'), Type.Literal('CUSTOMER_MANAGED_CMK')],
  { ref: 'EncryptionOption' },
)

export type EncryptionOption = Static<typeof EncryptionOptionSchema>

export const KMSKeyDetailsSchema = Type.Object(
  {
    KMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services KMS key that is associated with a repository association.',
        }),
      ]),
    ),
    EncryptionOption: Type.Optional(
      Type.Intersect([
        EncryptionOptionSchema,
        Type.Any({
          description:
            'The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'KMSKeyDetails',
    description:
      '<p>An object that contains:</p> <ul> <li> <p>The encryption option for a repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with a repository association.</p> </li> </ul>',
  },
)

export type KMSKeyDetails = Static<typeof KMSKeyDetailsSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '^\\S(.*\\S)?$',
  minLength: 3,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const SourceCodeArtifactsObjectKeySchema = Type.String({
  ref: 'SourceCodeArtifactsObjectKey',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1024,
})

export type SourceCodeArtifactsObjectKey = Static<typeof SourceCodeArtifactsObjectKeySchema>

export const BuildArtifactsObjectKeySchema = Type.String({
  ref: 'BuildArtifactsObjectKey',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1024,
})

export type BuildArtifactsObjectKey = Static<typeof BuildArtifactsObjectKeySchema>

export const CodeArtifactsSchema = Type.Object(
  {
    SourceCodeArtifactsObjectKey: Type.Intersect([
      SourceCodeArtifactsObjectKeySchema,
      Type.Any({
        description:
          'The S3 object key for a source code .zip file. This is required for all code reviews.',
      }),
    ]),
    BuildArtifactsObjectKey: Type.Optional(
      Type.Intersect([
        BuildArtifactsObjectKeySchema,
        Type.Any({
          description:
            'The S3 object key for a build artifacts .zip file that contains .jar or .class files. This is required for a code review with security analysis. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/working-with-cicd.html">Create code reviews with GitHub Actions</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeArtifacts',
    description:
      '<p>Code artifacts are source code artifacts and build artifacts used in a repository analysis or a pull request review.</p> <ul> <li> <p>Source code artifacts are source code files in a Git repository that are compressed into a .zip file.</p> </li> <li> <p>Build artifacts are .jar or .class files that are compressed in a .zip file.</p> </li> </ul>',
  },
)

export type CodeArtifacts = Static<typeof CodeArtifactsSchema>

export const S3RepositoryDetailsSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({
          description:
            'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
        }),
      ]),
    ),
    CodeArtifacts: Type.Optional(
      Type.Intersect([
        CodeArtifactsSchema,
        Type.Any({
          description:
            'A <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object key for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3RepositoryDetails',
    description:
      'Specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object that contains the S3 object keys for a source code .zip file and for a build artifacts .zip file that contains .jar or .class files.',
  },
)

export type S3RepositoryDetails = Static<typeof S3RepositoryDetailsSchema>

export const RepositoryAssociationSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({ description: 'The ID of the repository association.' }),
      ]),
    ),
    AssociationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) identifying the repository association.',
        }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the repository.' })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description:
            'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
        }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({ description: 'The provider type of the repository association.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        RepositoryAssociationStateSchema,
        Type.Any({
          description:
            '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StateReasonSchema,
        Type.Any({
          description: 'A description of why the repository association is in the current state.',
        }),
      ]),
    ),
    LastUpdatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the repository association was last updated.',
        }),
      ]),
    ),
    CreatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the repository association was created.',
        }),
      ]),
    ),
    KMSKeyDetails: Type.Optional(
      Type.Intersect([
        KMSKeyDetailsSchema,
        Type.Any({
          description:
            '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
        }),
      ]),
    ),
    S3RepositoryDetails: Type.Optional(S3RepositoryDetailsSchema),
  },
  {
    ref: 'RepositoryAssociation',
    description:
      'Information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_DescribeRepositoryAssociation.html">DescribeRepositoryAssociation</a> operation returns a <code>RepositoryAssociation</code> object.',
  },
)

export type RepositoryAssociation = Static<typeof RepositoryAssociationSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const AssociateRepositoryResponseSchema = Type.Object(
  {
    RepositoryAssociation: Type.Optional(
      Type.Intersect([
        RepositoryAssociationSchema,
        Type.Any({ description: 'Information about the repository association.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateRepositoryResponse' },
)

export type AssociateRepositoryResponse = Static<typeof AssociateRepositoryResponseSchema>

export const CodeCommitRepositorySchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the Amazon Web Services CodeCommit repository. For more information, see <a href="https://docs.aws.amazon.com/codecommit/latest/APIReference/API_GetRepository.html#CodeCommit-GetRepository-request-repositoryName">repositoryName</a> in the <i>Amazon Web Services CodeCommit API Reference</i>.',
      }),
    ]),
  },
  {
    ref: 'CodeCommitRepository',
    description:
      'Information about an Amazon Web Services CodeCommit repository. The CodeCommit repository must be in the same Amazon Web Services Region and Amazon Web Services account where its CodeGuru Reviewer code reviews are configured.',
  },
)

export type CodeCommitRepository = Static<typeof CodeCommitRepositorySchema>

export const ThirdPartySourceRepositorySchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the third party source repository.' }),
    ]),
    ConnectionArn: Type.Intersect([
      ConnectionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
      }),
    ]),
    Owner: Type.Intersect([
      OwnerSchema,
      Type.Any({
        description:
          'The owner of the repository. For a GitHub, GitHub Enterprise, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, this can be the username or Amazon Web Services account ID ',
      }),
    ]),
  },
  {
    ref: 'ThirdPartySourceRepository',
    description:
      'Information about a third-party source repository connected to CodeGuru Reviewer.',
  },
)

export type ThirdPartySourceRepository = Static<typeof ThirdPartySourceRepositorySchema>

export const S3RepositorySchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the repository in the S3 bucket.' }),
    ]),
    BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({
        description:
          'The name of the S3 bucket used for associating a new S3 repository. It must begin with <code>codeguru-reviewer-</code>. ',
      }),
    ]),
  },
  { ref: 'S3Repository', description: 'Information about a repository in an S3 bucket.' },
)

export type S3Repository = Static<typeof S3RepositorySchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const JobStateSchema = Type.Union(
  [
    Type.Literal('Completed'),
    Type.Literal('Pending'),
    Type.Literal('Failed'),
    Type.Literal('Deleting'),
  ],
  { ref: 'JobState' },
)

export type JobState = Static<typeof JobStateSchema>

export const TypeSchema = Type.Union(
  [Type.Literal('PullRequest'), Type.Literal('RepositoryAnalysis')],
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const PullRequestIdSchema = Type.String({
  ref: 'PullRequestId',
  minLength: 1,
  maxLength: 64,
})

export type PullRequestId = Static<typeof PullRequestIdSchema>

export const CommitIdSchema = Type.String({ ref: 'CommitId', minLength: 6, maxLength: 64 })

export type CommitId = Static<typeof CommitIdSchema>

export const CommitDiffSourceCodeTypeSchema = Type.Object(
  {
    SourceCommit: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The SHA of the source commit used to generate a commit diff. This field is required for a pull request code review.',
        }),
      ]),
    ),
    DestinationCommit: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The SHA of the destination commit used to generate a commit diff. This field is required for a pull request code review.',
        }),
      ]),
    ),
    MergeBaseCommit: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({ description: 'The SHA of the merge base of a commit.' }),
      ]),
    ),
  },
  {
    ref: 'CommitDiffSourceCodeType',
    description:
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the commit diff for a pull request on an associated repository. The <code>SourceCommit</code> and <code>DestinationCommit</code> fields are required to do a pull request code review.',
  },
)

export type CommitDiffSourceCodeType = Static<typeof CommitDiffSourceCodeTypeSchema>

export const BranchNameSchema = Type.String({ ref: 'BranchName', minLength: 1, maxLength: 256 })

export type BranchName = Static<typeof BranchNameSchema>

export const RepositoryHeadSourceCodeTypeSchema = Type.Object(
  {
    BranchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({
        description:
          'The name of the branch in an associated repository. The <code>RepositoryHeadSourceCodeType</code> specifies the tip of this branch.',
      }),
    ]),
  },
  {
    ref: 'RepositoryHeadSourceCodeType',
    description:
      'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
  },
)

export type RepositoryHeadSourceCodeType = Static<typeof RepositoryHeadSourceCodeTypeSchema>

export const BranchDiffSourceCodeTypeSchema = Type.Object(
  {
    SourceBranchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The source branch for a diff in an associated repository.' }),
    ]),
    DestinationBranchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The destination branch for a diff in an associated repository.' }),
    ]),
  },
  {
    ref: 'BranchDiffSourceCodeType',
    description:
      'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a code diff between a source and destination branch in an associated repository.',
  },
)

export type BranchDiffSourceCodeType = Static<typeof BranchDiffSourceCodeTypeSchema>

export const S3BucketRepositorySchema = Type.Object(
  {
    Name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the repository when the <code>ProviderType</code> is <code>S3Bucket</code>.',
      }),
    ]),
    Details: Type.Optional(
      Type.Intersect([
        S3RepositoryDetailsSchema,
        Type.Any({
          description:
            'An <code>S3RepositoryDetails</code> object that specifies the name of an S3 bucket and a <code>CodeArtifacts</code> object. The <code>CodeArtifacts</code> object includes the S3 object keys for a source code .zip file and for a build artifacts .zip file.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3BucketRepository',
    description:
      'Information about an associated repository in an S3 bucket. The associated repository contains a source code .zip file and a build artifacts .zip file that contains .jar or .class files.',
  },
)

export type S3BucketRepository = Static<typeof S3BucketRepositorySchema>

export const RequestIdSchema = Type.String({ ref: 'RequestId', minLength: 1, maxLength: 64 })

export type RequestId = Static<typeof RequestIdSchema>

export const RequesterSchema = Type.String({
  ref: 'Requester',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export type Requester = Static<typeof RequesterSchema>

export const EventNameSchema = Type.String({
  ref: 'EventName',
  pattern: '^[ \\-A-Z_a-z]+$',
  minLength: 1,
  maxLength: 32,
})

export type EventName = Static<typeof EventNameSchema>

export const EventStateSchema = Type.String({
  ref: 'EventState',
  pattern: '^[ \\-A-Z_a-z]+$',
  minLength: 1,
  maxLength: 32,
})

export type EventState = Static<typeof EventStateSchema>

export const EventInfoSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EventNameSchema,
        Type.Any({
          description:
            'The name of the event. The possible names are <code>pull_request</code>, <code>workflow_dispatch</code>, <code>schedule</code>, and <code>push</code> ',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EventStateSchema,
        Type.Any({
          description: 'The state of an event. The state might be open, closed, or another state.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventInfo',
    description:
      'Information about an event. The event might be a push, pull request, scheduled request, or another type of event.',
  },
)

export type EventInfo = Static<typeof EventInfoSchema>

export const VendorNameSchema = Type.Union(
  [Type.Literal('GitHub'), Type.Literal('GitLab'), Type.Literal('NativeS3')],
  { ref: 'VendorName' },
)

export type VendorName = Static<typeof VendorNameSchema>

export const RequestMetadataSchema = Type.Object(
  {
    RequestId: Type.Optional(
      Type.Intersect([
        RequestIdSchema,
        Type.Any({
          description: 'The ID of the request. This is required for a pull request code review.',
        }),
      ]),
    ),
    Requester: Type.Optional(
      Type.Intersect([
        RequesterSchema,
        Type.Any({
          description:
            'An identifier, such as a name or account ID, that is associated with the requester. The <code>Requester</code> is used to capture the <code>author/actor</code> name of the event request.',
        }),
      ]),
    ),
    EventInfo: Type.Optional(
      Type.Intersect([
        EventInfoSchema,
        Type.Any({ description: 'Information about the event associated with a code review.' }),
      ]),
    ),
    VendorName: Type.Optional(
      Type.Intersect([
        VendorNameSchema,
        Type.Any({
          description:
            'The name of the repository vendor used to upload code to an S3 bucket for a CI/CD code review. For example, if code and artifacts are uploaded to an S3 bucket for a CI/CD code review by GitHub scripts from a GitHub repository, then the repository association\'s <code>ProviderType</code> is <code>S3Bucket</code> and the CI/CD repository vendor name is GitHub. For more information, see the definition for <code>ProviderType</code> in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RequestMetadata',
    description:
      'Metadata that is associated with a code review. This applies to both pull request and repository analysis code reviews.',
  },
)

export type RequestMetadata = Static<typeof RequestMetadataSchema>

export const SourceCodeTypeSchema = Type.Object(
  {
    CommitDiff: Type.Optional(
      Type.Intersect([
        CommitDiffSourceCodeTypeSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a commit diff created by a pull request on an associated repository.',
        }),
      ]),
    ),
    RepositoryHead: Type.Optional(RepositoryHeadSourceCodeTypeSchema),
    BranchDiff: Type.Optional(
      Type.Intersect([
        BranchDiffSourceCodeTypeSchema,
        Type.Any({
          description:
            'A type of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies a source branch name and a destination branch name in an associated repository.',
        }),
      ]),
    ),
    S3BucketRepository: Type.Optional(
      Type.Intersect([
        S3BucketRepositorySchema,
        Type.Any({
          description:
            'Information about an associated repository in an S3 bucket that includes its name and an <code>S3RepositoryDetails</code> object. The <code>S3RepositoryDetails</code> object includes the name of an S3 bucket, an S3 key for a source code .zip file, and an S3 key for a build artifacts .zip file. <code>S3BucketRepository</code> is required in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> for <code>S3BucketRepository</code> based code reviews.',
        }),
      ]),
    ),
    RequestMetadata: Type.Optional(
      Type.Intersect([
        RequestMetadataSchema,
        Type.Any({
          description:
            'Metadata that is associated with a code review. This applies to any type of code review supported by CodeGuru Reviewer. The <code>RequestMetadaa</code> field captures any event metadata. For example, it might capture metadata associated with an event trigger, such as a push or a pull request.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceCodeType',
    description: 'Specifies the source code that is analyzed in a code review.',
  },
)

export type SourceCodeType = Static<typeof SourceCodeTypeSchema>

export const AssociationArnSchema = Type.String({
  ref: 'AssociationArn',
  pattern:
    '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
  minLength: 1,
  maxLength: 1600,
})

export type AssociationArn = Static<typeof AssociationArnSchema>

export const LinesOfCodeCountSchema = Type.Integer({ ref: 'LinesOfCodeCount' })

export type LinesOfCodeCount = Static<typeof LinesOfCodeCountSchema>

export const FindingsCountSchema = Type.Integer({ ref: 'FindingsCount' })

export type FindingsCount = Static<typeof FindingsCountSchema>

export const MetricsSchema = Type.Object(
  {
    MeteredLinesOfCodeCount: Type.Optional(
      Type.Intersect([
        LinesOfCodeCountSchema,
        Type.Any({
          description:
            ' <code>MeteredLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened. This does not include non-code lines such as comments and blank lines.',
        }),
      ]),
    ),
    SuppressedLinesOfCodeCount: Type.Optional(
      Type.Intersect([
        LinesOfCodeCountSchema,
        Type.Any({
          description:
            ' <code>SuppressedLinesOfCodeCount</code> is the number of lines of code in the repository where the code review happened that CodeGuru Reviewer did not analyze. The lines suppressed in the analysis is based on the <code>excludeFiles</code> variable in the <code>aws-codeguru-reviewer.yml</code> file. This number does not include non-code lines such as comments and blank lines. ',
        }),
      ]),
    ),
    FindingsCount: Type.Optional(
      Type.Intersect([
        FindingsCountSchema,
        Type.Any({ description: 'Total number of recommendations found in the code review.' }),
      ]),
    ),
  },
  { ref: 'Metrics', description: 'Information about the statistics from the code review.' },
)

export type Metrics = Static<typeof MetricsSchema>

export const AnalysisTypeSchema = Type.Union(
  [Type.Literal('Security'), Type.Literal('CodeQuality')],
  { ref: 'AnalysisType' },
)

export type AnalysisType = Static<typeof AnalysisTypeSchema>

export const AnalysisTypesSchema = Type.Array(AnalysisTypeSchema, { ref: 'AnalysisTypes' })

export type AnalysisTypes = Static<typeof AnalysisTypesSchema>

export const ConfigFileStateSchema = Type.Union(
  [Type.Literal('Present'), Type.Literal('Absent'), Type.Literal('PresentWithErrors')],
  { ref: 'ConfigFileState' },
)

export type ConfigFileState = Static<typeof ConfigFileStateSchema>

export const CodeReviewSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the code review.' })]),
    ),
    CodeReviewArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        }),
      ]),
    ),
    RepositoryName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the repository.' })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description:
            'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
        }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({
          description:
            'The type of repository that contains the reviewed code (for example, GitHub or Bitbucket).',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        JobStateSchema,
        Type.Any({
          description:
            '<p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
        }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        StateReasonSchema,
        Type.Any({ description: 'The reason for the state of the code review.' }),
      ]),
    ),
    CreatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the code review was created.',
        }),
      ]),
    ),
    LastUpdatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the code review was last updated.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([TypeSchema, Type.Any({ description: 'The type of code review.' })]),
    ),
    PullRequestId: Type.Optional(
      Type.Intersect([
        PullRequestIdSchema,
        Type.Any({ description: 'The pull request ID for the code review.' }),
      ]),
    ),
    SourceCodeType: Type.Optional(
      Type.Intersect([
        SourceCodeTypeSchema,
        Type.Any({ description: 'The type of the source code for the code review.' }),
      ]),
    ),
    AssociationArn: Type.Optional(
      Type.Intersect([
        AssociationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> that contains the reviewed source code. You can retrieve associated repository ARNs by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({ description: 'The statistics from the code review.' }),
      ]),
    ),
    AnalysisTypes: Type.Optional(
      Type.Intersect([
        AnalysisTypesSchema,
        Type.Any({
          description:
            'The types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
        }),
      ]),
    ),
    ConfigFileState: Type.Optional(
      Type.Intersect([
        ConfigFileStateSchema,
        Type.Any({
          description:
            "The state of the <code>aws-codeguru-reviewer.yml</code> configuration file that allows the configuration of the CodeGuru Reviewer analysis. The file either exists, doesn't exist, or exists with errors at the root directory of your repository.",
        }),
      ]),
    ),
  },
  {
    ref: 'CodeReview',
    description:
      'Information about a code review. A code review belongs to the associated repository that contains the reviewed code.',
  },
)

export type CodeReview = Static<typeof CodeReviewSchema>

export const CreateCodeReviewResponseSchema = Type.Object(
  { CodeReview: Type.Optional(CodeReviewSchema) },
  { ref: 'CreateCodeReviewResponse' },
)

export type CreateCodeReviewResponse = Static<typeof CreateCodeReviewResponseSchema>

export const RepositoryAnalysisSchema = Type.Object(
  {
    RepositoryHead: Type.Optional(
      Type.Intersect([
        RepositoryHeadSourceCodeTypeSchema,
        Type.Any({
          description:
            'A <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_SourceCodeType">SourceCodeType</a> that specifies the tip of a branch in an associated repository.',
        }),
      ]),
    ),
    SourceCodeType: Type.Optional(SourceCodeTypeSchema),
  },
  {
    ref: 'RepositoryAnalysis',
    description:
      'A code review type that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN when you call <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
  },
)

export type RepositoryAnalysis = Static<typeof RepositoryAnalysisSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DescribeCodeReviewResponseSchema = Type.Object(
  {
    CodeReview: Type.Optional(
      Type.Intersect([
        CodeReviewSchema,
        Type.Any({ description: 'Information about the code review.' }),
      ]),
    ),
  },
  { ref: 'DescribeCodeReviewResponse' },
)

export type DescribeCodeReviewResponse = Static<typeof DescribeCodeReviewResponseSchema>

export const RecommendationIdSchema = Type.String({
  ref: 'RecommendationId',
  minLength: 1,
  maxLength: 64,
})

export type RecommendationId = Static<typeof RecommendationIdSchema>

export const ReactionSchema = Type.Union([Type.Literal('ThumbsUp'), Type.Literal('ThumbsDown')], {
  ref: 'Reaction',
})

export type Reaction = Static<typeof ReactionSchema>

export const ReactionsSchema = Type.Array(ReactionSchema, {
  ref: 'Reactions',
  minItems: 0,
  maxItems: 1,
})

export type Reactions = Static<typeof ReactionsSchema>

export const UserIdSchema = Type.String({ ref: 'UserId', minLength: 1, maxLength: 256 })

export type UserId = Static<typeof UserIdSchema>

export const RecommendationFeedbackSchema = Type.Object(
  {
    CodeReviewArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        }),
      ]),
    ),
    RecommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIdSchema,
        Type.Any({
          description:
            'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
        }),
      ]),
    ),
    Reactions: Type.Optional(
      Type.Intersect([
        ReactionsSchema,
        Type.Any({
          description:
            'List for storing reactions. Reactions are utf-8 text code for emojis. You can send an empty list to clear off all your feedback.',
        }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({
          description:
            '<p>The ID of the user that made the API call.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
        }),
      ]),
    ),
    CreatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The time at which the feedback was created.' }),
      ]),
    ),
    LastUpdatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The time at which the feedback was last updated.' }),
      ]),
    ),
  },
  { ref: 'RecommendationFeedback', description: 'Information about the recommendation feedback.' },
)

export type RecommendationFeedback = Static<typeof RecommendationFeedbackSchema>

export const DescribeRecommendationFeedbackResponseSchema = Type.Object(
  {
    RecommendationFeedback: Type.Optional(
      Type.Intersect([
        RecommendationFeedbackSchema,
        Type.Any({ description: 'The recommendation feedback given by the user.' }),
      ]),
    ),
  },
  { ref: 'DescribeRecommendationFeedbackResponse' },
)

export type DescribeRecommendationFeedbackResponse = Static<
  typeof DescribeRecommendationFeedbackResponseSchema
>

export const DescribeRepositoryAssociationResponseSchema = Type.Object(
  {
    RepositoryAssociation: Type.Optional(
      Type.Intersect([
        RepositoryAssociationSchema,
        Type.Any({ description: 'Information about the repository association.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRepositoryAssociationResponse' },
)

export type DescribeRepositoryAssociationResponse = Static<
  typeof DescribeRepositoryAssociationResponseSchema
>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const DisassociateRepositoryResponseSchema = Type.Object(
  {
    RepositoryAssociation: Type.Optional(
      Type.Intersect([
        RepositoryAssociationSchema,
        Type.Any({ description: 'Information about the disassociated repository.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateRepositoryResponse' },
)

export type DisassociateRepositoryResponse = Static<typeof DisassociateRepositoryResponseSchema>

export const MetricsSummarySchema = Type.Object(
  {
    MeteredLinesOfCodeCount: Type.Optional(
      Type.Intersect([
        LinesOfCodeCountSchema,
        Type.Any({
          description:
            'Lines of code metered in the code review. For the initial code review pull request and all subsequent revisions, this includes all lines of code in the files added to the pull request. In subsequent revisions, for files that already existed in the pull request, this includes only the changed lines of code. In both cases, this does not include non-code lines such as comments and import statements. For example, if you submit a pull request containing 5 files, each with 500 lines of code, and in a subsequent revision you added a new file with 200 lines of code, and also modified a total of 25 lines across the initial 5 files, <code>MeteredLinesOfCodeCount</code> includes the first 5 files (5 * 500 = 2,500 lines), the new file (200 lines) and the 25 changed lines of code for a total of 2,725 lines of code.',
        }),
      ]),
    ),
    SuppressedLinesOfCodeCount: Type.Optional(
      Type.Intersect([
        LinesOfCodeCountSchema,
        Type.Any({
          description:
            'Lines of code suppressed in the code review based on the <code>excludeFiles</code> element in the <code>aws-codeguru-reviewer.yml</code> file. For full repository analyses, this number includes all lines of code in the files that are suppressed. For pull requests, this number only includes the <i>changed</i> lines of code that are suppressed. In both cases, this number does not include non-code lines such as comments and import statements. For example, if you initiate a full repository analysis on a repository containing 5 files, each file with 100 lines of code, and 2 files are listed as excluded in the <code>aws-codeguru-reviewer.yml</code> file, then <code>SuppressedLinesOfCodeCount</code> returns 200 (2 * 100) as the total number of lines of code suppressed. However, if you submit a pull request for the same repository, then <code>SuppressedLinesOfCodeCount</code> only includes the lines in the 2 files that changed. If only 1 of the 2 files changed in the pull request, then <code>SuppressedLinesOfCodeCount</code> returns 100 (1 * 100) as the total number of lines of code suppressed.',
        }),
      ]),
    ),
    FindingsCount: Type.Optional(
      Type.Intersect([
        FindingsCountSchema,
        Type.Any({ description: 'Total number of recommendations found in the code review.' }),
      ]),
    ),
  },
  { ref: 'MetricsSummary', description: 'Information about metrics summaries.' },
)

export type MetricsSummary = Static<typeof MetricsSummarySchema>

export const CodeReviewSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the code review.' })]),
    ),
    CodeReviewArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        }),
      ]),
    ),
    RepositoryName: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the repository.' })]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description:
            'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
        }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({ description: 'The provider type of the repository association.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        JobStateSchema,
        Type.Any({
          description:
            '<p>The state of the code review.</p> <p>The valid code review states are:</p> <ul> <li> <p> <code>Completed</code>: The code review is complete.</p> </li> <li> <p> <code>Pending</code>: The code review started and has not completed or failed.</p> </li> <li> <p> <code>Failed</code>: The code review failed.</p> </li> <li> <p> <code>Deleting</code>: The code review is being deleted.</p> </li> </ul>',
        }),
      ]),
    ),
    CreatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the code review was created.',
        }),
      ]),
    ),
    LastUpdatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, when the code review was last updated.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([TypeSchema, Type.Any({ description: 'The type of the code review.' })]),
    ),
    PullRequestId: Type.Optional(
      Type.Intersect([
        PullRequestIdSchema,
        Type.Any({ description: 'The pull request ID for the code review.' }),
      ]),
    ),
    MetricsSummary: Type.Optional(
      Type.Intersect([
        MetricsSummarySchema,
        Type.Any({ description: 'The statistics from the code review.' }),
      ]),
    ),
    SourceCodeType: Type.Optional(SourceCodeTypeSchema),
  },
  { ref: 'CodeReviewSummary', description: 'Information about the summary of the code review.' },
)

export type CodeReviewSummary = Static<typeof CodeReviewSummarySchema>

export const CodeReviewSummariesSchema = Type.Array(CodeReviewSummarySchema, {
  ref: 'CodeReviewSummaries',
})

export type CodeReviewSummaries = Static<typeof CodeReviewSummariesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 2048 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListCodeReviewsResponseSchema = Type.Object(
  {
    CodeReviewSummaries: Type.Optional(
      Type.Intersect([
        CodeReviewSummariesSchema,
        Type.Any({ description: 'A list of code reviews that meet the criteria of the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListCodeReviewsResponse' },
)

export type ListCodeReviewsResponse = Static<typeof ListCodeReviewsResponseSchema>

export const RecommendationFeedbackSummarySchema = Type.Object(
  {
    RecommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIdSchema,
        Type.Any({
          description:
            'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
        }),
      ]),
    ),
    Reactions: Type.Optional(
      Type.Intersect([
        ReactionsSchema,
        Type.Any({
          description: 'List for storing reactions. Reactions are utf-8 text code for emojis.',
        }),
      ]),
    ),
    UserId: Type.Optional(
      Type.Intersect([
        UserIdSchema,
        Type.Any({
          description:
            '<p>The ID of the user that gave the feedback.</p> <p> The <code>UserId</code> is an IAM principal that can be specified as an Amazon Web Services account ID or an Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html#Principal_specifying"> Specifying a Principal</a> in the <i>Amazon Web Services Identity and Access Management User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RecommendationFeedbackSummary',
    description: 'Information about recommendation feedback summaries.',
  },
)

export type RecommendationFeedbackSummary = Static<typeof RecommendationFeedbackSummarySchema>

export const RecommendationFeedbackSummariesSchema = Type.Array(
  RecommendationFeedbackSummarySchema,
  { ref: 'RecommendationFeedbackSummaries' },
)

export type RecommendationFeedbackSummaries = Static<typeof RecommendationFeedbackSummariesSchema>

export const ListRecommendationFeedbackResponseSchema = Type.Object(
  {
    RecommendationFeedbackSummaries: Type.Optional(
      Type.Intersect([
        RecommendationFeedbackSummariesSchema,
        Type.Any({
          description: 'Recommendation feedback summaries corresponding to the code review ARN.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecommendationFeedbackResponse' },
)

export type ListRecommendationFeedbackResponse = Static<
  typeof ListRecommendationFeedbackResponseSchema
>

export const FilePathSchema = Type.String({ ref: 'FilePath', minLength: 1, maxLength: 1024 })

export type FilePath = Static<typeof FilePathSchema>

export const LineNumberSchema = Type.Integer({ ref: 'LineNumber' })

export type LineNumber = Static<typeof LineNumberSchema>

export const TextSchema = Type.String({ ref: 'Text', minLength: 1, maxLength: 5000 })

export type Text = Static<typeof TextSchema>

export const RecommendationCategorySchema = Type.Union(
  [
    Type.Literal('AWSBestPractices'),
    Type.Literal('AWSCloudFormationIssues'),
    Type.Literal('DuplicateCode'),
    Type.Literal('CodeMaintenanceIssues'),
    Type.Literal('ConcurrencyIssues'),
    Type.Literal('InputValidations'),
    Type.Literal('PythonBestPractices'),
    Type.Literal('JavaBestPractices'),
    Type.Literal('ResourceLeaks'),
    Type.Literal('SecurityIssues'),
    Type.Literal('CodeInconsistencies'),
  ],
  { ref: 'RecommendationCategory' },
)

export type RecommendationCategory = Static<typeof RecommendationCategorySchema>

export const RuleIdSchema = Type.String({
  ref: 'RuleId',
  pattern: '^\\S+\\/[a-zA-Z0-9-]+@v\\d+\\.\\d+$',
  minLength: 1,
  maxLength: 64,
})

export type RuleId = Static<typeof RuleIdSchema>

export const RuleNameSchema = Type.String({
  ref: 'RuleName',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export type RuleName = Static<typeof RuleNameSchema>

export const ShortDescriptionSchema = Type.String({
  ref: 'ShortDescription',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 200,
})

export type ShortDescription = Static<typeof ShortDescriptionSchema>

export const LongDescriptionSchema = Type.String({
  ref: 'LongDescription',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1000,
})

export type LongDescription = Static<typeof LongDescriptionSchema>

export const RuleTagSchema = Type.String({
  ref: 'RuleTag',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 50,
})

export type RuleTag = Static<typeof RuleTagSchema>

export const RuleTagsSchema = Type.Array(RuleTagSchema, {
  ref: 'RuleTags',
  minItems: 1,
  maxItems: 20,
})

export type RuleTags = Static<typeof RuleTagsSchema>

export const RuleMetadataSchema = Type.Object(
  {
    RuleId: Type.Optional(
      Type.Intersect([RuleIdSchema, Type.Any({ description: 'The ID of the rule.' })]),
    ),
    RuleName: Type.Optional(
      Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    ),
    ShortDescription: Type.Optional(
      Type.Intersect([
        ShortDescriptionSchema,
        Type.Any({ description: 'A short description of the rule.' }),
      ]),
    ),
    LongDescription: Type.Optional(
      Type.Intersect([
        LongDescriptionSchema,
        Type.Any({ description: 'A long description of the rule.' }),
      ]),
    ),
    RuleTags: Type.Optional(
      Type.Intersect([
        RuleTagsSchema,
        Type.Any({ description: 'Tags that are associated with the rule.' }),
      ]),
    ),
  },
  {
    ref: 'RuleMetadata',
    description:
      "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
  },
)

export type RuleMetadata = Static<typeof RuleMetadataSchema>

export const SeveritySchema = Type.Union(
  [
    Type.Literal('Info'),
    Type.Literal('Low'),
    Type.Literal('Medium'),
    Type.Literal('High'),
    Type.Literal('Critical'),
  ],
  { ref: 'Severity' },
)

export type Severity = Static<typeof SeveritySchema>

export const RecommendationSummarySchema = Type.Object(
  {
    FilePath: Type.Optional(
      Type.Intersect([
        FilePathSchema,
        Type.Any({ description: 'Name of the file on which a recommendation is provided.' }),
      ]),
    ),
    RecommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIdSchema,
        Type.Any({
          description:
            'The recommendation ID that can be used to track the provided recommendations. Later on it can be used to collect the feedback.',
        }),
      ]),
    ),
    StartLine: Type.Optional(
      Type.Intersect([
        LineNumberSchema,
        Type.Any({
          description:
            'Start line from where the recommendation is applicable in the source commit or source branch.',
        }),
      ]),
    ),
    EndLine: Type.Optional(
      Type.Intersect([
        LineNumberSchema,
        Type.Any({
          description:
            'Last line where the recommendation is applicable in the source commit or source branch. For a single line comment the start line and end line values are the same.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        TextSchema,
        Type.Any({
          description:
            'A description of the recommendation generated by CodeGuru Reviewer for the lines of code between the start line and the end line.',
        }),
      ]),
    ),
    RecommendationCategory: Type.Optional(
      Type.Intersect([
        RecommendationCategorySchema,
        Type.Any({ description: 'The type of a recommendation.' }),
      ]),
    ),
    RuleMetadata: Type.Optional(
      Type.Intersect([
        RuleMetadataSchema,
        Type.Any({
          description:
            "Metadata about a rule. Rule metadata includes an ID, a name, a list of tags, and a short and long description. CodeGuru Reviewer uses rules to analyze code. A rule's recommendation is included in analysis results if code is detected that violates the rule.",
        }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        SeveritySchema,
        Type.Any({
          description: 'The severity of the issue in the code that generated this recommendation.',
        }),
      ]),
    ),
  },
  { ref: 'RecommendationSummary', description: 'Information about recommendations.' },
)

export type RecommendationSummary = Static<typeof RecommendationSummarySchema>

export const RecommendationSummariesSchema = Type.Array(RecommendationSummarySchema, {
  ref: 'RecommendationSummaries',
})

export type RecommendationSummaries = Static<typeof RecommendationSummariesSchema>

export const ListRecommendationsResponseSchema = Type.Object(
  {
    RecommendationSummaries: Type.Optional(
      Type.Intersect([
        RecommendationSummariesSchema,
        Type.Any({ description: 'List of recommendations for the requested code review.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'ListRecommendationsResponse' },
)

export type ListRecommendationsResponse = Static<typeof ListRecommendationsResponseSchema>

export const RepositoryAssociationSummarySchema = Type.Object(
  {
    AssociationArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.',
        }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an Amazon Web Services CodeStar Connections connection. Its format is <code>arn:aws:codestar-connections:region-id:aws-account_id:connection/connection-id</code>. For more information, see <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/API_Connection.html">Connection</a> in the <i>Amazon Web Services CodeStar Connections API Reference</i>.',
        }),
      ]),
    ),
    LastUpdatedTimeStamp: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The time, in milliseconds since the epoch, since the repository association was last updated.',
        }),
      ]),
    ),
    AssociationId: Type.Optional(
      Type.Intersect([
        AssociationIdSchema,
        Type.Any({ description: 'The repository association ID.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the repository association.' }),
      ]),
    ),
    Owner: Type.Optional(
      Type.Intersect([
        OwnerSchema,
        Type.Any({
          description:
            'The owner of the repository. For an Amazon Web Services CodeCommit repository, this is the Amazon Web Services account ID of the account that owns the repository. For a GitHub, GitHub Enterprise Server, or Bitbucket repository, this is the username for the account that owns the repository. For an S3 repository, it can be the username or Amazon Web Services account ID.',
        }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        ProviderTypeSchema,
        Type.Any({ description: 'The provider type of the repository association.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        RepositoryAssociationStateSchema,
        Type.Any({
          description:
            '<p>The state of the repository association.</p> <p>The valid repository association states are:</p> <ul> <li> <p> <b>Associated</b>: The repository association is complete.</p> </li> <li> <p> <b>Associating</b>: CodeGuru Reviewer is:</p> <ul> <li> <p>Setting up pull request notifications. This is required for pull requests to trigger a CodeGuru Reviewer review.</p> <note> <p>If your repository <code>ProviderType</code> is <code>GitHub</code>, <code>GitHub Enterprise Server</code>, or <code>Bitbucket</code>, CodeGuru Reviewer creates webhooks in your repository to trigger CodeGuru Reviewer reviews. If you delete these webhooks, reviews of code in your repository cannot be triggered.</p> </note> </li> <li> <p>Setting up source code access. This is required for CodeGuru Reviewer to securely clone code in your repository.</p> </li> </ul> </li> <li> <p> <b>Failed</b>: The repository failed to associate or disassociate.</p> </li> <li> <p> <b>Disassociating</b>: CodeGuru Reviewer is removing the repository\'s pull request notifications and source code access.</p> </li> <li> <p> <b>Disassociated</b>: CodeGuru Reviewer successfully disassociated the repository. You can create a new association with this repository if you want to review source code in it later. You can control access to code reviews created in anassociated repository with tags after it has been disassociated. For more information, see <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-ug/auth-and-access-control-using-tags.html">Using tags to control access to associated repositories</a> in the <i>Amazon CodeGuru Reviewer User Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'RepositoryAssociationSummary',
    description:
      'Summary information about a repository association. The <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a> operation returns a list of <code>RepositoryAssociationSummary</code> objects.',
  },
)

export type RepositoryAssociationSummary = Static<typeof RepositoryAssociationSummarySchema>

export const RepositoryAssociationSummariesSchema = Type.Array(RepositoryAssociationSummarySchema, {
  ref: 'RepositoryAssociationSummaries',
})

export type RepositoryAssociationSummaries = Static<typeof RepositoryAssociationSummariesSchema>

export const ListRepositoryAssociationsResponseSchema = Type.Object(
  {
    RepositoryAssociationSummaries: Type.Optional(
      Type.Intersect([
        RepositoryAssociationSummariesSchema,
        Type.Any({
          description: 'A list of repository associations that meet the criteria of the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListRecommendations</code> request. When the results of a <code>ListRecommendations</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
      ]),
    ),
  },
  { ref: 'ListRepositoryAssociationsResponse' },
)

export type ListRepositoryAssociationsResponse = Static<
  typeof ListRepositoryAssociationsResponseSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutRecommendationFeedbackResponseSchema = Type.Object(
  {},
  { ref: 'PutRecommendationFeedbackResponse' },
)

export type PutRecommendationFeedbackResponse = Static<
  typeof PutRecommendationFeedbackResponseSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const RepositorySchema = Type.Object(
  {
    CodeCommit: Type.Optional(
      Type.Intersect([
        CodeCommitRepositorySchema,
        Type.Any({
          description: 'Information about an Amazon Web Services CodeCommit repository.',
        }),
      ]),
    ),
    Bitbucket: Type.Optional(
      Type.Intersect([
        ThirdPartySourceRepositorySchema,
        Type.Any({ description: ' Information about a Bitbucket repository. ' }),
      ]),
    ),
    GitHubEnterpriseServer: Type.Optional(
      Type.Intersect([
        ThirdPartySourceRepositorySchema,
        Type.Any({ description: 'Information about a GitHub Enterprise Server repository.' }),
      ]),
    ),
    S3Bucket: Type.Optional(S3RepositorySchema),
  },
  {
    ref: 'Repository',
    description:
      'Information about an associated Amazon Web Services CodeCommit repository or an associated repository that is managed by Amazon Web Services CodeStar Connections (for example, Bitbucket). This <code>Repository</code> object is not used if your source code is in an associated GitHub repository.',
  },
)

export type Repository = Static<typeof RepositorySchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const AssociateRepositoryRequestSchema = Type.Object(
  {
    Repository: Type.Intersect([
      RepositorySchema,
      Type.Any({ description: 'The repository to associate.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate repository associations if there are failures and retries.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
        }),
      ]),
    ),
    KMSKeyDetails: Type.Optional(
      Type.Intersect([
        KMSKeyDetailsSchema,
        Type.Any({
          description:
            '<p>A <code>KMSKeyDetails</code> object that contains:</p> <ul> <li> <p>The encryption option for this repository association. It is either owned by Amazon Web Services Key Management Service (KMS) (<code>AWS_OWNED_CMK</code>) or customer managed (<code>CUSTOMER_MANAGED_CMK</code>).</p> </li> <li> <p>The ID of the Amazon Web Services KMS key that is associated with this repository association.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'AssociateRepositoryRequest' },
)

export type AssociateRepositoryRequest = Static<typeof AssociateRepositoryRequestSchema>

export const CodeReviewNameSchema = Type.String({
  ref: 'CodeReviewName',
  pattern: '[a-zA-Z0-9-_]*',
  minLength: 1,
  maxLength: 100,
})

export type CodeReviewName = Static<typeof CodeReviewNameSchema>

export const CodeReviewTypeSchema = Type.Object(
  {
    RepositoryAnalysis: Type.Intersect([
      RepositoryAnalysisSchema,
      Type.Any({
        description:
          'A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.',
      }),
    ]),
    AnalysisTypes: Type.Optional(
      Type.Intersect([
        AnalysisTypesSchema,
        Type.Any({
          description:
            'They types of analysis performed during a repository analysis or a pull request review. You can specify either <code>Security</code>, <code>CodeQuality</code>, or both.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeReviewType',
    description:
      '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
  },
)

export type CodeReviewType = Static<typeof CodeReviewTypeSchema>

export const CreateCodeReviewRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      CodeReviewNameSchema,
      Type.Any({
        description:
          'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
      }),
    ]),
    RepositoryAssociationArn: Type.Intersect([
      AssociationArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
      }),
    ]),
    Type: Type.Intersect([
      CodeReviewTypeSchema,
      Type.Any({
        description:
          'The type of code review to create. This is specified using a <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReviewType.html">CodeReviewType</a> object. You can create a code review only of type <code>RepositoryAnalysis</code>.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCodeReviewRequest' },
)

export type CreateCodeReviewRequest = Static<typeof CreateCodeReviewRequestSchema>

export const DescribeCodeReviewRequestSchema = Type.Object({}, { ref: 'DescribeCodeReviewRequest' })

export type DescribeCodeReviewRequest = Static<typeof DescribeCodeReviewRequestSchema>

export const DescribeRecommendationFeedbackRequestSchema = Type.Object(
  {},
  { ref: 'DescribeRecommendationFeedbackRequest' },
)

export type DescribeRecommendationFeedbackRequest = Static<
  typeof DescribeRecommendationFeedbackRequestSchema
>

export const DescribeRepositoryAssociationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeRepositoryAssociationRequest' },
)

export type DescribeRepositoryAssociationRequest = Static<
  typeof DescribeRepositoryAssociationRequestSchema
>

export const DisassociateRepositoryRequestSchema = Type.Object(
  {},
  { ref: 'DisassociateRepositoryRequest' },
)

export type DisassociateRepositoryRequest = Static<typeof DisassociateRepositoryRequestSchema>

export const JobStatesSchema = Type.Array(JobStateSchema, {
  ref: 'JobStates',
  minItems: 1,
  maxItems: 3,
})

export type JobStates = Static<typeof JobStatesSchema>

export const ListCodeReviewsMaxResultsSchema = Type.Integer({
  ref: 'ListCodeReviewsMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListCodeReviewsMaxResults = Static<typeof ListCodeReviewsMaxResultsSchema>

export const ProviderTypesSchema = Type.Array(ProviderTypeSchema, {
  ref: 'ProviderTypes',
  minItems: 1,
  maxItems: 3,
})

export type ProviderTypes = Static<typeof ProviderTypesSchema>

export const RepositoryNamesSchema = Type.Array(NameSchema, {
  ref: 'RepositoryNames',
  minItems: 1,
  maxItems: 100,
})

export type RepositoryNames = Static<typeof RepositoryNamesSchema>

export const ListCodeReviewsRequestSchema = Type.Object({}, { ref: 'ListCodeReviewsRequest' })

export type ListCodeReviewsRequest = Static<typeof ListCodeReviewsRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const UserIdsSchema = Type.Array(UserIdSchema, {
  ref: 'UserIds',
  minItems: 1,
  maxItems: 100,
})

export type UserIds = Static<typeof UserIdsSchema>

export const RecommendationIdsSchema = Type.Array(RecommendationIdSchema, {
  ref: 'RecommendationIds',
  minItems: 1,
  maxItems: 100,
})

export type RecommendationIds = Static<typeof RecommendationIdsSchema>

export const ListRecommendationFeedbackRequestSchema = Type.Object(
  {},
  { ref: 'ListRecommendationFeedbackRequest' },
)

export type ListRecommendationFeedbackRequest = Static<
  typeof ListRecommendationFeedbackRequestSchema
>

export const ListRecommendationsMaxResultsSchema = Type.Integer({
  ref: 'ListRecommendationsMaxResults',
  minimum: 1,
  maximum: 300,
})

export type ListRecommendationsMaxResults = Static<typeof ListRecommendationsMaxResultsSchema>

export const ListRecommendationsRequestSchema = Type.Object(
  {},
  { ref: 'ListRecommendationsRequest' },
)

export type ListRecommendationsRequest = Static<typeof ListRecommendationsRequestSchema>

export const RepositoryAssociationStatesSchema = Type.Array(RepositoryAssociationStateSchema, {
  ref: 'RepositoryAssociationStates',
  minItems: 1,
  maxItems: 5,
})

export type RepositoryAssociationStates = Static<typeof RepositoryAssociationStatesSchema>

export const NamesSchema = Type.Array(NameSchema, { ref: 'Names', minItems: 1, maxItems: 3 })

export type Names = Static<typeof NamesSchema>

export const OwnersSchema = Type.Array(OwnerSchema, { ref: 'Owners', minItems: 1, maxItems: 3 })

export type Owners = Static<typeof OwnersSchema>

export const ListRepositoryAssociationsRequestSchema = Type.Object(
  {},
  { ref: 'ListRepositoryAssociationsRequest' },
)

export type ListRepositoryAssociationsRequest = Static<
  typeof ListRepositoryAssociationsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutRecommendationFeedbackRequestSchema = Type.Object(
  {
    CodeReviewArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
      }),
    ]),
    RecommendationId: Type.Intersect([
      RecommendationIdSchema,
      Type.Any({
        description:
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
      }),
    ]),
    Reactions: Type.Intersect([
      ReactionsSchema,
      Type.Any({
        description:
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
      }),
    ]),
  },
  { ref: 'PutRecommendationFeedbackRequest' },
)

export type PutRecommendationFeedbackRequest = Static<typeof PutRecommendationFeedbackRequestSchema>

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
      Type.Any({
        description:
          '<p>An array of key-value pairs used to tag an associated repository. A tag is a custom attribute label with two parts:</p> <ul> <li> <p>A <i>tag key</i> (for example, <code>CostCenter</code>, <code>Environment</code>, <code>Project</code>, or <code>Secret</code>). Tag keys are case sensitive.</p> </li> <li> <p>An optional field known as a <i>tag value</i> (for example, <code>111122223333</code>, <code>Production</code>, or a team name). Omitting the tag value is the same as using an empty string. Like tag keys, tag values are case sensitive.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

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
