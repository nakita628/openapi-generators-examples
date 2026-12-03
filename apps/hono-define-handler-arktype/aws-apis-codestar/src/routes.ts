import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ClientRequestTokenSchema = type('string')
  .and(/^[\w:\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const AssociateTeamMemberResultSchema = type({
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'The user- or system-generated token from the initial request that can be used to repeat the request.',
    ),
  ),
})

export type AssociateTeamMemberResult = typeof AssociateTeamMemberResultSchema.infer

export const ProjectIdSchema = type('string')
  .and(/^[a-z][a-z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type ProjectId = typeof ProjectIdSchema.infer

export const UserArnSchema = type('string')
  .and(/^arn:aws:iam::\d{12}:user(?:(\u002F)|(\u002F[\u0021-\u007E]+\u002F))[\w+=,.@-]+$/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 95 || ctx.mustBe('at most 95 characters'))

export type UserArn = typeof UserArnSchema.infer

export const RoleSchema = type('string').and(/^(Owner|Viewer|Contributor)$/)

export type Role = typeof RoleSchema.infer

export const RemoteAccessAllowedSchema = type('boolean')

export type RemoteAccessAllowed = typeof RemoteAccessAllowedSchema.infer

export const AssociateTeamMemberRequestSchema = type({
  projectId: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project to which you will add the IAM user.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A user- or system-generated token that identifies the entity that requested the team member association to the project. This token can be used to repeat the request.',
    ),
  ),
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM user you want to add to the AWS CodeStar project.',
    ),
  ),
  projectRole: type(RoleSchema).and(
    type('unknown').describe(
      'The AWS CodeStar project role that will apply to this user. This role determines what actions a user can take in an AWS CodeStar project.',
    ),
  ),
  'remoteAccessAllowed?': type(RemoteAccessAllowedSchema).and(
    type('unknown').describe(
      'Whether the team member is allowed to use an SSH public/private key pair to remotely access project resources, for example Amazon EC2 instances.',
    ),
  ),
})

export type AssociateTeamMemberRequest = typeof AssociateTeamMemberRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ProjectNotFoundExceptionSchema = type('unknown')

export type ProjectNotFoundException = typeof ProjectNotFoundExceptionSchema.infer

export const TeamMemberAlreadyAssociatedExceptionSchema = type('unknown')

export type TeamMemberAlreadyAssociatedException =
  typeof TeamMemberAlreadyAssociatedExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InvalidServiceRoleExceptionSchema = type('unknown')

export type InvalidServiceRoleException = typeof InvalidServiceRoleExceptionSchema.infer

export const ProjectConfigurationExceptionSchema = type('unknown')

export type ProjectConfigurationException = typeof ProjectConfigurationExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const ProjectArnSchema = type('string').and(
  /^arn:aws[^:\s]*:codestar:[^:\s]+:[0-9]{12}:project\/[a-z]([a-z0-9|-])+$/,
)

export type ProjectArn = typeof ProjectArnSchema.infer

export const ProjectTemplateIdSchema = type('string')
  .and(
    /^arn:aws[^:\s]{0,5}:codestar:[^:\s]+::project-template(\/(github|codecommit))?\/[a-z0-9-]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type ProjectTemplateId = typeof ProjectTemplateIdSchema.infer

export const CreateProjectResultSchema = type({
  id: type(ProjectIdSchema).and(type('unknown').describe('The ID of the project.')),
  arn: type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created project.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A user- or system-generated token that identifies the entity that requested project creation.',
    ),
  ),
  'projectTemplateId?': type(ProjectTemplateIdSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
})

export type CreateProjectResult = typeof CreateProjectResultSchema.infer

export const ProjectNameSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ProjectName = typeof ProjectNameSchema.infer

export const ProjectDescriptionSchema = type('string')
  .and(/^$|^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ProjectDescription = typeof ProjectDescriptionSchema.infer

export const BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type BucketName = typeof BucketNameSchema.infer

export const BucketKeySchema = type('string')

export type BucketKey = typeof BucketKeySchema.infer

export const S3LocationSchema = type({
  'bucketName?': type(BucketNameSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket name where the source code files provided with the project request are stored.',
    ),
  ),
  'bucketKey?': type(BucketKeySchema).and(
    type('unknown').describe(
      'The Amazon S3 object key where the source code files provided with the project request are stored.',
    ),
  ),
}).describe(
  'The Amazon S3 location where the source code files provided with the project request are stored.',
)

