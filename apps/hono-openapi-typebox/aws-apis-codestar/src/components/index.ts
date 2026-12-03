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

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^[\\w:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const AssociateTeamMemberResultSchema = Type.Object(
  {
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'The user- or system-generated token from the initial request that can be used to repeat the request.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateTeamMemberResult' },
)

export type AssociateTeamMemberResult = Static<typeof AssociateTeamMemberResultSchema>

export const ProjectIdSchema = Type.String({
  ref: 'ProjectId',
  pattern: '^[a-z][a-z0-9-]+$',
  minLength: 2,
  maxLength: 15,
})

export type ProjectId = Static<typeof ProjectIdSchema>

export const UserArnSchema = Type.String({
  ref: 'UserArn',
  pattern:
    '^arn:aws:iam::\\d{12}:user(?:(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F))[\\w+=,.@-]+$',
  minLength: 32,
  maxLength: 95,
})

export type UserArn = Static<typeof UserArnSchema>

export const RoleSchema = Type.String({ ref: 'Role', pattern: '^(Owner|Viewer|Contributor)$' })

export type Role = Static<typeof RoleSchema>

export const RemoteAccessAllowedSchema = Type.Boolean({ ref: 'RemoteAccessAllowed' })

export type RemoteAccessAllowed = Static<typeof RemoteAccessAllowedSchema>

export const AssociateTeamMemberRequestSchema = Type.Object(
  {
    projectId: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project to which you will add the IAM user.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A user- or system-generated token that identifies the entity that requested the team member association to the project. This token can be used to repeat the request.',
        }),
      ]),
    ),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the IAM user you want to add to the AWS CodeStar project.',
      }),
    ]),
    projectRole: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The AWS CodeStar project role that will apply to this user. This role determines what actions a user can take in an AWS CodeStar project.',
      }),
    ]),
    remoteAccessAllowed: Type.Optional(
      Type.Intersect([
        RemoteAccessAllowedSchema,
        Type.Any({
          description:
            'Whether the team member is allowed to use an SSH public/private key pair to remotely access project resources, for example Amazon EC2 instances.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateTeamMemberRequest' },
)

export type AssociateTeamMemberRequest = Static<typeof AssociateTeamMemberRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ProjectNotFoundExceptionSchema = Type.Any({ ref: 'ProjectNotFoundException' })

export type ProjectNotFoundException = Static<typeof ProjectNotFoundExceptionSchema>

export const TeamMemberAlreadyAssociatedExceptionSchema = Type.Any({
  ref: 'TeamMemberAlreadyAssociatedException',
})

export type TeamMemberAlreadyAssociatedException = Static<
  typeof TeamMemberAlreadyAssociatedExceptionSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InvalidServiceRoleExceptionSchema = Type.Any({ ref: 'InvalidServiceRoleException' })

export type InvalidServiceRoleException = Static<typeof InvalidServiceRoleExceptionSchema>

export const ProjectConfigurationExceptionSchema = Type.Any({
  ref: 'ProjectConfigurationException',
})

export type ProjectConfigurationException = Static<typeof ProjectConfigurationExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const ProjectArnSchema = Type.String({
  ref: 'ProjectArn',
  pattern: '^arn:aws[^:\\s]*:codestar:[^:\\s]+:[0-9]{12}:project\\/[a-z]([a-z0-9|-])+$',
})

export type ProjectArn = Static<typeof ProjectArnSchema>

export const ProjectTemplateIdSchema = Type.String({
  ref: 'ProjectTemplateId',
  pattern:
    '^arn:aws[^:\\s]{0,5}:codestar:[^:\\s]+::project-template(\\/(github|codecommit))?\\/[a-z0-9-]+$',
  minLength: 1,
})

export type ProjectTemplateId = Static<typeof ProjectTemplateIdSchema>

export const CreateProjectResultSchema = Type.Object(
  {
    id: Type.Intersect([ProjectIdSchema, Type.Any({ description: 'The ID of the project.' })]),
    arn: Type.Intersect([
      ProjectArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the created project.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A user- or system-generated token that identifies the entity that requested project creation.',
        }),
      ]),
    ),
    projectTemplateId: Type.Optional(
      Type.Intersect([
        ProjectTemplateIdSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
  },
  { ref: 'CreateProjectResult' },
)

export type CreateProjectResult = Static<typeof CreateProjectResultSchema>

export const ProjectNameSchema = Type.String({
  ref: 'ProjectName',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export type ProjectName = Static<typeof ProjectNameSchema>

export const ProjectDescriptionSchema = Type.String({
  ref: 'ProjectDescription',
  pattern: '^$|^\\S(.*\\S)?$',
  maxLength: 1024,
})

export type ProjectDescription = Static<typeof ProjectDescriptionSchema>

export const BucketNameSchema = Type.String({ ref: 'BucketName', minLength: 3, maxLength: 63 })

export type BucketName = Static<typeof BucketNameSchema>

export const BucketKeySchema = Type.String({ ref: 'BucketKey' })

export type BucketKey = Static<typeof BucketKeySchema>

export const S3LocationSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({
          description:
            'The Amazon S3 bucket name where the source code files provided with the project request are stored.',
        }),
      ]),
    ),
    bucketKey: Type.Optional(
      Type.Intersect([
        BucketKeySchema,
        Type.Any({
          description:
            'The Amazon S3 object key where the source code files provided with the project request are stored.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description:
      'The Amazon S3 location where the source code files provided with the project request are stored.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const CodeSourceSchema = Type.Object(
  {
    s3: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'Information about the Amazon S3 location where the source code files provided with the project request are stored. ',
      }),
    ]),
  },
  {
    ref: 'CodeSource',
    description:
      'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
  },
)

export type CodeSource = Static<typeof CodeSourceSchema>

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '^\\S[\\w.-]*$',
  minLength: 1,
  maxLength: 100,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const CodeCommitCodeDestinationSchema = Type.Object(
  {
    name: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the AWS CodeCommit repository to be created in AWS CodeStar.',
      }),
    ]),
  },
  {
    ref: 'CodeCommitCodeDestination',
    description:
      'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  },
)

