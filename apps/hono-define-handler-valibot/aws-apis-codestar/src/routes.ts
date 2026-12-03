import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[\w:\/-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const AssociateTeamMemberResultSchema = v.partial(
  v.object({
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user- or system-generated token from the initial request that can be used to repeat the request.',
        ),
      ),
    ]),
  }),
)

export type AssociateTeamMemberResult = v.InferOutput<typeof AssociateTeamMemberResultSchema>

export const ProjectIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z][a-z0-9-]+$/),
  v.minCodePoints(2),
  v.maxCodePoints(15),
)

export type ProjectId = v.InferOutput<typeof ProjectIdSchema>

export const UserArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:iam::\d{12}:user(?:(\u002F)|(\u002F[\u0021-\u007E]+\u002F))[\w+=,.@-]+$/),
  v.minCodePoints(32),
  v.maxCodePoints(95),
)

export type UserArn = v.InferOutput<typeof UserArnSchema>

export const RoleSchema = v.pipe(v.string(), v.regex(/^(Owner|Viewer|Contributor)$/))

export type Role = v.InferOutput<typeof RoleSchema>

export const RemoteAccessAllowedSchema = v.boolean()

export type RemoteAccessAllowed = v.InferOutput<typeof RemoteAccessAllowedSchema>

export const AssociateTeamMemberRequestSchema = v.object({
  projectId: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project to which you will add the IAM user.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user- or system-generated token that identifies the entity that requested the team member association to the project. This token can be used to repeat the request.',
        ),
      ),
    ]),
  ),
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) for the IAM user you want to add to the AWS CodeStar project.',
      ),
    ),
  ]),
  projectRole: v.intersect([
    RoleSchema,
    v.pipe(
      v.any(),
      v.description(
        'The AWS CodeStar project role that will apply to this user. This role determines what actions a user can take in an AWS CodeStar project.',
      ),
    ),
  ]),
  remoteAccessAllowed: v.optional(
    v.intersect([
      RemoteAccessAllowedSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the team member is allowed to use an SSH public/private key pair to remotely access project resources, for example Amazon EC2 instances.',
        ),
      ),
    ]),
  ),
})

export type AssociateTeamMemberRequest = v.InferOutput<typeof AssociateTeamMemberRequestSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ProjectNotFoundExceptionSchema = v.any()

export type ProjectNotFoundException = v.InferOutput<typeof ProjectNotFoundExceptionSchema>

export const TeamMemberAlreadyAssociatedExceptionSchema = v.any()

export type TeamMemberAlreadyAssociatedException = v.InferOutput<
  typeof TeamMemberAlreadyAssociatedExceptionSchema
>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InvalidServiceRoleExceptionSchema = v.any()

export type InvalidServiceRoleException = v.InferOutput<typeof InvalidServiceRoleExceptionSchema>

export const ProjectConfigurationExceptionSchema = v.any()

export type ProjectConfigurationException = v.InferOutput<
  typeof ProjectConfigurationExceptionSchema
>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const ProjectArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:\s]*:codestar:[^:\s]+:[0-9]{12}:project\/[a-z]([a-z0-9|-])+$/),
)

export type ProjectArn = v.InferOutput<typeof ProjectArnSchema>

export const ProjectTemplateIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^:\s]{0,5}:codestar:[^:\s]+::project-template(\/(github|codecommit))?\/[a-z0-9-]+$/,
  ),
  v.minCodePoints(1),
)

export type ProjectTemplateId = v.InferOutput<typeof ProjectTemplateIdSchema>