export type S3Location = typeof S3LocationSchema.infer

export const CodeSourceSchema = type({
  s3: type(S3LocationSchema).and(
    type('unknown').describe(
      'Information about the Amazon S3 location where the source code files provided with the project request are stored. ',
    ),
  ),
}).describe(
  'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
)

export type CodeSource = typeof CodeSourceSchema.infer

export const RepositoryNameSchema = type('string')
  .and(/^\S[\w.-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RepositoryName = typeof RepositoryNameSchema.infer

export const CodeCommitCodeDestinationSchema = type({
  name: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the AWS CodeCommit repository to be created in AWS CodeStar.',
    ),
  ),
}).describe(
  'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
)

export type CodeCommitCodeDestination = typeof CodeCommitCodeDestinationSchema.infer

export const RepositoryDescriptionSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type RepositoryDescription = typeof RepositoryDescriptionSchema.infer

export const RepositoryTypeSchema = type('string').and(/^(user|organization|User|Organization)$/)

export type RepositoryType = typeof RepositoryTypeSchema.infer

export const RepositoryOwnerSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RepositoryOwner = typeof RepositoryOwnerSchema.infer

export const RepositoryIsPrivateSchema = type('boolean')

export type RepositoryIsPrivate = typeof RepositoryIsPrivateSchema.infer

export const RepositoryEnableIssuesSchema = type('boolean')

export type RepositoryEnableIssues = typeof RepositoryEnableIssuesSchema.infer

export const GitHubPersonalTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type GitHubPersonalToken = typeof GitHubPersonalTokenSchema.infer

export const GitHubCodeDestinationSchema = type({
  name: type(RepositoryNameSchema).and(
    type('unknown').describe('Name of the GitHub repository to be created in AWS CodeStar.'),
  ),
  'description?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      'Description for the GitHub repository to be created in AWS CodeStar. This description displays in GitHub after the repository is created.',
    ),
  ),
  type: type(RepositoryTypeSchema).and(
    type('unknown').describe(
      'The type of GitHub repository to be created in AWS CodeStar. Valid values are User or Organization.',
    ),
  ),
  owner: type(RepositoryOwnerSchema).and(
    type('unknown').describe(
      'The GitHub username for the owner of the GitHub repository to be created in AWS CodeStar. If this repository should be owned by a GitHub organization, provide its name.',
    ),
  ),
  privateRepository: type(RepositoryIsPrivateSchema).and(
    type('unknown').describe('Whether the GitHub repository is to be a private repository.'),
  ),
  issuesEnabled: type(RepositoryEnableIssuesSchema).and(
    type('unknown').describe('Whether to enable issues for the GitHub repository.'),
  ),
  token: type(GitHubPersonalTokenSchema).and(
    type('unknown').describe("The GitHub user's personal access token for the GitHub repository."),
  ),
}).describe(
  'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
)

export type GitHubCodeDestination = typeof GitHubCodeDestinationSchema.infer

export const CodeDestinationSchema = type({
  'codeCommit?': type(CodeCommitCodeDestinationSchema).and(
    type('unknown').describe(
      'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
    ),
  ),
  'gitHub?': type(GitHubCodeDestinationSchema).and(
    type('unknown').describe(
      'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
    ),
  ),
}).describe(
  'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
)

export type CodeDestination = typeof CodeDestinationSchema.infer

export const CodeSchema = type({
  source: type(CodeSourceSchema).and(
    type('unknown').describe(
      'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
    ),
  ),
  destination: type(CodeDestinationSchema).and(
    type('unknown').describe(
      'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
    ),
  ),
}).describe(
  'Location and destination information about the source code files provided with the project request. The source code is uploaded to the new project source repository after project creation.',
)

export type Code = typeof CodeSchema.infer

export const SourceCodeSchema = type(CodeSchema).array()

export type SourceCode = typeof SourceCodeSchema.infer

export const ToolchainSourceSchema = type({
  s3: type(S3LocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket where the toolchain template file provided with the project request is stored.',
    ),
  ),
}).describe(
  'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
)

export type ToolchainSource = typeof ToolchainSourceSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const TemplateParameterValueSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TemplateParameterValue = typeof TemplateParameterValueSchema.infer

export const TemplateParameterMapSchema = type({ '[string]': TemplateParameterValueSchema })

export type TemplateParameterMap = typeof TemplateParameterMapSchema.infer