export type CodeCommitCodeDestination = Static<typeof CodeCommitCodeDestinationSchema>

export const RepositoryDescriptionSchema = Type.String({
  ref: 'RepositoryDescription',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1000,
})

export type RepositoryDescription = Static<typeof RepositoryDescriptionSchema>

export const RepositoryTypeSchema = Type.String({
  ref: 'RepositoryType',
  pattern: '^(user|organization|User|Organization)$',
})

export type RepositoryType = Static<typeof RepositoryTypeSchema>

export const RepositoryOwnerSchema = Type.String({
  ref: 'RepositoryOwner',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export type RepositoryOwner = Static<typeof RepositoryOwnerSchema>

export const RepositoryIsPrivateSchema = Type.Boolean({ ref: 'RepositoryIsPrivate' })

export type RepositoryIsPrivate = Static<typeof RepositoryIsPrivateSchema>

export const RepositoryEnableIssuesSchema = Type.Boolean({ ref: 'RepositoryEnableIssues' })

export type RepositoryEnableIssues = Static<typeof RepositoryEnableIssuesSchema>

export const GitHubPersonalTokenSchema = Type.String({ ref: 'GitHubPersonalToken', minLength: 1 })

export type GitHubPersonalToken = Static<typeof GitHubPersonalTokenSchema>

export const GitHubCodeDestinationSchema = Type.Object(
  {
    name: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'Name of the GitHub repository to be created in AWS CodeStar.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description:
            'Description for the GitHub repository to be created in AWS CodeStar. This description displays in GitHub after the repository is created.',
        }),
      ]),
    ),
    type: Type.Intersect([
      RepositoryTypeSchema,
      Type.Any({
        description:
          'The type of GitHub repository to be created in AWS CodeStar. Valid values are User or Organization.',
      }),
    ]),
    owner: Type.Intersect([
      RepositoryOwnerSchema,
      Type.Any({
        description:
          'The GitHub username for the owner of the GitHub repository to be created in AWS CodeStar. If this repository should be owned by a GitHub organization, provide its name.',
      }),
    ]),
    privateRepository: Type.Intersect([
      RepositoryIsPrivateSchema,
      Type.Any({ description: 'Whether the GitHub repository is to be a private repository.' }),
    ]),
    issuesEnabled: Type.Intersect([
      RepositoryEnableIssuesSchema,
      Type.Any({ description: 'Whether to enable issues for the GitHub repository.' }),
    ]),
    token: Type.Intersect([
      GitHubPersonalTokenSchema,
      Type.Any({
        description: "The GitHub user's personal access token for the GitHub repository.",
      }),
    ]),
  },
  {
    ref: 'GitHubCodeDestination',
    description:
      'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  },
)