export const CreateProjectResultSchema = v.object({
  id: v.intersect([ProjectIdSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
  arn: v.intersect([
    ProjectArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the created project.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user- or system-generated token that identifies the entity that requested project creation.',
        ),
      ),
    ]),
  ),
  projectTemplateId: v.optional(
    v.intersect([
      ProjectTemplateIdSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  ),
})

export type CreateProjectResult = v.InferOutput<typeof CreateProjectResultSchema>

export const ProjectNameSchema = v.pipe(
  v.string(),
  v.regex(/^\S(.*\S)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const ProjectDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^$|^\S(.*\S)?$/),
  v.maxCodePoints(1024),
)

export type ProjectDescription = v.InferOutput<typeof ProjectDescriptionSchema>

export const BucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const BucketKeySchema = v.string()

export type BucketKey = v.InferOutput<typeof BucketKeySchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket name where the source code files provided with the project request are stored.',
          ),
        ),
      ]),
      bucketKey: v.intersect([
        BucketKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 object key where the source code files provided with the project request are stored.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Amazon S3 location where the source code files provided with the project request are stored.',
  ),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const CodeSourceSchema = v.pipe(
  v.object({
    s3: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the Amazon S3 location where the source code files provided with the project request are stored. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
  ),
)

export type CodeSource = v.InferOutput<typeof CodeSourceSchema>

export const RepositoryNameSchema = v.pipe(
  v.string(),
  v.regex(/^\S[\w.-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const CodeCommitCodeDestinationSchema = v.pipe(
  v.object({
    name: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the AWS CodeCommit repository to be created in AWS CodeStar.'),
      ),
    ]),
  }),
  v.description(
    'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  ),
)

export type CodeCommitCodeDestination = v.InferOutput<typeof CodeCommitCodeDestinationSchema>

export const RepositoryDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^\S(.*\S)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type RepositoryDescription = v.InferOutput<typeof RepositoryDescriptionSchema>

export const RepositoryTypeSchema = v.pipe(
  v.string(),
  v.regex(/^(user|organization|User|Organization)$/),
)

export type RepositoryType = v.InferOutput<typeof RepositoryTypeSchema>

export const RepositoryOwnerSchema = v.pipe(
  v.string(),
  v.regex(/^\S(.*\S)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RepositoryOwner = v.InferOutput<typeof RepositoryOwnerSchema>

export const RepositoryIsPrivateSchema = v.boolean()

export type RepositoryIsPrivate = v.InferOutput<typeof RepositoryIsPrivateSchema>

export const RepositoryEnableIssuesSchema = v.boolean()

export type RepositoryEnableIssues = v.InferOutput<typeof RepositoryEnableIssuesSchema>

export const GitHubPersonalTokenSchema = v.pipe(v.string(), v.minCodePoints(1))

export type GitHubPersonalToken = v.InferOutput<typeof GitHubPersonalTokenSchema>

export const GitHubCodeDestinationSchema = v.pipe(
  v.object({
    name: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('Name of the GitHub repository to be created in AWS CodeStar.'),
      ),
    ]),
    description: v.optional(
      v.intersect([
        RepositoryDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Description for the GitHub repository to be created in AWS CodeStar. This description displays in GitHub after the repository is created.',
          ),
        ),
      ]),
    ),
    type: v.intersect([
      RepositoryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of GitHub repository to be created in AWS CodeStar. Valid values are User or Organization.',
        ),
      ),
    ]),
    owner: v.intersect([
      RepositoryOwnerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The GitHub username for the owner of the GitHub repository to be created in AWS CodeStar. If this repository should be owned by a GitHub organization, provide its name.',
        ),
      ),
    ]),
    privateRepository: v.intersect([
      RepositoryIsPrivateSchema,
      v.pipe(
        v.any(),
        v.description('Whether the GitHub repository is to be a private repository.'),
      ),
    ]),
    issuesEnabled: v.intersect([
      RepositoryEnableIssuesSchema,
      v.pipe(v.any(), v.description('Whether to enable issues for the GitHub repository.')),
    ]),
    token: v.intersect([
      GitHubPersonalTokenSchema,
      v.pipe(
        v.any(),
        v.description("The GitHub user's personal access token for the GitHub repository."),
      ),
    ]),
  }),
  v.description(
    'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  ),
)

export type GitHubCodeDestination = v.InferOutput<typeof GitHubCodeDestinationSchema>

export const CodeDestinationSchema = v.pipe(
  v.partial(
    v.object({
      codeCommit: v.intersect([
        CodeCommitCodeDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
          ),
        ),
      ]),
      gitHub: v.intersect([
        GitHubCodeDestinationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
  ),
)

export type CodeDestination = v.InferOutput<typeof CodeDestinationSchema>

export const CodeSchema = v.pipe(
  v.object({
    source: v.intersect([
      CodeSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
        ),
      ),
    ]),
    destination: v.intersect([
      CodeDestinationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
        ),
      ),
    ]),
  }),
  v.description(
    'Location and destination information about the source code files provided with the project request. The source code is uploaded to the new project source repository after project creation.',
  ),
)