export const ToolchainSchema = type({
  source: type(ToolchainSourceSchema).and(
    type('unknown').describe(
      'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The service role ARN for AWS CodeStar to use for the toolchain template during stack provisioning.',
    ),
  ),
  'stackParameters?': type(TemplateParameterMapSchema).and(
    type('unknown').describe(
      'The list of parameter overrides to be passed into the toolchain template during stack provisioning, if any.',
    ),
  ),
}).describe(
  'The toolchain template file provided with the project request. AWS CodeStar uses the template to provision the toolchain stack in AWS CloudFormation.',
)

export type Toolchain = typeof ToolchainSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const CreateProjectRequestSchema = type({
  name: type(ProjectNameSchema).and(
    type('unknown').describe('The display name for the project to be created in AWS CodeStar.'),
  ),
  id: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project to be created in AWS CodeStar.'),
  ),
  'description?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('The description of the project, if any.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A user- or system-generated token that identifies the entity that requested project creation. This token can be used to repeat the request.',
    ),
  ),
  'sourceCode?': type(SourceCodeSchema).and(
    type('unknown').describe(
      'A list of the Code objects submitted with the project request. If this parameter is specified, the request must also include the toolchain parameter.',
    ),
  ),
  'toolchain?': type(ToolchainSchema).and(
    type('unknown').describe(
      'The name of the toolchain template file submitted with the project request. If this parameter is specified, the request must also include the sourceCode parameter.',
    ),
  ),
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags created for the project.')),
})

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const ProjectAlreadyExistsExceptionSchema = type('unknown')

export type ProjectAlreadyExistsException = typeof ProjectAlreadyExistsExceptionSchema.infer

export const ProjectCreationFailedExceptionSchema = type('unknown')

export type ProjectCreationFailedException = typeof ProjectCreationFailedExceptionSchema.infer

export const UserProfileDisplayNameSchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserProfileDisplayName = typeof UserProfileDisplayNameSchema.infer

export const EmailSchema = type('string')
  .and(/^[\w-.+]+@[\w-.+]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Email = typeof EmailSchema.infer

export const SshPublicKeySchema = type('string')
  .and(/^[\t\r\n\u0020-\u00FF]*$/)
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type SshPublicKey = typeof SshPublicKeySchema.infer

export const CreatedTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedTimestamp = typeof CreatedTimestampSchema.infer

export const LastModifiedTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastModifiedTimestamp = typeof LastModifiedTimestampSchema.infer

export const CreateUserProfileResultSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user in IAM.'),
  ),
  'displayName?': type(UserProfileDisplayNameSchema).and(
    type('unknown').describe(
      'The name that is displayed as the friendly name for the user in AWS CodeStar.',
    ),
  ),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe(
      "The email address that is displayed as part of the user's profile in AWS CodeStar.",
    ),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
    ),
  ),
  'createdTimestamp?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date the user profile was created, in timestamp format.'),
  ),
  'lastModifiedTimestamp?': type(LastModifiedTimestampSchema).and(
    type('unknown').describe('The date the user profile was last modified, in timestamp format.'),
  ),
})

export type CreateUserProfileResult = typeof CreateUserProfileResultSchema.infer

export const CreateUserProfileRequestSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user in IAM.'),
  ),
  displayName: type(UserProfileDisplayNameSchema).and(
    type('unknown').describe(
      'The name that will be displayed as the friendly name for the user in AWS CodeStar. ',
    ),
  ),
  emailAddress: type(EmailSchema).and(
    type('unknown').describe(
      "The email address that will be displayed as part of the user's profile in AWS CodeStar.",
    ),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
    ),
  ),
})

export type CreateUserProfileRequest = typeof CreateUserProfileRequestSchema.infer

export const UserProfileAlreadyExistsExceptionSchema = type('unknown')

export type UserProfileAlreadyExistsException = typeof UserProfileAlreadyExistsExceptionSchema.infer

export const StackIdSchema = type('string').and(
  /^arn:aws[^:\s]*:cloudformation:[^:\s]+:[0-9]{12}:stack\/[^:\s]+\/[^:\s]+$/,
)

export type StackId = typeof StackIdSchema.infer

export const DeleteProjectResultSchema = type({
  'stackId?': type(StackIdSchema).and(
    type('unknown').describe(
      'The ID of the primary stack in AWS CloudFormation that will be deleted as part of deleting the project and its resources.',
    ),
  ),
  'projectArn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted project.'),
  ),
})