export type GitHubCodeDestination = Static<typeof GitHubCodeDestinationSchema>

export const CodeDestinationSchema = Type.Object(
  {
    codeCommit: Type.Optional(
      Type.Intersect([
        CodeCommitCodeDestinationSchema,
        Type.Any({
          description:
            'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
        }),
      ]),
    ),
    gitHub: Type.Optional(
      Type.Intersect([
        GitHubCodeDestinationSchema,
        Type.Any({
          description:
            'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeDestination',
    description:
      'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
  },
)

export type CodeDestination = Static<typeof CodeDestinationSchema>

export const CodeSchema = Type.Object(
  {
    source: Type.Intersect([
      CodeSourceSchema,
      Type.Any({
        description:
          'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
      }),
    ]),
    destination: Type.Intersect([
      CodeDestinationSchema,
      Type.Any({
        description:
          'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
      }),
    ]),
  },
  {
    ref: 'Code',
    description:
      'Location and destination information about the source code files provided with the project request. The source code is uploaded to the new project source repository after project creation.',
  },
)

export type Code = Static<typeof CodeSchema>

export const SourceCodeSchema = Type.Array(CodeSchema, { ref: 'SourceCode' })

export type SourceCode = Static<typeof SourceCodeSchema>

export const ToolchainSourceSchema = Type.Object(
  {
    s3: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket where the toolchain template file provided with the project request is stored.',
      }),
    ]),
  },
  {
    ref: 'ToolchainSource',
    description:
      'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
  },
)

export type ToolchainSource = Static<typeof ToolchainSourceSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 1, maxLength: 1224 })

export type RoleArn = Static<typeof RoleArnSchema>

export const TemplateParameterValueSchema = Type.String({
  ref: 'TemplateParameterValue',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export type TemplateParameterValue = Static<typeof TemplateParameterValueSchema>

export const TemplateParameterMapSchema = Type.Record(Type.String(), TemplateParameterValueSchema, {
  ref: 'TemplateParameterMap',
  maxProperties: 25,
})

export type TemplateParameterMap = Static<typeof TemplateParameterMapSchema>

export const ToolchainSchema = Type.Object(
  {
    source: Type.Intersect([
      ToolchainSourceSchema,
      Type.Any({
        description:
          'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
      }),
    ]),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The service role ARN for AWS CodeStar to use for the toolchain template during stack provisioning.',
        }),
      ]),
    ),
    stackParameters: Type.Optional(
      Type.Intersect([
        TemplateParameterMapSchema,
        Type.Any({
          description:
            'The list of parameter overrides to be passed into the toolchain template during stack provisioning, if any.',
        }),
      ]),
    ),
  },
  {
    ref: 'Toolchain',
    description:
      'The toolchain template file provided with the project request. AWS CodeStar uses the template to provision the toolchain stack in AWS CloudFormation.',
  },
)