export type Code = v.InferOutput<typeof CodeSchema>

export const SourceCodeSchema = v.array(CodeSchema)

export type SourceCode = v.InferOutput<typeof SourceCodeSchema>

export const ToolchainSourceSchema = v.pipe(
  v.object({
    s3: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket where the toolchain template file provided with the project request is stored.',
        ),
      ),
    ]),
  }),
  v.description(
    'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
  ),
)

export type ToolchainSource = v.InferOutput<typeof ToolchainSourceSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1224))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const TemplateParameterValueSchema = v.pipe(
  v.string(),
  v.regex(/^\S(.*\S)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type TemplateParameterValue = v.InferOutput<typeof TemplateParameterValueSchema>

export const TemplateParameterMapSchema = v.record(v.string(), TemplateParameterValueSchema)

export type TemplateParameterMap = v.InferOutput<typeof TemplateParameterMapSchema>

export const ToolchainSchema = v.pipe(
  v.object({
    source: v.intersect([
      ToolchainSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
        ),
      ),
    ]),
    roleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The service role ARN for AWS CodeStar to use for the toolchain template during stack provisioning.',
          ),
        ),
      ]),
    ),
    stackParameters: v.optional(
      v.intersect([
        TemplateParameterMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of parameter overrides to be passed into the toolchain template during stack provisioning, if any.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The toolchain template file provided with the project request. AWS CodeStar uses the template to provision the toolchain stack in AWS CloudFormation.',
  ),
)

export type Toolchain = v.InferOutput<typeof ToolchainSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateProjectRequestSchema = v.object({
  name: v.intersect([
    ProjectNameSchema,
    v.pipe(
      v.any(),
      v.description('The display name for the project to be created in AWS CodeStar.'),
    ),
  ]),
  id: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project to be created in AWS CodeStar.')),
  ]),
  description: v.optional(
    v.intersect([
      ProjectDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the project, if any.')),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user- or system-generated token that identifies the entity that requested project creation. This token can be used to repeat the request.',
        ),
      ),
    ]),
  ),
  sourceCode: v.optional(
    v.intersect([
      SourceCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the Code objects submitted with the project request. If this parameter is specified, the request must also include the toolchain parameter.',
        ),
      ),
    ]),
  ),
  toolchain: v.optional(
    v.intersect([
      ToolchainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the toolchain template file submitted with the project request. If this parameter is specified, the request must also include the sourceCode parameter.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags created for the project.'))]),
  ),
})

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const ProjectAlreadyExistsExceptionSchema = v.any()

export type ProjectAlreadyExistsException = v.InferOutput<
  typeof ProjectAlreadyExistsExceptionSchema
>

export const ProjectCreationFailedExceptionSchema = v.any()

export type ProjectCreationFailedException = v.InferOutput<
  typeof ProjectCreationFailedExceptionSchema
>

export const UserProfileDisplayNameSchema = v.pipe(
  v.string(),
  v.regex(/^\S(.*\S)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type UserProfileDisplayName = v.InferOutput<typeof UserProfileDisplayNameSchema>

export const EmailSchema = v.pipe(
  v.string(),
  v.regex(/^[\w-.+]+@[\w-.+]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(128),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const SshPublicKeySchema = v.pipe(
  v.string(),
  v.regex(/^[\t\r\n\u0020-\u00FF]*$/),
  v.maxCodePoints(16384),
)

export type SshPublicKey = v.InferOutput<typeof SshPublicKeySchema>

export const CreatedTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedTimestamp = v.InferOutput<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModifiedTimestamp = v.InferOutput<typeof LastModifiedTimestampSchema>

export const CreateUserProfileResultSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user in IAM.')),
  ]),
  displayName: v.optional(
    v.intersect([
      UserProfileDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        ),
      ),
    ]),
  ),
  emailAddress: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        ),
      ),
    ]),
  ),
  sshPublicKey: v.optional(
    v.intersect([
      SshPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
        ),
      ),
    ]),
  ),
  createdTimestamp: v.optional(
    v.intersect([
      CreatedTimestampSchema,
      v.pipe(v.any(), v.description('The date the user profile was created, in timestamp format.')),
    ]),
  ),
  lastModifiedTimestamp: v.optional(
    v.intersect([
      LastModifiedTimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date the user profile was last modified, in timestamp format.'),
      ),
    ]),
  ),
})