export type DeleteProjectResult = typeof DeleteProjectResultSchema.infer

export const DeleteStackSchema = type('boolean')

export type DeleteStack = typeof DeleteStackSchema.infer

export const DeleteProjectRequestSchema = type({
  id: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project to be deleted in AWS CodeStar.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A user- or system-generated token that identifies the entity that requested project deletion. This token can be used to repeat the request. ',
    ),
  ),
  'deleteStack?': type(DeleteStackSchema).and(
    type('unknown').describe(
      'Whether to send a delete request for the primary stack in AWS CloudFormation originally used to generate the project and its resources. This option will delete all AWS resources for the project (except for any buckets in Amazon S3) as well as deleting the project itself. Recommended for most use cases.',
    ),
  ),
})

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DeleteUserProfileResultSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user deleted from AWS CodeStar.',
    ),
  ),
})

export type DeleteUserProfileResult = typeof DeleteUserProfileResultSchema.infer

export const DeleteUserProfileRequestSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user to delete from AWS CodeStar.',
    ),
  ),
})

export type DeleteUserProfileRequest = typeof DeleteUserProfileRequestSchema.infer

export const StateSchema = type('string').and(
  /^(CreateInProgress|CreateComplete|CreateFailed|DeleteComplete|DeleteFailed|DeleteInProgress|UpdateComplete|UpdateInProgress|UpdateFailed|Unknown)$/,
)

export type State = typeof StateSchema.infer

export const ReasonSchema = type('string')
  .and(/^$|^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Reason = typeof ReasonSchema.infer

export const ProjectStatusSchema = type({
  state: type(StateSchema).and(
    type('unknown').describe('The phase of completion for a project creation or deletion.'),
  ),
  'reason?': type(ReasonSchema).and(
    type('unknown').describe(
      'In the case of a project creation or deletion failure, a reason for the failure.',
    ),
  ),
}).describe('An indication of whether a project creation or deletion is failed or successful.')

export type ProjectStatus = typeof ProjectStatusSchema.infer

export const DescribeProjectResultSchema = type({
  'name?': type(ProjectNameSchema).and(
    type('unknown').describe('The display name for the project.'),
  ),
  'id?': type(ProjectIdSchema).and(type('unknown').describe('The ID of the project.')),
  'arn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the project.'),
  ),
  'description?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('The description of the project, if any.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A user- or system-generated token that identifies the entity that requested project creation. ',
    ),
  ),
  'createdTimeStamp?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date and time the project was created, in timestamp format.'),
  ),
  'stackId?': type(StackIdSchema).and(
    type('unknown').describe(
      'The ID of the primary stack in AWS CloudFormation used to generate resources for the project.',
    ),
  ),
  'projectTemplateId?': type(ProjectTemplateIdSchema).and(
    type('unknown').describe(
      'The ID for the AWS CodeStar project template used to create the project.',
    ),
  ),
  'status?': type(ProjectStatusSchema).and(
    type('unknown').describe('The project creation or deletion status.'),
  ),
})

export type DescribeProjectResult = typeof DescribeProjectResultSchema.infer

export const DescribeProjectRequestSchema = type({
  id: type(ProjectIdSchema).and(type('unknown').describe('The ID of the project.')),
})

export type DescribeProjectRequest = typeof DescribeProjectRequestSchema.infer

export const DescribeUserProfileResultSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
  'displayName?': type(UserProfileDisplayNameSchema).and(
    type('unknown').describe(
      'The display name shown for the user in AWS CodeStar projects. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
    ),
  ),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe('The email address for the user. Optional.'),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      'The SSH public key associated with the user. This SSH public key is associated with the user profile, and can be used in conjunction with the associated private key for access to project resources, such as Amazon EC2 instances, if a project owner grants remote access to those resources.',
    ),
  ),
  createdTimestamp: type(CreatedTimestampSchema).and(
    type('unknown').describe(
      'The date and time when the user profile was created in AWS CodeStar, in timestamp format.',
    ),
  ),
  lastModifiedTimestamp: type(LastModifiedTimestampSchema).and(
    type('unknown').describe(
      'The date and time when the user profile was last modified, in timestamp format.',
    ),
  ),
})

export type DescribeUserProfileResult = typeof DescribeUserProfileResultSchema.infer

export const DescribeUserProfileRequestSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
})

export type DescribeUserProfileRequest = typeof DescribeUserProfileRequestSchema.infer