export type Toolchain = Static<typeof ToolchainSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The display name for the project to be created in AWS CodeStar.' }),
    ]),
    id: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project to be created in AWS CodeStar.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'The description of the project, if any.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A user- or system-generated token that identifies the entity that requested project creation. This token can be used to repeat the request.',
        }),
      ]),
    ),
    sourceCode: Type.Optional(
      Type.Intersect([
        SourceCodeSchema,
        Type.Any({
          description:
            'A list of the Code objects submitted with the project request. If this parameter is specified, the request must also include the toolchain parameter.',
        }),
      ]),
    ),
    toolchain: Type.Optional(
      Type.Intersect([
        ToolchainSchema,
        Type.Any({
          description:
            'The name of the toolchain template file submitted with the project request. If this parameter is specified, the request must also include the sourceCode parameter.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags created for the project.' })]),
    ),
  },
  { ref: 'CreateProjectRequest' },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const ProjectAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ProjectAlreadyExistsException',
})

export type ProjectAlreadyExistsException = Static<typeof ProjectAlreadyExistsExceptionSchema>

export const ProjectCreationFailedExceptionSchema = Type.Any({
  ref: 'ProjectCreationFailedException',
})

export type ProjectCreationFailedException = Static<typeof ProjectCreationFailedExceptionSchema>

export const UserProfileDisplayNameSchema = Type.String({
  ref: 'UserProfileDisplayName',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 64,
})

export type UserProfileDisplayName = Static<typeof UserProfileDisplayNameSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  pattern: '^[\\w-.+]+@[\\w-.+]+$',
  minLength: 3,
  maxLength: 128,
})

export type Email = Static<typeof EmailSchema>

export const SshPublicKeySchema = Type.String({
  ref: 'SshPublicKey',
  pattern: '^[\\t\\r\\n\\u0020-\\u00FF]*$',
  maxLength: 16384,
})

export type SshPublicKey = Static<typeof SshPublicKeySchema>

export const CreatedTimestampSchema = Type.String({ ref: 'CreatedTimestamp', format: 'date-time' })

export type CreatedTimestamp = Static<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = Type.String({
  ref: 'LastModifiedTimestamp',
  format: 'date-time',
})

export type LastModifiedTimestamp = Static<typeof LastModifiedTimestampSchema>

export const CreateUserProfileResultSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
    ]),
    displayName: Type.Optional(
      Type.Intersect([
        UserProfileDisplayNameSchema,
        Type.Any({
          description:
            'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        }),
      ]),
    ),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
        }),
      ]),
    ),
    createdTimestamp: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date the user profile was created, in timestamp format.' }),
      ]),
    ),
    lastModifiedTimestamp: Type.Optional(
      Type.Intersect([
        LastModifiedTimestampSchema,
        Type.Any({
          description: 'The date the user profile was last modified, in timestamp format.',
        }),
      ]),
    ),
  },
  { ref: 'CreateUserProfileResult' },
)

export type CreateUserProfileResult = Static<typeof CreateUserProfileResultSchema>

export const CreateUserProfileRequestSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
    ]),
    displayName: Type.Intersect([
      UserProfileDisplayNameSchema,
      Type.Any({
        description:
          'The name that will be displayed as the friendly name for the user in AWS CodeStar. ',
      }),
    ]),
    emailAddress: Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          "The email address that will be displayed as part of the user's profile in AWS CodeStar.",
      }),
    ]),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        }),
      ]),
    ),
  },
  { ref: 'CreateUserProfileRequest' },
)

export type CreateUserProfileRequest = Static<typeof CreateUserProfileRequestSchema>

export const UserProfileAlreadyExistsExceptionSchema = Type.Any({
  ref: 'UserProfileAlreadyExistsException',
})

export type UserProfileAlreadyExistsException = Static<
  typeof UserProfileAlreadyExistsExceptionSchema
>

export const StackIdSchema = Type.String({
  ref: 'StackId',
  pattern: '^arn:aws[^:\\s]*:cloudformation:[^:\\s]+:[0-9]{12}:stack\\/[^:\\s]+\\/[^:\\s]+$',
})

export type StackId = Static<typeof StackIdSchema>