export type CreateUserProfileResult = v.InferOutput<typeof CreateUserProfileResultSchema>

export const CreateUserProfileRequestSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user in IAM.')),
  ]),
  displayName: v.intersect([
    UserProfileDisplayNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name that will be displayed as the friendly name for the user in AWS CodeStar. ',
      ),
    ),
  ]),
  emailAddress: v.intersect([
    EmailSchema,
    v.pipe(
      v.any(),
      v.description(
        "The email address that will be displayed as part of the user's profile in AWS CodeStar.",
      ),
    ),
  ]),
  sshPublicKey: v.optional(
    v.intersect([
      SshPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        ),
      ),
    ]),
  ),
})

export type CreateUserProfileRequest = v.InferOutput<typeof CreateUserProfileRequestSchema>

export const UserProfileAlreadyExistsExceptionSchema = v.any()

export type UserProfileAlreadyExistsException = v.InferOutput<
  typeof UserProfileAlreadyExistsExceptionSchema
>

export const StackIdSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[^:\s]*:cloudformation:[^:\s]+:[0-9]{12}:stack\/[^:\s]+\/[^:\s]+$/),
)

export type StackId = v.InferOutput<typeof StackIdSchema>

export const DeleteProjectResultSchema = v.partial(
  v.object({
    stackId: v.intersect([
      StackIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the primary stack in AWS CloudFormation that will be deleted as part of deleting the project and its resources.',
        ),
      ),
    ]),
    projectArn: v.intersect([
      ProjectArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deleted project.')),
    ]),
  }),
)

export type DeleteProjectResult = v.InferOutput<typeof DeleteProjectResultSchema>

export const DeleteStackSchema = v.boolean()

export type DeleteStack = v.InferOutput<typeof DeleteStackSchema>

export const DeleteProjectRequestSchema = v.object({
  id: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project to be deleted in AWS CodeStar.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user- or system-generated token that identifies the entity that requested project deletion. This token can be used to repeat the request. ',
        ),
      ),
    ]),
  ),
  deleteStack: v.optional(
    v.intersect([
      DeleteStackSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether to send a delete request for the primary stack in AWS CloudFormation originally used to generate the project and its resources. This option will delete all AWS resources for the project (except for any buckets in Amazon S3) as well as deleting the project itself. Recommended for most use cases.',
        ),
      ),
    ]),
  ),
})

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DeleteUserProfileResultSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the user deleted from AWS CodeStar.'),
    ),
  ]),
})

export type DeleteUserProfileResult = v.InferOutput<typeof DeleteUserProfileResultSchema>

export const DeleteUserProfileRequestSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the user to delete from AWS CodeStar.'),
    ),
  ]),
})

export type DeleteUserProfileRequest = v.InferOutput<typeof DeleteUserProfileRequestSchema>

export const StateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(CreateInProgress|CreateComplete|CreateFailed|DeleteComplete|DeleteFailed|DeleteInProgress|UpdateComplete|UpdateInProgress|UpdateFailed|Unknown)$/,
  ),
)

export type State = v.InferOutput<typeof StateSchema>

export const ReasonSchema = v.pipe(v.string(), v.regex(/^$|^\S(.*\S)?$/), v.maxCodePoints(1024))

export type Reason = v.InferOutput<typeof ReasonSchema>

