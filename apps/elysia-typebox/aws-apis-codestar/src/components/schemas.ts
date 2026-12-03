import { t } from 'elysia'

export const ClientRequestTokenSchema = t.String({
  pattern: '^[\\w:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export const AssociateTeamMemberResultSchema = t.Object({
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
})

export const ProjectIdSchema = t.String({
  pattern: '^[a-z][a-z0-9-]+$',
  minLength: 2,
  maxLength: 15,
})

export const UserArnSchema = t.String({
  pattern:
    '^arn:aws:iam::\\d{12}:user(?:(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F))[\\w+=,.@-]+$',
  minLength: 32,
  maxLength: 95,
})

export const RoleSchema = t.String({ pattern: '^(Owner|Viewer|Contributor)$' })

export const RemoteAccessAllowedSchema = t.Boolean()

export const AssociateTeamMemberRequestSchema = t.Object(
  {
    projectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    projectRole: t.Intersect([RoleSchema, t.Unknown()]),
    remoteAccessAllowed: t.Optional(t.Intersect([RemoteAccessAllowedSchema, t.Unknown()])),
  },
  { title: 'AssociateTeamMemberRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const ProjectNotFoundExceptionSchema = t.Unknown()

export const TeamMemberAlreadyAssociatedExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InvalidServiceRoleExceptionSchema = t.Unknown()

export const ProjectConfigurationExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const ProjectArnSchema = t.String({
  pattern: '^arn:aws[^:\\s]*:codestar:[^:\\s]+:[0-9]{12}:project\\/[a-z]([a-z0-9|-])+$',
})

export const ProjectTemplateIdSchema = t.String({
  pattern:
    '^arn:aws[^:\\s]{0,5}:codestar:[^:\\s]+::project-template(\\/(github|codecommit))?\\/[a-z0-9-]+$',
  minLength: 1,
})

export const CreateProjectResultSchema = t.Object({
  id: t.Intersect([ProjectIdSchema, t.Unknown()]),
  arn: t.Intersect([ProjectArnSchema, t.Unknown()]),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  projectTemplateId: t.Optional(t.Intersect([ProjectTemplateIdSchema, t.Unknown()])),
})

export const ProjectNameSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export const ProjectDescriptionSchema = t.String({ pattern: '^$|^\\S(.*\\S)?$', maxLength: 1024 })

export const BucketNameSchema = t.String({ minLength: 3, maxLength: 63 })

export const BucketKeySchema = t.String()

export const S3LocationSchema = t.Object(
  {
    bucketName: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    bucketKey: t.Optional(t.Intersect([BucketKeySchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon S3 location where the source code files provided with the project request are stored.',
  },
)

export const CodeSourceSchema = t.Object(
  { s3: t.Intersect([S3LocationSchema, t.Unknown()]) },
  {
    description:
      'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
  },
)

export const RepositoryNameSchema = t.String({
  pattern: '^\\S[\\w.-]*$',
  minLength: 1,
  maxLength: 100,
})

export const CodeCommitCodeDestinationSchema = t.Object(
  { name: t.Intersect([RepositoryNameSchema, t.Unknown()]) },
  {
    description:
      'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  },
)

export const RepositoryDescriptionSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 1000,
})

export const RepositoryTypeSchema = t.String({ pattern: '^(user|organization|User|Organization)$' })

export const RepositoryOwnerSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export const RepositoryIsPrivateSchema = t.Boolean()

export const RepositoryEnableIssuesSchema = t.Boolean()

export const GitHubPersonalTokenSchema = t.String({ minLength: 1 })

export const GitHubCodeDestinationSchema = t.Object(
  {
    name: t.Intersect([RepositoryNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([RepositoryDescriptionSchema, t.Unknown()])),
    type: t.Intersect([RepositoryTypeSchema, t.Unknown()]),
    owner: t.Intersect([RepositoryOwnerSchema, t.Unknown()]),
    privateRepository: t.Intersect([RepositoryIsPrivateSchema, t.Unknown()]),
    issuesEnabled: t.Intersect([RepositoryEnableIssuesSchema, t.Unknown()]),
    token: t.Intersect([GitHubPersonalTokenSchema, t.Unknown()]),
  },
  {
    description:
      'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  },
)

export const CodeDestinationSchema = t.Object(
  {
    codeCommit: t.Optional(t.Intersect([CodeCommitCodeDestinationSchema, t.Unknown()])),
    gitHub: t.Optional(t.Intersect([GitHubCodeDestinationSchema, t.Unknown()])),
  },
  {
    description:
      'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
  },
)

export const CodeSchema = t.Object(
  {
    source: t.Intersect([CodeSourceSchema, t.Unknown()]),
    destination: t.Intersect([CodeDestinationSchema, t.Unknown()]),
  },
  {
    description:
      'Location and destination information about the source code files provided with the project request. The source code is uploaded to the new project source repository after project creation.',
  },
)

export const SourceCodeSchema = t.Array(CodeSchema)

export const ToolchainSourceSchema = t.Object(
  { s3: t.Intersect([S3LocationSchema, t.Unknown()]) },
  {
    description:
      'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
  },
)

export const RoleArnSchema = t.String({ minLength: 1, maxLength: 1224 })

export const TemplateParameterValueSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 100,
})

export const TemplateParameterMapSchema = t.Record(t.String(), TemplateParameterValueSchema, {
  maxProperties: 25,
})

export const ToolchainSchema = t.Object(
  {
    source: t.Intersect([ToolchainSourceSchema, t.Unknown()]),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    stackParameters: t.Optional(t.Intersect([TemplateParameterMapSchema, t.Unknown()])),
  },
  {
    description:
      'The toolchain template file provided with the project request. AWS CodeStar uses the template to provision the toolchain stack in AWS CloudFormation.',
  },
)

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const TagsSchema = t.Record(t.String(), TagValueSchema)

export const CreateProjectRequestSchema = t.Object(
  {
    name: t.Intersect([ProjectNameSchema, t.Unknown()]),
    id: t.Intersect([ProjectIdSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    sourceCode: t.Optional(t.Intersect([SourceCodeSchema, t.Unknown()])),
    toolchain: t.Optional(t.Intersect([ToolchainSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateProjectRequest' },
)

export const ProjectAlreadyExistsExceptionSchema = t.Unknown()

export const ProjectCreationFailedExceptionSchema = t.Unknown()

export const UserProfileDisplayNameSchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 64,
})

export const EmailSchema = t.String({
  pattern: '^[\\w-.+]+@[\\w-.+]+$',
  minLength: 3,
  maxLength: 128,
})

export const SshPublicKeySchema = t.String({
  pattern: '^[\\t\\r\\n\\u0020-\\u00FF]*$',
  maxLength: 16384,
})

export const CreatedTimestampSchema = t.Date()

export const LastModifiedTimestampSchema = t.Date()

export const CreateUserProfileResultSchema = t.Object({
  userArn: t.Intersect([UserArnSchema, t.Unknown()]),
  displayName: t.Optional(t.Intersect([UserProfileDisplayNameSchema, t.Unknown()])),
  emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
  createdTimestamp: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  lastModifiedTimestamp: t.Optional(t.Intersect([LastModifiedTimestampSchema, t.Unknown()])),
})

export const CreateUserProfileRequestSchema = t.Object(
  {
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    displayName: t.Intersect([UserProfileDisplayNameSchema, t.Unknown()]),
    emailAddress: t.Intersect([EmailSchema, t.Unknown()]),
    sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
  },
  { title: 'CreateUserProfileRequest' },
)

export const UserProfileAlreadyExistsExceptionSchema = t.Unknown()

export const StackIdSchema = t.String({
  pattern: '^arn:aws[^:\\s]*:cloudformation:[^:\\s]+:[0-9]{12}:stack\\/[^:\\s]+\\/[^:\\s]+$',
})

export const DeleteProjectResultSchema = t.Object({
  stackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
  projectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
})

export const DeleteStackSchema = t.Boolean()

export const DeleteProjectRequestSchema = t.Object(
  {
    id: t.Intersect([ProjectIdSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    deleteStack: t.Optional(t.Intersect([DeleteStackSchema, t.Unknown()])),
  },
  { title: 'DeleteProjectRequest' },
)

export const DeleteUserProfileResultSchema = t.Object({
  userArn: t.Intersect([UserArnSchema, t.Unknown()]),
})

export const DeleteUserProfileRequestSchema = t.Object(
  { userArn: t.Intersect([UserArnSchema, t.Unknown()]) },
  { title: 'DeleteUserProfileRequest' },
)

export const StateSchema = t.String({
  pattern:
    '^(CreateInProgress|CreateComplete|CreateFailed|DeleteComplete|DeleteFailed|DeleteInProgress|UpdateComplete|UpdateInProgress|UpdateFailed|Unknown)$',
})

export const ReasonSchema = t.String({ pattern: '^$|^\\S(.*\\S)?$', maxLength: 1024 })

export const ProjectStatusSchema = t.Object(
  {
    state: t.Intersect([StateSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
  },
  {
    description: 'An indication of whether a project creation or deletion is failed or successful.',
  },
)

export const DescribeProjectResultSchema = t.Object({
  name: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
  id: t.Optional(t.Intersect([ProjectIdSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
  clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  createdTimeStamp: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  stackId: t.Optional(t.Intersect([StackIdSchema, t.Unknown()])),
  projectTemplateId: t.Optional(t.Intersect([ProjectTemplateIdSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([ProjectStatusSchema, t.Unknown()])),
})

export const DescribeProjectRequestSchema = t.Object(
  { id: t.Intersect([ProjectIdSchema, t.Unknown()]) },
  { title: 'DescribeProjectRequest' },
)

export const DescribeUserProfileResultSchema = t.Object({
  userArn: t.Intersect([UserArnSchema, t.Unknown()]),
  displayName: t.Optional(t.Intersect([UserProfileDisplayNameSchema, t.Unknown()])),
  emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
  createdTimestamp: t.Intersect([CreatedTimestampSchema, t.Unknown()]),
  lastModifiedTimestamp: t.Intersect([LastModifiedTimestampSchema, t.Unknown()]),
})

export const DescribeUserProfileRequestSchema = t.Object(
  { userArn: t.Intersect([UserArnSchema, t.Unknown()]) },
  { title: 'DescribeUserProfileRequest' },
)

export const UserProfileNotFoundExceptionSchema = t.Unknown()

export const DisassociateTeamMemberResultSchema = t.Object({})

export const DisassociateTeamMemberRequestSchema = t.Object(
  {
    projectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
  },
  { title: 'DisassociateTeamMemberRequest' },
)

export const ProjectSummarySchema = t.Object(
  {
    projectId: t.Optional(t.Intersect([ProjectIdSchema, t.Unknown()])),
    projectArn: t.Optional(t.Intersect([ProjectArnSchema, t.Unknown()])),
  },
  { description: 'Information about the metadata for a project.' },
)

export const ProjectsListSchema = t.Array(ProjectSummarySchema)

export const PaginationTokenSchema = t.String({
  pattern: '^[\\w/+=]+$',
  minLength: 1,
  maxLength: 512,
})

export const ListProjectsResultSchema = t.Object({
  projects: t.Intersect([ProjectsListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListProjectsRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListProjectsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ResourceIdSchema = t.String({ pattern: '^arn\\:aws\\:\\S.*\\:.*', minLength: 11 })

export const ResourceSchema = t.Object(
  { id: t.Intersect([ResourceIdSchema, t.Unknown()]) },
  { description: 'Information about a resource for a project.' },
)

export const ResourcesResultSchema = t.Array(ResourceSchema)

export const ListResourcesResultSchema = t.Object({
  resources: t.Optional(t.Intersect([ResourcesResultSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListResourcesRequestSchema = t.Object(
  {
    projectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourcesRequest' },
)

export const ListTagsForProjectResultSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTagsForProjectRequestSchema = t.Object(
  {
    id: t.Intersect([ProjectIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTagsForProjectRequest' },
)

export const TeamMemberSchema = t.Object(
  {
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    projectRole: t.Intersect([RoleSchema, t.Unknown()]),
    remoteAccessAllowed: t.Optional(t.Intersect([RemoteAccessAllowedSchema, t.Unknown()])),
  },
  { description: 'Information about a team member in a project.' },
)

export const TeamMemberResultSchema = t.Array(TeamMemberSchema)

export const ListTeamMembersResultSchema = t.Object({
  teamMembers: t.Intersect([TeamMemberResultSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListTeamMembersRequestSchema = t.Object(
  {
    projectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTeamMembersRequest' },
)

export const UserProfileSummarySchema = t.Object(
  {
    userArn: t.Optional(t.Intersect([UserArnSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([UserProfileDisplayNameSchema, t.Unknown()])),
    emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
  },
  { description: "Information about a user's profile in AWS CodeStar." },
)

export const UserProfilesListSchema = t.Array(UserProfileSummarySchema)

export const ListUserProfilesResultSchema = t.Object({
  userProfiles: t.Intersect([UserProfilesListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListUserProfilesRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListUserProfilesRequest' },
)

export const TagProjectResultSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const TagProjectRequestSchema = t.Object(
  { id: t.Intersect([ProjectIdSchema, t.Unknown()]), tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagProjectRequest' },
)

export const UntagProjectResultSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagKeysSchema = t.Array(TagKeySchema)

export const UntagProjectRequestSchema = t.Object(
  {
    id: t.Intersect([ProjectIdSchema, t.Unknown()]),
    tags: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagProjectRequest' },
)

export const UpdateProjectResultSchema = t.Object({})

export const UpdateProjectRequestSchema = t.Object(
  {
    id: t.Intersect([ProjectIdSchema, t.Unknown()]),
    name: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ProjectDescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateProjectRequest' },
)

export const UpdateTeamMemberResultSchema = t.Object({
  userArn: t.Optional(t.Intersect([UserArnSchema, t.Unknown()])),
  projectRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
  remoteAccessAllowed: t.Optional(t.Intersect([RemoteAccessAllowedSchema, t.Unknown()])),
})

export const UpdateTeamMemberRequestSchema = t.Object(
  {
    projectId: t.Intersect([ProjectIdSchema, t.Unknown()]),
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    projectRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    remoteAccessAllowed: t.Optional(t.Intersect([RemoteAccessAllowedSchema, t.Unknown()])),
  },
  { title: 'UpdateTeamMemberRequest' },
)

export const TeamMemberNotFoundExceptionSchema = t.Unknown()

export const UpdateUserProfileResultSchema = t.Object({
  userArn: t.Intersect([UserArnSchema, t.Unknown()]),
  displayName: t.Optional(t.Intersect([UserProfileDisplayNameSchema, t.Unknown()])),
  emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
  createdTimestamp: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  lastModifiedTimestamp: t.Optional(t.Intersect([LastModifiedTimestampSchema, t.Unknown()])),
})

export const UpdateUserProfileRequestSchema = t.Object(
  {
    userArn: t.Intersect([UserArnSchema, t.Unknown()]),
    displayName: t.Optional(t.Intersect([UserProfileDisplayNameSchema, t.Unknown()])),
    emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    sshPublicKey: t.Optional(t.Intersect([SshPublicKeySchema, t.Unknown()])),
  },
  { title: 'UpdateUserProfileRequest' },
)

export const TemplateParameterKeySchema = t.String({
  pattern: '^\\S(.*\\S)?$',
  minLength: 1,
  maxLength: 30,
})