export const DeleteProjectResultSchema = Type.Object(
  {
    stackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            'The ID of the primary stack in AWS CloudFormation that will be deleted as part of deleting the project and its resources.',
        }),
      ]),
    ),
    projectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deleted project.' }),
      ]),
    ),
  },
  { ref: 'DeleteProjectResult' },
)

export type DeleteProjectResult = Static<typeof DeleteProjectResultSchema>

export const DeleteStackSchema = Type.Boolean({ ref: 'DeleteStack' })

export type DeleteStack = Static<typeof DeleteStackSchema>

export const DeleteProjectRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project to be deleted in AWS CodeStar.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A user- or system-generated token that identifies the entity that requested project deletion. This token can be used to repeat the request. ',
        }),
      ]),
    ),
    deleteStack: Type.Optional(
      Type.Intersect([
        DeleteStackSchema,
        Type.Any({
          description:
            'Whether to send a delete request for the primary stack in AWS CloudFormation originally used to generate the project and its resources. This option will delete all AWS resources for the project (except for any buckets in Amazon S3) as well as deleting the project itself. Recommended for most use cases.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteProjectRequest' },
)

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DeleteUserProfileResultSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the user deleted from AWS CodeStar.',
      }),
    ]),
  },
  { ref: 'DeleteUserProfileResult' },
)

export type DeleteUserProfileResult = Static<typeof DeleteUserProfileResultSchema>

export const DeleteUserProfileRequestSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the user to delete from AWS CodeStar.',
      }),
    ]),
  },
  { ref: 'DeleteUserProfileRequest' },
)

export type DeleteUserProfileRequest = Static<typeof DeleteUserProfileRequestSchema>

export const StateSchema = Type.String({
  ref: 'State',
  pattern:
    '^(CreateInProgress|CreateComplete|CreateFailed|DeleteComplete|DeleteFailed|DeleteInProgress|UpdateComplete|UpdateInProgress|UpdateFailed|Unknown)$',
})

export type State = Static<typeof StateSchema>

export const ReasonSchema = Type.String({
  ref: 'Reason',
  pattern: '^$|^\\S(.*\\S)?$',
  maxLength: 1024,
})

export type Reason = Static<typeof ReasonSchema>

export const ProjectStatusSchema = Type.Object(
  {
    state: Type.Intersect([
      StateSchema,
      Type.Any({ description: 'The phase of completion for a project creation or deletion.' }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({
          description:
            'In the case of a project creation or deletion failure, a reason for the failure.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProjectStatus',
    description: 'An indication of whether a project creation or deletion is failed or successful.',
  },
)

export type ProjectStatus = Static<typeof ProjectStatusSchema>

export const DescribeProjectResultSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The display name for the project.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([ProjectIdSchema, Type.Any({ description: 'The ID of the project.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the project.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'The description of the project, if any.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A user- or system-generated token that identifies the entity that requested project creation. ',
        }),
      ]),
    ),
    createdTimeStamp: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({
          description: 'The date and time the project was created, in timestamp format.',
        }),
      ]),
    ),
    stackId: Type.Optional(
      Type.Intersect([
        StackIdSchema,
        Type.Any({
          description:
            'The ID of the primary stack in AWS CloudFormation used to generate resources for the project.',
        }),
      ]),
    ),
    projectTemplateId: Type.Optional(
      Type.Intersect([
        ProjectTemplateIdSchema,
        Type.Any({
          description: 'The ID for the AWS CodeStar project template used to create the project.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ProjectStatusSchema,
        Type.Any({ description: 'The project creation or deletion status.' }),
      ]),
    ),
  },
  { ref: 'DescribeProjectResult' },
)

export type DescribeProjectResult = Static<typeof DescribeProjectResultSchema>

export const DescribeProjectRequestSchema = Type.Object(
  { id: Type.Intersect([ProjectIdSchema, Type.Any({ description: 'The ID of the project.' })]) },
  { ref: 'DescribeProjectRequest' },
)

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const DescribeUserProfileResultSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
    ]),
    displayName: Type.Optional(
      Type.Intersect([
        UserProfileDisplayNameSchema,
        Type.Any({
          description:
            'The display name shown for the user in AWS CodeStar projects. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
        }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address for the user. Optional.' }),
      ]),
    ),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            'The SSH public key associated with the user. This SSH public key is associated with the user profile, and can be used in conjunction with the associated private key for access to project resources, such as Amazon EC2 instances, if a project owner grants remote access to those resources.',
        }),
      ]),
    ),
    createdTimestamp: Type.Intersect([
      CreatedTimestampSchema,
      Type.Any({
        description:
          'The date and time when the user profile was created in AWS CodeStar, in timestamp format.',
      }),
    ]),
    lastModifiedTimestamp: Type.Intersect([
      LastModifiedTimestampSchema,
      Type.Any({
        description:
          'The date and time when the user profile was last modified, in timestamp format.',
      }),
    ]),
  },
  { ref: 'DescribeUserProfileResult' },
)