export const ProjectStatusSchema = v.pipe(
  v.object({
    state: v.intersect([
      StateSchema,
      v.pipe(v.any(), v.description('The phase of completion for a project creation or deletion.')),
    ]),
    reason: v.optional(
      v.intersect([
        ReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the case of a project creation or deletion failure, a reason for the failure.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An indication of whether a project creation or deletion is failed or successful.'),
)

export type ProjectStatus = v.InferOutput<typeof ProjectStatusSchema>

export const DescribeProjectResultSchema = v.partial(
  v.object({
    name: v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The display name for the project.')),
    ]),
    id: v.intersect([ProjectIdSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
    arn: v.intersect([
      ProjectArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the project.')),
    ]),
    description: v.intersect([
      ProjectDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the project, if any.')),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user- or system-generated token that identifies the entity that requested project creation. ',
        ),
      ),
    ]),
    createdTimeStamp: v.intersect([
      CreatedTimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time the project was created, in timestamp format.'),
      ),
    ]),
    stackId: v.intersect([
      StackIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the primary stack in AWS CloudFormation used to generate resources for the project.',
        ),
      ),
    ]),
    projectTemplateId: v.intersect([
      ProjectTemplateIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID for the AWS CodeStar project template used to create the project.'),
      ),
    ]),
    status: v.intersect([
      ProjectStatusSchema,
      v.pipe(v.any(), v.description('The project creation or deletion status.')),
    ]),
  }),
)

export type DescribeProjectResult = v.InferOutput<typeof DescribeProjectResultSchema>

export const DescribeProjectRequestSchema = v.object({
  id: v.intersect([ProjectIdSchema, v.pipe(v.any(), v.description('The ID of the project.'))]),
})

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const DescribeUserProfileResultSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
  ]),
  displayName: v.optional(
    v.intersect([
      UserProfileDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The display name shown for the user in AWS CodeStar projects. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
        ),
      ),
    ]),
  ),
  emailAddress: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address for the user. Optional.')),
    ]),
  ),
  sshPublicKey: v.optional(
    v.intersect([
      SshPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The SSH public key associated with the user. This SSH public key is associated with the user profile, and can be used in conjunction with the associated private key for access to project resources, such as Amazon EC2 instances, if a project owner grants remote access to those resources.',
        ),
      ),
    ]),
  ),
  createdTimestamp: v.intersect([
    CreatedTimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The date and time when the user profile was created in AWS CodeStar, in timestamp format.',
      ),
    ),
  ]),
  lastModifiedTimestamp: v.intersect([
    LastModifiedTimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'The date and time when the user profile was last modified, in timestamp format.',
      ),
    ),
  ]),
})

export type DescribeUserProfileResult = v.InferOutput<typeof DescribeUserProfileResultSchema>

export const DescribeUserProfileRequestSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
  ]),
})

export type DescribeUserProfileRequest = v.InferOutput<typeof DescribeUserProfileRequestSchema>

export const UserProfileNotFoundExceptionSchema = v.any()

export type UserProfileNotFoundException = v.InferOutput<typeof UserProfileNotFoundExceptionSchema>

export const DisassociateTeamMemberResultSchema = v.partial(v.object({}))

export type DisassociateTeamMemberResult = v.InferOutput<typeof DisassociateTeamMemberResultSchema>

export const DisassociateTeamMemberRequestSchema = v.object({
  projectId: v.intersect([
    ProjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the AWS CodeStar project from which you want to remove a team member.',
      ),
    ),
  ]),
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM user or group whom you want to remove from the project.',
      ),
    ),
  ]),
})

export type DisassociateTeamMemberRequest = v.InferOutput<
  typeof DisassociateTeamMemberRequestSchema
>

export const ProjectSummarySchema = v.pipe(
  v.partial(
    v.object({
      projectId: v.intersect([
        ProjectIdSchema,
        v.pipe(v.any(), v.description('The ID of the project.')),
      ]),
      projectArn: v.intersect([
        ProjectArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the project.')),
      ]),
    }),
  ),
  v.description('Information about the metadata for a project.'),
)

export type ProjectSummary = v.InferOutput<typeof ProjectSummarySchema>

export const ProjectsListSchema = v.array(ProjectSummarySchema)

export type ProjectsList = v.InferOutput<typeof ProjectsListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[\w\/+=]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListProjectsResultSchema = v.object({
  projects: v.intersect([
    ProjectsListSchema,
    v.pipe(v.any(), v.description('A list of projects.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        ),
      ),
    ]),
  ),
})