export const UserProfileNotFoundExceptionSchema = type('unknown')

export type UserProfileNotFoundException = typeof UserProfileNotFoundExceptionSchema.infer

export const DisassociateTeamMemberResultSchema = type({})

export type DisassociateTeamMemberResult = typeof DisassociateTeamMemberResultSchema.infer

export const DisassociateTeamMemberRequestSchema = type({
  projectId: type(ProjectIdSchema).and(
    type('unknown').describe(
      'The ID of the AWS CodeStar project from which you want to remove a team member.',
    ),
  ),
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM user or group whom you want to remove from the project.',
    ),
  ),
})

export type DisassociateTeamMemberRequest = typeof DisassociateTeamMemberRequestSchema.infer

export const ProjectSummarySchema = type({
  'projectId?': type(ProjectIdSchema).and(type('unknown').describe('The ID of the project.')),
  'projectArn?': type(ProjectArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project.'),
  ),
}).describe('Information about the metadata for a project.')

export type ProjectSummary = typeof ProjectSummarySchema.infer

export const ProjectsListSchema = type(ProjectSummarySchema).array()

export type ProjectsList = typeof ProjectsListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[\w\/+=]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListProjectsResultSchema = type({
  projects: type(ProjectsListSchema).and(type('unknown').describe('A list of projects.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
    ),
  ),
})

export type ListProjectsResult = typeof ListProjectsResultSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListProjectsRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token to be used to return the next set of results, if the results cannot be returned in one response.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum amount of data that can be contained in a single set of results.',
    ),
  ),
})

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ResourceIdSchema = type('string')
  .and(/^arn\:aws\:\S.*\:.*/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const ResourceSchema = type({
  id: type(ResourceIdSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
}).describe('Information about a resource for a project.')

export type Resource = typeof ResourceSchema.infer

export const ResourcesResultSchema = type(ResourceSchema).array()

export type ResourcesResult = typeof ResourcesResultSchema.infer

export const ListResourcesResultSchema = type({
  'resources?': type(ResourcesResultSchema).and(
    type('unknown').describe('An array of resources associated with the project. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
    ),
  ),
})

export type ListResourcesResult = typeof ListResourcesResultSchema.infer

export const ListResourcesRequestSchema = type({
  projectId: type(ProjectIdSchema).and(type('unknown').describe('The ID of the project.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token for the next set of results, if the results cannot be returned in one response.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum amount of data that can be contained in a single set of results.',
    ),
  ),
})

export type ListResourcesRequest = typeof ListResourcesRequestSchema.infer

export const ListTagsForProjectResultSchema = type({
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags for the project.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
})

export type ListTagsForProjectResult = typeof ListTagsForProjectResultSchema.infer

export const ListTagsForProjectRequestSchema = type({
  id: type(ProjectIdSchema).and(type('unknown').describe('The ID of the project to get tags for.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(type('unknown').describe('Reserved for future use.')),
})

export type ListTagsForProjectRequest = typeof ListTagsForProjectRequestSchema.infer

export const TeamMemberSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user in IAM.'),
  ),
  projectRole: type(RoleSchema).and(
    type('unknown').describe(
      'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>. ',
    ),
  ),
  'remoteAccessAllowed?': type(RemoteAccessAllowedSchema).and(
    type('unknown').describe(
      'Whether the user is allowed to remotely access project resources using an SSH public/private key pair.',
    ),
  ),
}).describe('Information about a team member in a project.')

export type TeamMember = typeof TeamMemberSchema.infer

export const TeamMemberResultSchema = type(TeamMemberSchema).array()

export type TeamMemberResult = typeof TeamMemberResultSchema.infer

export const ListTeamMembersResultSchema = type({
  teamMembers: type(TeamMemberResultSchema).and(
    type('unknown').describe('A list of team member objects for the project.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
    ),
  ),
})

export type ListTeamMembersResult = typeof ListTeamMembersResultSchema.infer

export const ListTeamMembersRequestSchema = type({
  projectId: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project for which you want to list team members.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token for the next set of results, if the results cannot be returned in one response.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of team members you want returned in a response.'),
  ),
})

export type ListTeamMembersRequest = typeof ListTeamMembersRequestSchema.infer

export const UserProfileSummarySchema = type({
  'userArn?': type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user in IAM.'),
  ),
  'displayName?': type(UserProfileDisplayNameSchema).and(
    type('unknown').describe(
      'The display name of a user in AWS CodeStar. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
    ),
  ),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe('The email address associated with the user.'),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
    ),
  ),
}).describe("Information about a user's profile in AWS CodeStar.")