export type DescribeUserProfileResult = Static<typeof DescribeUserProfileResultSchema>

export const DescribeUserProfileRequestSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
    ]),
  },
  { ref: 'DescribeUserProfileRequest' },
)

export type DescribeUserProfileRequest = Static<typeof DescribeUserProfileRequestSchema>

export const UserProfileNotFoundExceptionSchema = Type.Any({ ref: 'UserProfileNotFoundException' })

export type UserProfileNotFoundException = Static<typeof UserProfileNotFoundExceptionSchema>

export const DisassociateTeamMemberResultSchema = Type.Object(
  {},
  { ref: 'DisassociateTeamMemberResult' },
)

export type DisassociateTeamMemberResult = Static<typeof DisassociateTeamMemberResultSchema>

export const DisassociateTeamMemberRequestSchema = Type.Object(
  {
    projectId: Type.Intersect([
      ProjectIdSchema,
      Type.Any({
        description:
          'The ID of the AWS CodeStar project from which you want to remove a team member.',
      }),
    ]),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM user or group whom you want to remove from the project.',
      }),
    ]),
  },
  { ref: 'DisassociateTeamMemberRequest' },
)

export type DisassociateTeamMemberRequest = Static<typeof DisassociateTeamMemberRequestSchema>

export const ProjectSummarySchema = Type.Object(
  {
    projectId: Type.Optional(
      Type.Intersect([ProjectIdSchema, Type.Any({ description: 'The ID of the project.' })]),
    ),
    projectArn: Type.Optional(
      Type.Intersect([
        ProjectArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      ]),
    ),
  },
  { ref: 'ProjectSummary', description: 'Information about the metadata for a project.' },
)

export type ProjectSummary = Static<typeof ProjectSummarySchema>

export const ProjectsListSchema = Type.Array(ProjectSummarySchema, { ref: 'ProjectsList' })