export type ListProjectsResult = v.InferOutput<typeof ListProjectsResultSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListProjectsRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token to be used to return the next set of results, if the results cannot be returned in one response.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum amount of data that can be contained in a single set of results.',
        ),
      ),
    ]),
  }),
)

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/^arn\:aws\:\S.*\:.*/),
  v.minCodePoints(11),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ResourceSchema = v.pipe(
  v.object({
    id: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.description('Information about a resource for a project.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourcesResultSchema = v.array(ResourceSchema)

export type ResourcesResult = v.InferOutput<typeof ResourcesResultSchema>

export const ListResourcesResultSchema = v.partial(
  v.object({
    resources: v.intersect([
      ResourcesResultSchema,
      v.pipe(v.any(), v.description('An array of resources associated with the project. ')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        ),
      ),
    ]),
  }),
)

export type ListResourcesResult = v.InferOutput<typeof ListResourcesResultSchema>

export const ListResourcesRequestSchema = v.object({
  projectId: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token for the next set of results, if the results cannot be returned in one response.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum amount of data that can be contained in a single set of results.',
        ),
      ),
    ]),
  ),
})

export type ListResourcesRequest = v.InferOutput<typeof ListResourcesRequestSchema>

export const ListTagsForProjectResultSchema = v.partial(
  v.object({
    tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags for the project.'))]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  }),
)

export type ListTagsForProjectResult = v.InferOutput<typeof ListTagsForProjectResultSchema>

export const ListTagsForProjectRequestSchema = v.object({
  id: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project to get tags for.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([MaxResultsSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
  ),
})

export type ListTagsForProjectRequest = v.InferOutput<typeof ListTagsForProjectRequestSchema>

export const TeamMemberSchema = v.pipe(
  v.object({
    userArn: v.intersect([
      UserArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user in IAM.')),
    ]),
    projectRole: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>. ',
        ),
      ),
    ]),
    remoteAccessAllowed: v.optional(
      v.intersect([
        RemoteAccessAllowedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the user is allowed to remotely access project resources using an SSH public/private key pair.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a team member in a project.'),
)

export type TeamMember = v.InferOutput<typeof TeamMemberSchema>

export const TeamMemberResultSchema = v.array(TeamMemberSchema)

export type TeamMemberResult = v.InferOutput<typeof TeamMemberResultSchema>

export const ListTeamMembersResultSchema = v.object({
  teamMembers: v.intersect([
    TeamMemberResultSchema,
    v.pipe(v.any(), v.description('A list of team member objects for the project.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        ),
      ),
    ]),
  ),
})

export type ListTeamMembersResult = v.InferOutput<typeof ListTeamMembersResultSchema>

export const ListTeamMembersRequestSchema = v.object({
  projectId: v.intersect([
    ProjectIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the project for which you want to list team members.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token for the next set of results, if the results cannot be returned in one response.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of team members you want returned in a response.'),
      ),
    ]),
  ),
})

export type ListTeamMembersRequest = v.InferOutput<typeof ListTeamMembersRequestSchema>

export const UserProfileSummarySchema = v.pipe(
  v.partial(
    v.object({
      userArn: v.intersect([
        UserArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user in IAM.')),
      ]),
      displayName: v.intersect([
        UserProfileDisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The display name of a user in AWS CodeStar. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
          ),
        ),
      ]),
      emailAddress: v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('The email address associated with the user.')),
      ]),
      sshPublicKey: v.intersect([
        SshPublicKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
          ),
        ),
      ]),
    }),
  ),
  v.description("Information about a user's profile in AWS CodeStar."),
)

export type UserProfileSummary = v.InferOutput<typeof UserProfileSummarySchema>

export const UserProfilesListSchema = v.array(UserProfileSummarySchema)

export type UserProfilesList = v.InferOutput<typeof UserProfilesListSchema>

export const ListUserProfilesResultSchema = v.object({
  userProfiles: v.intersect([
    UserProfilesListSchema,
    v.pipe(
      v.any(),
      v.description('All the user profiles configured in AWS CodeStar for an AWS account.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        ),
      ),
    ]),
  ),
})