export type UserProfileSummary = typeof UserProfileSummarySchema.infer

export const UserProfilesListSchema = type(UserProfileSummarySchema).array()

export type UserProfilesList = typeof UserProfilesListSchema.infer

export const ListUserProfilesResultSchema = type({
  userProfiles: type(UserProfilesListSchema).and(
    type('unknown').describe(
      'All the user profiles configured in AWS CodeStar for an AWS account.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
    ),
  ),
})

export type ListUserProfilesResult = typeof ListUserProfilesResultSchema.infer

export const ListUserProfilesRequestSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The continuation token for the next set of results, if the results cannot be returned in one response.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a response.'),
  ),
})

export type ListUserProfilesRequest = typeof ListUserProfilesRequestSchema.infer

export const TagProjectResultSchema = type({
  'tags?': type(TagsSchema).and(type('unknown').describe('The tags for the project.')),
})

export type TagProjectResult = typeof TagProjectResultSchema.infer

export const TagProjectRequestSchema = type({
  id: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project you want to add a tag to.'),
  ),
  tags: type(TagsSchema).and(type('unknown').describe('The tags you want to add to the project.')),
})

export type TagProjectRequest = typeof TagProjectRequestSchema.infer

export const UntagProjectResultSchema = type({})

export type UntagProjectResult = typeof UntagProjectResultSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const UntagProjectRequestSchema = type({
  id: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project to remove tags from.'),
  ),
  tags: type(TagKeysSchema).and(type('unknown').describe('The tags to remove from the project.')),
})

export type UntagProjectRequest = typeof UntagProjectRequestSchema.infer

export const UpdateProjectResultSchema = type({})

export type UpdateProjectResult = typeof UpdateProjectResultSchema.infer

export const UpdateProjectRequestSchema = type({
  id: type(ProjectIdSchema).and(
    type('unknown').describe('The ID of the project you want to update.'),
  ),
  'name?': type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project you want to update.'),
  ),
  'description?': type(ProjectDescriptionSchema).and(
    type('unknown').describe('The description of the project, if any.'),
  ),
})

export type UpdateProjectRequest = typeof UpdateProjectRequestSchema.infer

export const UpdateTeamMemberResultSchema = type({
  'userArn?': type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user whose team membership attributes were updated.',
    ),
  ),
  'projectRole?': type(RoleSchema).and(
    type('unknown').describe('The project role granted to the user.'),
  ),
  'remoteAccessAllowed?': type(RemoteAccessAllowedSchema).and(
    type('unknown').describe(
      "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile.",
    ),
  ),
})

export type UpdateTeamMemberResult = typeof UpdateTeamMemberResultSchema.infer

export const UpdateTeamMemberRequestSchema = type({
  projectId: type(ProjectIdSchema).and(type('unknown').describe('The ID of the project.')),
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user for whom you want to change team membership attributes.',
    ),
  ),
  'projectRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>.',
    ),
  ),
  'remoteAccessAllowed?': type(RemoteAccessAllowedSchema).and(
    type('unknown').describe(
      "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile. Even if this is set to True, the user must associate a public key with their profile before the user can access resources.",
    ),
  ),
})

export type UpdateTeamMemberRequest = typeof UpdateTeamMemberRequestSchema.infer

export const TeamMemberNotFoundExceptionSchema = type('unknown')

export type TeamMemberNotFoundException = typeof TeamMemberNotFoundExceptionSchema.infer

export const UpdateUserProfileResultSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user in IAM.'),
  ),
  'displayName?': type(UserProfileDisplayNameSchema).and(
    type('unknown').describe(
      'The name that is displayed as the friendly name for the user in AWS CodeStar.',
    ),
  ),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe(
      "The email address that is displayed as part of the user's profile in AWS CodeStar.",
    ),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
    ),
  ),
  'createdTimestamp?': type(CreatedTimestampSchema).and(
    type('unknown').describe('The date the user profile was created, in timestamp format.'),
  ),
  'lastModifiedTimestamp?': type(LastModifiedTimestampSchema).and(
    type('unknown').describe('The date the user profile was last modified, in timestamp format.'),
  ),
})

export type UpdateUserProfileResult = typeof UpdateUserProfileResultSchema.infer