export type ProjectsList = Static<typeof ProjectsListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^[\\w/+=]+$',
  minLength: 1,
  maxLength: 512,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListProjectsResultSchema = Type.Object(
  {
    projects: Type.Intersect([
      ProjectsListSchema,
      Type.Any({ description: 'A list of projects.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsResult' },
)

export type ListProjectsResult = Static<typeof ListProjectsResultSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListProjectsRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token to be used to return the next set of results, if the results cannot be returned in one response.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum amount of data that can be contained in a single set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsRequest' },
)

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '^arn\\:aws\\:\\S.*\\:.*',
  minLength: 11,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const ResourceSchema = Type.Object(
  {
    id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'Resource', description: 'Information about a resource for a project.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesResultSchema = Type.Array(ResourceSchema, { ref: 'ResourcesResult' })

export type ResourcesResult = Static<typeof ResourcesResultSchema>

export const ListResourcesResultSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Intersect([
        ResourcesResultSchema,
        Type.Any({ description: 'An array of resources associated with the project. ' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesResult' },
)

export type ListResourcesResult = Static<typeof ListResourcesResultSchema>

export const ListResourcesRequestSchema = Type.Object(
  {
    projectId: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token for the next set of results, if the results cannot be returned in one response.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum amount of data that can be contained in a single set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesRequest' },
)

export type ListResourcesRequest = Static<typeof ListResourcesRequestSchema>

export const ListTagsForProjectResultSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags for the project.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForProjectResult' },
)

export type ListTagsForProjectResult = Static<typeof ListTagsForProjectResultSchema>

export const ListTagsForProjectRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project to get tags for.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([MaxResultsSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ListTagsForProjectRequest' },
)

export type ListTagsForProjectRequest = Static<typeof ListTagsForProjectRequestSchema>

export const TeamMemberSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
    ]),
    projectRole: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>. ',
      }),
    ]),
    remoteAccessAllowed: Type.Optional(
      Type.Intersect([
        RemoteAccessAllowedSchema,
        Type.Any({
          description:
            'Whether the user is allowed to remotely access project resources using an SSH public/private key pair.',
        }),
      ]),
    ),
  },
  { ref: 'TeamMember', description: 'Information about a team member in a project.' },
)

export type TeamMember = Static<typeof TeamMemberSchema>

export const TeamMemberResultSchema = Type.Array(TeamMemberSchema, { ref: 'TeamMemberResult' })

export type TeamMemberResult = Static<typeof TeamMemberResultSchema>

export const ListTeamMembersResultSchema = Type.Object(
  {
    teamMembers: Type.Intersect([
      TeamMemberResultSchema,
      Type.Any({ description: 'A list of team member objects for the project.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListTeamMembersResult' },
)

export type ListTeamMembersResult = Static<typeof ListTeamMembersResultSchema>

export const ListTeamMembersRequestSchema = Type.Object(
  {
    projectId: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project for which you want to list team members.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token for the next set of results, if the results cannot be returned in one response.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of team members you want returned in a response.',
        }),
      ]),
    ),
  },
  { ref: 'ListTeamMembersRequest' },
)

export type ListTeamMembersRequest = Static<typeof ListTeamMembersRequestSchema>

export const UserProfileSummarySchema = Type.Object(
  {
    userArn: Type.Optional(
      Type.Intersect([
        UserArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        UserProfileDisplayNameSchema,
        Type.Any({
          description:
            'The display name of a user in AWS CodeStar. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
        }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address associated with the user.' }),
      ]),
    ),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        }),
      ]),
    ),
  },
  { ref: 'UserProfileSummary', description: "Information about a user's profile in AWS CodeStar." },
)

export type UserProfileSummary = Static<typeof UserProfileSummarySchema>

export const UserProfilesListSchema = Type.Array(UserProfileSummarySchema, {
  ref: 'UserProfilesList',
})

export type UserProfilesList = Static<typeof UserProfilesListSchema>

export const ListUserProfilesResultSchema = Type.Object(
  {
    userProfiles: Type.Intersect([
      UserProfilesListSchema,
      Type.Any({
        description: 'All the user profiles configured in AWS CodeStar for an AWS account.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListUserProfilesResult' },
)

export type ListUserProfilesResult = Static<typeof ListUserProfilesResultSchema>

export const ListUserProfilesRequestSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The continuation token for the next set of results, if the results cannot be returned in one response.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a response.' }),
      ]),
    ),
  },
  { ref: 'ListUserProfilesRequest' },
)

export type ListUserProfilesRequest = Static<typeof ListUserProfilesRequestSchema>

export const TagProjectResultSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'The tags for the project.' })]),
    ),
  },
  { ref: 'TagProjectResult' },
)

export type TagProjectResult = Static<typeof TagProjectResultSchema>

export const TagProjectRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project you want to add a tag to.' }),
    ]),
    tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The tags you want to add to the project.' }),
    ]),
  },
  { ref: 'TagProjectRequest' },
)

export type TagProjectRequest = Static<typeof TagProjectRequestSchema>

export const UntagProjectResultSchema = Type.Object({}, { ref: 'UntagProjectResult' })