export type ListUserProfilesResult = v.InferOutput<typeof ListUserProfilesResultSchema>

export const ListUserProfilesRequestSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The continuation token for the next set of results, if the results cannot be returned in one response.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a response.')),
    ]),
  }),
)

export type ListUserProfilesRequest = v.InferOutput<typeof ListUserProfilesRequestSchema>

export const TagProjectResultSchema = v.partial(
  v.object({
    tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags for the project.'))]),
  }),
)

export type TagProjectResult = v.InferOutput<typeof TagProjectResultSchema>

export const TagProjectRequestSchema = v.object({
  id: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project you want to add a tag to.')),
  ]),
  tags: v.intersect([
    TagsSchema,
    v.pipe(v.any(), v.description('The tags you want to add to the project.')),
  ]),
})

export type TagProjectRequest = v.InferOutput<typeof TagProjectRequestSchema>

export const UntagProjectResultSchema = v.partial(v.object({}))

export type UntagProjectResult = v.InferOutput<typeof UntagProjectResultSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagProjectRequestSchema = v.object({
  id: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project to remove tags from.')),
  ]),
  tags: v.intersect([
    TagKeysSchema,
    v.pipe(v.any(), v.description('The tags to remove from the project.')),
  ]),
})

export type UntagProjectRequest = v.InferOutput<typeof UntagProjectRequestSchema>

export const UpdateProjectResultSchema = v.partial(v.object({}))

export type UpdateProjectResult = v.InferOutput<typeof UpdateProjectResultSchema>

export const UpdateProjectRequestSchema = v.object({
  id: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project you want to update.')),
  ]),
  name: v.optional(
    v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The name of the project you want to update.')),
    ]),
  ),
  description: v.optional(
    v.intersect([
      ProjectDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the project, if any.')),
    ]),
  ),
})

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

export const UpdateTeamMemberResultSchema = v.partial(
  v.object({
    userArn: v.intersect([
      UserArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the user whose team membership attributes were updated.',
        ),
      ),
    ]),
    projectRole: v.intersect([
      RoleSchema,
      v.pipe(v.any(), v.description('The project role granted to the user.')),
    ]),
    remoteAccessAllowed: v.intersect([
      RemoteAccessAllowedSchema,
      v.pipe(
        v.any(),
        v.description(
          "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile.",
        ),
      ),
    ]),
  }),
)

export type UpdateTeamMemberResult = v.InferOutput<typeof UpdateTeamMemberResultSchema>

export const UpdateTeamMemberRequestSchema = v.object({
  projectId: v.intersect([
    ProjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the project.')),
  ]),
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the user for whom you want to change team membership attributes.',
      ),
    ),
  ]),
  projectRole: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>.',
        ),
      ),
    ]),
  ),
  remoteAccessAllowed: v.optional(
    v.intersect([
      RemoteAccessAllowedSchema,
      v.pipe(
        v.any(),
        v.description(
          "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile. Even if this is set to True, the user must associate a public key with their profile before the user can access resources.",
        ),
      ),
    ]),
  ),
})

export type UpdateTeamMemberRequest = v.InferOutput<typeof UpdateTeamMemberRequestSchema>

export const TeamMemberNotFoundExceptionSchema = v.any()

export type TeamMemberNotFoundException = v.InferOutput<typeof TeamMemberNotFoundExceptionSchema>

export const UpdateUserProfileResultSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user in IAM.')),
  ]),
  displayName: v.optional(
    v.intersect([
      UserProfileDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        ),
      ),
    ]),
  ),
  emailAddress: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        ),
      ),
    ]),
  ),
  sshPublicKey: v.optional(
    v.intersect([
      SshPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
        ),
      ),
    ]),
  ),
  createdTimestamp: v.optional(
    v.intersect([
      CreatedTimestampSchema,
      v.pipe(v.any(), v.description('The date the user profile was created, in timestamp format.')),
    ]),
  ),
  lastModifiedTimestamp: v.optional(
    v.intersect([
      LastModifiedTimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date the user profile was last modified, in timestamp format.'),
      ),
    ]),
  ),
})

export type UpdateUserProfileResult = v.InferOutput<typeof UpdateUserProfileResultSchema>