export const UpdateUserProfileRequestSchema = type({
  userArn: type(UserArnSchema).and(
    type('unknown').describe(
      'The name that will be displayed as the friendly name for the user in AWS CodeStar.',
    ),
  ),
  'displayName?': type(UserProfileDisplayNameSchema).and(
    type('unknown').describe(
      'The name that is displayed as the friendly name for the user in AWS CodeStar.',
    ),
  ),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe(
      "The email address that is displayed as part of the user's profile in AWS CodeStar.",
    ),
  ),
  'sshPublicKey?': type(SshPublicKeySchema).and(
    type('unknown').describe(
      "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
    ),
  ),
})

export type UpdateUserProfileRequest = typeof UpdateUserProfileRequestSchema.infer

export const TemplateParameterKeySchema = type('string')
  .and(/^\S(.*\S)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type TemplateParameterKey = typeof TemplateParameterKeySchema.infer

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

export const postXAmzTargetCodeStar20170419AssociateTeamMemberHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.AssociateTeamMember'",
    })['~standard'],
  },
  json: { '~standard': AssociateTeamMemberRequestSchema['~standard'] },
  response: { '~standard': AssociateTeamMemberResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419CreateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.CreateProject'",
    })['~standard'],
  },
  json: { '~standard': CreateProjectRequestSchema['~standard'] },
  response: { '~standard': CreateProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419CreateUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.CreateUserProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateUserProfileRequestSchema['~standard'] },
  response: { '~standard': CreateUserProfileResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419DeleteProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.DeleteProject'",
    })['~standard'],
  },
  json: { '~standard': DeleteProjectRequestSchema['~standard'] },
  response: { '~standard': DeleteProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419DeleteUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.DeleteUserProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserProfileRequestSchema['~standard'] },
  response: { '~standard': DeleteUserProfileResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419DescribeProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.DescribeProject'",
    })['~standard'],
  },
  json: { '~standard': DescribeProjectRequestSchema['~standard'] },
  response: { '~standard': DescribeProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419DescribeUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.DescribeUserProfile'",
    })['~standard'],
  },
  json: { '~standard': DescribeUserProfileRequestSchema['~standard'] },
  response: { '~standard': DescribeUserProfileResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419DisassociateTeamMemberHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.DisassociateTeamMember'",
    })['~standard'],
  },
  json: { '~standard': DisassociateTeamMemberRequestSchema['~standard'] },
  response: { '~standard': DisassociateTeamMemberResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419ListProjectsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.ListProjects'",
    })['~standard'],
  },
  json: { '~standard': ListProjectsRequestSchema['~standard'] },
  response: { '~standard': ListProjectsResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419ListResourcesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.ListResources'",
    })['~standard'],
  },
  json: { '~standard': ListResourcesRequestSchema['~standard'] },
  response: { '~standard': ListResourcesResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419ListTagsForProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.ListTagsForProject'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForProjectRequestSchema['~standard'] },
  response: { '~standard': ListTagsForProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419ListTeamMembersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.ListTeamMembers'",
    })['~standard'],
  },
  json: { '~standard': ListTeamMembersRequestSchema['~standard'] },
  response: { '~standard': ListTeamMembersResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419ListUserProfilesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.ListUserProfiles'",
    })['~standard'],
  },
  json: { '~standard': ListUserProfilesRequestSchema['~standard'] },
  response: { '~standard': ListUserProfilesResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419TagProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.TagProject'",
    })['~standard'],
  },
  json: { '~standard': TagProjectRequestSchema['~standard'] },
  response: { '~standard': TagProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419UntagProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.UntagProject'",
    })['~standard'],
  },
  json: { '~standard': UntagProjectRequestSchema['~standard'] },
  response: { '~standard': UntagProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419UpdateProjectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.UpdateProject'",
    })['~standard'],
  },
  json: { '~standard': UpdateProjectRequestSchema['~standard'] },
  response: { '~standard': UpdateProjectResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419UpdateTeamMemberHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.UpdateTeamMember'",
    })['~standard'],
  },
  json: { '~standard': UpdateTeamMemberRequestSchema['~standard'] },
  response: { '~standard': UpdateTeamMemberResultSchema['~standard'] },
})

export const postXAmzTargetCodeStar20170419UpdateUserProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeStar_20170419.UpdateUserProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateUserProfileRequestSchema['~standard'] },
  response: { '~standard': UpdateUserProfileResultSchema['~standard'] },
})