export type UntagProjectResult = Static<typeof UntagProjectResultSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagProjectRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project to remove tags from.' }),
    ]),
    tags: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'The tags to remove from the project.' }),
    ]),
  },
  { ref: 'UntagProjectRequest' },
)

export type UntagProjectRequest = Static<typeof UntagProjectRequestSchema>

export const UpdateProjectResultSchema = Type.Object({}, { ref: 'UpdateProjectResult' })

export type UpdateProjectResult = Static<typeof UpdateProjectResultSchema>

export const UpdateProjectRequestSchema = Type.Object(
  {
    id: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project you want to update.' }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The name of the project you want to update.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ProjectDescriptionSchema,
        Type.Any({ description: 'The description of the project, if any.' }),
      ]),
    ),
  },
  { ref: 'UpdateProjectRequest' },
)

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

export const UpdateTeamMemberResultSchema = Type.Object(
  {
    userArn: Type.Optional(
      Type.Intersect([
        UserArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the user whose team membership attributes were updated.',
        }),
      ]),
    ),
    projectRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({ description: 'The project role granted to the user.' }),
      ]),
    ),
    remoteAccessAllowed: Type.Optional(
      Type.Intersect([
        RemoteAccessAllowedSchema,
        Type.Any({
          description:
            "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateTeamMemberResult' },
)

export type UpdateTeamMemberResult = Static<typeof UpdateTeamMemberResultSchema>

export const UpdateTeamMemberRequestSchema = Type.Object(
  {
    projectId: Type.Intersect([
      ProjectIdSchema,
      Type.Any({ description: 'The ID of the project.' }),
    ]),
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the user for whom you want to change team membership attributes.',
      }),
    ]),
    projectRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>.',
        }),
      ]),
    ),
    remoteAccessAllowed: Type.Optional(
      Type.Intersect([
        RemoteAccessAllowedSchema,
        Type.Any({
          description:
            "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile. Even if this is set to True, the user must associate a public key with their profile before the user can access resources.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateTeamMemberRequest' },
)

export type UpdateTeamMemberRequest = Static<typeof UpdateTeamMemberRequestSchema>

export const TeamMemberNotFoundExceptionSchema = Type.Any({ ref: 'TeamMemberNotFoundException' })

export type TeamMemberNotFoundException = Static<typeof TeamMemberNotFoundExceptionSchema>

export const UpdateUserProfileResultSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
    ]),
    displayName: Type.Optional(
      Type.Intersect([
        UserProfileDisplayNameSchema,
        Type.Any({
          description:
            'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        }),
      ]),
    ),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
        }),
      ]),
    ),
    createdTimestamp: Type.Optional(
      Type.Intersect([
        CreatedTimestampSchema,
        Type.Any({ description: 'The date the user profile was created, in timestamp format.' }),
      ]),
    ),
    lastModifiedTimestamp: Type.Optional(
      Type.Intersect([
        LastModifiedTimestampSchema,
        Type.Any({
          description: 'The date the user profile was last modified, in timestamp format.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserProfileResult' },
)

export type UpdateUserProfileResult = Static<typeof UpdateUserProfileResultSchema>

export const UpdateUserProfileRequestSchema = Type.Object(
  {
    userArn: Type.Intersect([
      UserArnSchema,
      Type.Any({
        description:
          'The name that will be displayed as the friendly name for the user in AWS CodeStar.',
      }),
    ]),
    displayName: Type.Optional(
      Type.Intersect([
        UserProfileDisplayNameSchema,
        Type.Any({
          description:
            'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        }),
      ]),
    ),
    sshPublicKey: Type.Optional(
      Type.Intersect([
        SshPublicKeySchema,
        Type.Any({
          description:
            "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateUserProfileRequest' },
)

export type UpdateUserProfileRequest = Static<typeof UpdateUserProfileRequestSchema>

export const TemplateParameterKeySchema = Type.String({
  ref: 'TemplateParameterKey',
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 30,
})

export type TemplateParameterKey = Static<typeof TemplateParameterKeySchema>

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