export const UpdateUserProfileRequestSchema = v.object({
  userArn: v.intersect([
    UserArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name that will be displayed as the friendly name for the user in AWS CodeStar.',
      ),
    ),
  ]),
  displayName: v.optional(
    v.intersect([
      UserProfileDisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        ),
      ),
    ]),
  ),
  emailAddress: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        ),
      ),
    ]),
  ),
  sshPublicKey: v.optional(
    v.intersect([
      SshPublicKeySchema,
      v.pipe(
        v.any(),
        v.description(
          "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        ),
      ),
    ]),
  ),
})

export type UpdateUserProfileRequest = v.InferOutput<typeof UpdateUserProfileRequestSchema>

export const TemplateParameterKeySchema = v.pipe(
  v.string(),
  v.regex(/^\S(.*\S)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(30),
)

export type TemplateParameterKey = v.InferOutput<typeof TemplateParameterKeySchema>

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

export const postXAmzTargetCodeStar20170419AssociateTeamMemberHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.AssociateTeamMember'),
  }),
  json: AssociateTeamMemberRequestSchema,
  response: AssociateTeamMemberResultSchema,
})

export const postXAmzTargetCodeStar20170419CreateProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.CreateProject'),
  }),
  json: CreateProjectRequestSchema,
  response: CreateProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419CreateUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.CreateUserProfile'),
  }),
  json: CreateUserProfileRequestSchema,
  response: CreateUserProfileResultSchema,
})

export const postXAmzTargetCodeStar20170419DeleteProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.DeleteProject'),
  }),
  json: DeleteProjectRequestSchema,
  response: DeleteProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419DeleteUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.DeleteUserProfile'),
  }),
  json: DeleteUserProfileRequestSchema,
  response: DeleteUserProfileResultSchema,
})

export const postXAmzTargetCodeStar20170419DescribeProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.DescribeProject'),
  }),
  json: DescribeProjectRequestSchema,
  response: DescribeProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419DescribeUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.DescribeUserProfile'),
  }),
  json: DescribeUserProfileRequestSchema,
  response: DescribeUserProfileResultSchema,
})

export const postXAmzTargetCodeStar20170419DisassociateTeamMemberHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.DisassociateTeamMember'),
  }),
  json: DisassociateTeamMemberRequestSchema,
  response: DisassociateTeamMemberResultSchema,
})

export const postXAmzTargetCodeStar20170419ListProjectsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.ListProjects'),
  }),
  json: ListProjectsRequestSchema,
  response: ListProjectsResultSchema,
})

export const postXAmzTargetCodeStar20170419ListResourcesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.ListResources'),
  }),
  json: ListResourcesRequestSchema,
  response: ListResourcesResultSchema,
})

export const postXAmzTargetCodeStar20170419ListTagsForProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.ListTagsForProject'),
  }),
  json: ListTagsForProjectRequestSchema,
  response: ListTagsForProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419ListTeamMembersHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.ListTeamMembers'),
  }),
  json: ListTeamMembersRequestSchema,
  response: ListTeamMembersResultSchema,
})

export const postXAmzTargetCodeStar20170419ListUserProfilesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.ListUserProfiles'),
  }),
  json: ListUserProfilesRequestSchema,
  response: ListUserProfilesResultSchema,
})

export const postXAmzTargetCodeStar20170419TagProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.TagProject'),
  }),
  json: TagProjectRequestSchema,
  response: TagProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419UntagProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.UntagProject'),
  }),
  json: UntagProjectRequestSchema,
  response: UntagProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419UpdateProjectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.UpdateProject'),
  }),
  json: UpdateProjectRequestSchema,
  response: UpdateProjectResultSchema,
})

export const postXAmzTargetCodeStar20170419UpdateTeamMemberHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.UpdateTeamMember'),
  }),
  json: UpdateTeamMemberRequestSchema,
  response: UpdateTeamMemberResultSchema,
})

export const postXAmzTargetCodeStar20170419UpdateUserProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('CodeStar_20170419.UpdateUserProfile'),
  }),
  json: UpdateUserProfileRequestSchema,
  response: UpdateUserProfileResultSchema,
})
