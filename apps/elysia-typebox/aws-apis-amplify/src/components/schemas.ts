import { t } from 'elysia'

export const AppIdSchema = t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 })

export const AppArnSchema = t.String({ maxLength: 1000 })

export const NameSchema = t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 })

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const DescriptionSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 1000 })

export const RepositorySchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 1000 })

export const PlatformSchema = t.UnionEnum(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE'], {
  default: undefined,
})

export const CreateTimeSchema = t.Date()

export const UpdateTimeSchema = t.Date()

export const ServiceRoleArnSchema = t.String({
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 1000,
})

export const EnvValueSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 5500 })

export const EnvironmentVariablesSchema = t.Record(t.String(), EnvValueSchema)

export const DefaultDomainSchema = t.String({ minLength: 1, maxLength: 1000 })

export const EnableBranchAutoBuildSchema = t.Boolean()

export const EnableBranchAutoDeletionSchema = t.Boolean()

export const EnableBasicAuthSchema = t.Boolean()

export const BasicAuthCredentialsSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })

export const SourceSchema = t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 2048 })

export const TargetSchema = t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 2048 })

export const StatusSchema = t.String({ pattern: '.{3,7}', minLength: 3, maxLength: 7 })

export const ConditionSchema = t.String({ pattern: '\\(\\?s\\).*', minLength: 0, maxLength: 2048 })

export const CustomRuleSchema = t.Object(
  {
    source: t.Intersect([SourceSchema, t.Unknown()]),
    target: t.Intersect([TargetSchema, t.Unknown()]),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    condition: t.Optional(t.Intersect([ConditionSchema, t.Unknown()])),
  },
  { description: ' Describes a custom rewrite or redirect rule. ' },
)

export const CustomRulesSchema = t.Array(CustomRuleSchema)

export const LastDeployTimeSchema = t.Date()

export const ThumbnailUrlSchema = t.String({ minLength: 1, maxLength: 2000 })

export const BranchNameSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export const ProductionBranchSchema = t.Object(
  {
    lastDeployTime: t.Optional(t.Intersect([LastDeployTimeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    thumbnailUrl: t.Optional(t.Intersect([ThumbnailUrlSchema, t.Unknown()])),
    branchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
  },
  { description: ' Describes the information about a production branch for an Amplify app. ' },
)

export const BuildSpecSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 25000,
  description: ' The build specification (build spec) file for an Amplify app build. ',
})

export const CustomHeadersSchema = t.String({
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 25000,
})

export const EnableAutoBranchCreationSchema = t.Boolean()

export const AutoBranchCreationPatternSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 2048,
})

export const AutoBranchCreationPatternsSchema = t.Array(AutoBranchCreationPatternSchema)

export const StageSchema = t.UnionEnum(
  ['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST'],
  { default: undefined },
)

export const FrameworkSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const EnableAutoBuildSchema = t.Boolean()

export const EnablePerformanceModeSchema = t.Boolean()

export const EnablePullRequestPreviewSchema = t.Boolean()

export const PullRequestEnvironmentNameSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 20 })

export const AutoBranchCreationConfigSchema = t.Object(
  {
    stage: t.Optional(t.Intersect([StageSchema, t.Unknown()])),
    framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
    enableAutoBuild: t.Optional(t.Intersect([EnableAutoBuildSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
    enablePerformanceMode: t.Optional(t.Intersect([EnablePerformanceModeSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    enablePullRequestPreview: t.Optional(
      t.Intersect([EnablePullRequestPreviewSchema, t.Unknown()]),
    ),
    pullRequestEnvironmentName: t.Optional(
      t.Intersect([PullRequestEnvironmentNameSchema, t.Unknown()]),
    ),
  },
  { description: ' Describes the automated branch creation configuration. ' },
)

export const RepositoryCloneMethodSchema = t.UnionEnum(['SSH', 'TOKEN', 'SIGV4'], {
  default: undefined,
})

export const AppSchema = t.Object(
  {
    appId: t.Intersect([AppIdSchema, t.Unknown()]),
    appArn: t.Intersect([AppArnSchema, t.Unknown()]),
    name: t.Intersect([NameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
    repository: t.Intersect([RepositorySchema, t.Unknown()]),
    platform: t.Intersect([PlatformSchema, t.Unknown()]),
    createTime: t.Intersect([CreateTimeSchema, t.Unknown()]),
    updateTime: t.Intersect([UpdateTimeSchema, t.Unknown()]),
    iamServiceRoleArn: t.Optional(t.Intersect([ServiceRoleArnSchema, t.Unknown()])),
    environmentVariables: t.Intersect([EnvironmentVariablesSchema, t.Unknown()]),
    defaultDomain: t.Intersect([DefaultDomainSchema, t.Unknown()]),
    enableBranchAutoBuild: t.Intersect([EnableBranchAutoBuildSchema, t.Unknown()]),
    enableBranchAutoDeletion: t.Optional(
      t.Intersect([EnableBranchAutoDeletionSchema, t.Unknown()]),
    ),
    enableBasicAuth: t.Intersect([EnableBasicAuthSchema, t.Unknown()]),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    customRules: t.Optional(t.Intersect([CustomRulesSchema, t.Unknown()])),
    productionBranch: t.Optional(t.Intersect([ProductionBranchSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    customHeaders: t.Optional(t.Intersect([CustomHeadersSchema, t.Unknown()])),
    enableAutoBranchCreation: t.Optional(
      t.Intersect([EnableAutoBranchCreationSchema, t.Unknown()]),
    ),
    autoBranchCreationPatterns: t.Optional(
      t.Intersect([AutoBranchCreationPatternsSchema, t.Unknown()]),
    ),
    autoBranchCreationConfig: t.Optional(
      t.Intersect([AutoBranchCreationConfigSchema, t.Unknown()]),
    ),
    repositoryCloneMethod: t.Optional(t.Intersect([RepositoryCloneMethodSchema, t.Unknown()])),
  },
  {
    description:
      ' Represents the different branches of a repository for building, deploying, and hosting an Amplify app. ',
  },
)

export const CreateAppResultSchema = t.Object({ app: AppSchema })

export const BadRequestExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const DependentServiceFailureExceptionSchema = t.Unknown()

export const BackendEnvironmentArnSchema = t.String({
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 1000,
})

export const EnvironmentNameSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export const StackNameSchema = t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 })

export const DeploymentArtifactsSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 1000,
})

export const BackendEnvironmentSchema = t.Object(
  {
    backendEnvironmentArn: t.Intersect([BackendEnvironmentArnSchema, t.Unknown()]),
    environmentName: t.Intersect([EnvironmentNameSchema, t.Unknown()]),
    stackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    deploymentArtifacts: t.Optional(t.Intersect([DeploymentArtifactsSchema, t.Unknown()])),
    createTime: t.Intersect([CreateTimeSchema, t.Unknown()]),
    updateTime: t.Intersect([UpdateTimeSchema, t.Unknown()]),
  },
  { description: ' Describes the backend environment for an Amplify app. ' },
)

export const CreateBackendEnvironmentResultSchema = t.Object(
  { backendEnvironment: t.Intersect([BackendEnvironmentSchema, t.Unknown()]) },
  { description: ' The result structure for the create backend environment request. ' },
)

export const NotFoundExceptionSchema = t.Unknown()

export const BranchArnSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 1000 })

export const DisplayNameSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const EnableNotificationSchema = t.Boolean()

export const CustomDomainSchema = t.String({ maxLength: 255 })

export const CustomDomainsSchema = t.Array(CustomDomainSchema, { maxItems: 255 })

export const ActiveJobIdSchema = t.String({ maxLength: 1000 })

export const TotalNumberOfJobsSchema = t.String({ maxLength: 1000 })

export const TTLSchema = t.String({
  pattern: '\\d*',
  minLength: 0,
  maxLength: 32,
  description: ' The content Time to Live (TTL) for the website in seconds. ',
})

export const AssociatedResourceSchema = t.String({ minLength: 1, maxLength: 2048 })

export const AssociatedResourcesSchema = t.Array(AssociatedResourceSchema)

export const BranchSchema = t.Object(
  {
    branchArn: t.Intersect([BranchArnSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    stage: t.Intersect([StageSchema, t.Unknown()]),
    displayName: t.Intersect([DisplayNameSchema, t.Unknown()]),
    enableNotification: t.Intersect([EnableNotificationSchema, t.Unknown()]),
    createTime: t.Intersect([CreateTimeSchema, t.Unknown()]),
    updateTime: t.Intersect([UpdateTimeSchema, t.Unknown()]),
    environmentVariables: t.Intersect([EnvironmentVariablesSchema, t.Unknown()]),
    enableAutoBuild: t.Intersect([EnableAutoBuildSchema, t.Unknown()]),
    customDomains: t.Intersect([CustomDomainsSchema, t.Unknown()]),
    framework: t.Intersect([FrameworkSchema, t.Unknown()]),
    activeJobId: t.Intersect([ActiveJobIdSchema, t.Unknown()]),
    totalNumberOfJobs: t.Intersect([TotalNumberOfJobsSchema, t.Unknown()]),
    enableBasicAuth: t.Intersect([EnableBasicAuthSchema, t.Unknown()]),
    enablePerformanceMode: t.Optional(t.Intersect([EnablePerformanceModeSchema, t.Unknown()])),
    thumbnailUrl: t.Optional(t.Intersect([ThumbnailUrlSchema, t.Unknown()])),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    ttl: t.Intersect([TTLSchema, t.Unknown()]),
    associatedResources: t.Optional(t.Intersect([AssociatedResourcesSchema, t.Unknown()])),
    enablePullRequestPreview: t.Intersect([EnablePullRequestPreviewSchema, t.Unknown()]),
    pullRequestEnvironmentName: t.Optional(
      t.Intersect([PullRequestEnvironmentNameSchema, t.Unknown()]),
    ),
    destinationBranch: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    sourceBranch: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    backendEnvironmentArn: t.Optional(t.Intersect([BackendEnvironmentArnSchema, t.Unknown()])),
  },
  {
    description: ' The branch for an Amplify app, which maps to a third-party repository branch. ',
  },
)

export const CreateBranchResultSchema = t.Object(
  { branch: t.Intersect([BranchSchema, t.Unknown()]) },
  { description: ' The result structure for create branch request. ' },
)

export const JobIdSchema = t.String({ pattern: '[0-9]+', maxLength: 255 })

export const UploadUrlSchema = t.String({ maxLength: 1000 })

export const FileUploadUrlsSchema = t.Record(t.String(), UploadUrlSchema)

export const CreateDeploymentResultSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    fileUploadUrls: t.Intersect([FileUploadUrlsSchema, t.Unknown()]),
    zipUploadUrl: t.Intersect([UploadUrlSchema, t.Unknown()]),
  },
  { description: ' The result structure for the create a new deployment request. ' },
)

export const MD5HashSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 32 })

export const DomainAssociationArnSchema = t.String({ maxLength: 1000 })

export const DomainNameSchema = t.String({
  pattern: '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
  maxLength: 64,
})

export const EnableAutoSubDomainSchema = t.Boolean()

export const AutoSubDomainCreationPatternSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 2048,
})

export const AutoSubDomainCreationPatternsSchema = t.Array(AutoSubDomainCreationPatternSchema)

export const AutoSubDomainIAMRoleSchema = t.String({
  pattern: '^$|^arn:aws:iam::\\d{12}:role.+',
  maxLength: 1000,
})

export const DomainStatusSchema = t.UnionEnum(
  [
    'PENDING_VERIFICATION',
    'IN_PROGRESS',
    'AVAILABLE',
    'PENDING_DEPLOYMENT',
    'FAILED',
    'CREATING',
    'REQUESTING_CERTIFICATE',
    'UPDATING',
  ],
  { default: undefined },
)

export const StatusReasonSchema = t.String({ maxLength: 1000 })

export const CertificateVerificationDNSRecordSchema = t.String({ maxLength: 1000 })

export const DomainPrefixSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const SubDomainSettingSchema = t.Object(
  {
    prefix: t.Intersect([DomainPrefixSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
  },
  { description: ' Describes the settings for the subdomain. ' },
)

export const VerifiedSchema = t.Boolean()

export const DNSRecordSchema = t.String({ maxLength: 1000 })

export const SubDomainSchema = t.Object(
  {
    subDomainSetting: t.Intersect([SubDomainSettingSchema, t.Unknown()]),
    verified: t.Intersect([VerifiedSchema, t.Unknown()]),
    dnsRecord: t.Intersect([DNSRecordSchema, t.Unknown()]),
  },
  { description: ' The subdomain for the domain association. ' },
)

export const SubDomainsSchema = t.Array(SubDomainSchema, { maxItems: 500 })

export const DomainAssociationSchema = t.Object(
  {
    domainAssociationArn: t.Intersect([DomainAssociationArnSchema, t.Unknown()]),
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    enableAutoSubDomain: t.Intersect([EnableAutoSubDomainSchema, t.Unknown()]),
    autoSubDomainCreationPatterns: t.Optional(
      t.Intersect([AutoSubDomainCreationPatternsSchema, t.Unknown()]),
    ),
    autoSubDomainIAMRole: t.Optional(t.Intersect([AutoSubDomainIAMRoleSchema, t.Unknown()])),
    domainStatus: t.Intersect([DomainStatusSchema, t.Unknown()]),
    statusReason: t.Intersect([StatusReasonSchema, t.Unknown()]),
    certificateVerificationDNSRecord: t.Optional(
      t.Intersect([CertificateVerificationDNSRecordSchema, t.Unknown()]),
    ),
    subDomains: t.Intersect([SubDomainsSchema, t.Unknown()]),
  },
  {
    description:
      ' Describes a domain association that associates a custom domain with an Amplify app. ',
  },
)

export const CreateDomainAssociationResultSchema = t.Object(
  { domainAssociation: t.Intersect([DomainAssociationSchema, t.Unknown()]) },
  { description: ' The result structure for the create domain association request. ' },
)

export const WebhookArnSchema = t.String({ maxLength: 1000 })

export const WebhookIdSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const WebhookUrlSchema = t.String({ maxLength: 1000 })

export const WebhookSchema = t.Object(
  {
    webhookArn: t.Intersect([WebhookArnSchema, t.Unknown()]),
    webhookId: t.Intersect([WebhookIdSchema, t.Unknown()]),
    webhookUrl: t.Intersect([WebhookUrlSchema, t.Unknown()]),
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    description: t.Intersect([DescriptionSchema, t.Unknown()]),
    createTime: t.Intersect([CreateTimeSchema, t.Unknown()]),
    updateTime: t.Intersect([UpdateTimeSchema, t.Unknown()]),
  },
  { description: ' Describes a webhook that connects repository events to an Amplify app. ' },
)

export const CreateWebhookResultSchema = t.Object(
  { webhook: t.Intersect([WebhookSchema, t.Unknown()]) },
  { description: ' The result structure for the create webhook request. ' },
)

export const DeleteAppResultSchema = t.Object(
  { app: AppSchema },
  { description: ' The result structure for the delete app request. ' },
)

export const DeleteBackendEnvironmentResultSchema = t.Object(
  { backendEnvironment: t.Intersect([BackendEnvironmentSchema, t.Unknown()]) },
  { description: ' The result structure of the delete backend environment result. ' },
)

export const DeleteBranchResultSchema = t.Object(
  { branch: t.Intersect([BranchSchema, t.Unknown()]) },
  { description: ' The result structure for the delete branch request. ' },
)

export const DeleteDomainAssociationResultSchema = t.Object({
  domainAssociation: DomainAssociationSchema,
})

export const JobArnSchema = t.String({ maxLength: 1000 })

export const CommitIdSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const CommitMessageSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 10000 })

export const CommitTimeSchema = t.Date()

export const StartTimeSchema = t.Date()

export const JobStatusSchema = t.UnionEnum(
  ['PENDING', 'PROVISIONING', 'RUNNING', 'FAILED', 'SUCCEED', 'CANCELLING', 'CANCELLED'],
  { default: undefined },
)

export const EndTimeSchema = t.Date()

export const JobTypeSchema = t.UnionEnum(['RELEASE', 'RETRY', 'MANUAL', 'WEB_HOOK'], {
  default: undefined,
})

export const JobSummarySchema = t.Object(
  {
    jobArn: t.Intersect([JobArnSchema, t.Unknown()]),
    jobId: t.Intersect([JobIdSchema, t.Unknown()]),
    commitId: t.Intersect([CommitIdSchema, t.Unknown()]),
    commitMessage: t.Intersect([CommitMessageSchema, t.Unknown()]),
    commitTime: t.Intersect([CommitTimeSchema, t.Unknown()]),
    startTime: t.Intersect([StartTimeSchema, t.Unknown()]),
    status: t.Intersect([JobStatusSchema, t.Unknown()]),
    endTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    jobType: t.Intersect([JobTypeSchema, t.Unknown()]),
  },
  { description: ' Describes the summary for an execution job for an Amplify app. ' },
)

export const DeleteJobResultSchema = t.Object(
  { jobSummary: JobSummarySchema },
  { description: ' The result structure for the delete job request. ' },
)

export const DeleteWebhookResultSchema = t.Object(
  { webhook: t.Intersect([WebhookSchema, t.Unknown()]) },
  { description: ' The result structure for the delete webhook request. ' },
)

export const LogUrlSchema = t.String({ maxLength: 1000 })

export const GenerateAccessLogsResultSchema = t.Object(
  { logUrl: t.Optional(t.Intersect([LogUrlSchema, t.Unknown()])) },
  { description: ' The result structure for the generate access logs request. ' },
)

export const GetAppResultSchema = t.Object({ app: AppSchema })

export const ArtifactIdSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const ArtifactUrlSchema = t.String({ maxLength: 1000 })

export const GetArtifactUrlResultSchema = t.Object(
  {
    artifactId: t.Intersect([ArtifactIdSchema, t.Unknown()]),
    artifactUrl: t.Intersect([ArtifactUrlSchema, t.Unknown()]),
  },
  { description: ' Returns the result structure for the get artifact request. ' },
)

export const GetBackendEnvironmentResultSchema = t.Object(
  { backendEnvironment: t.Intersect([BackendEnvironmentSchema, t.Unknown()]) },
  { description: ' The result structure for the get backend environment result. ' },
)

export const GetBranchResultSchema = t.Object({ branch: BranchSchema })

export const GetDomainAssociationResultSchema = t.Object(
  { domainAssociation: t.Intersect([DomainAssociationSchema, t.Unknown()]) },
  { description: ' The result structure for the get domain association request. ' },
)

export const StepNameSchema = t.String({ maxLength: 255 })

export const ArtifactsUrlSchema = t.String({ maxLength: 1000 })

export const TestArtifactsUrlSchema = t.String({ maxLength: 1000 })

export const TestConfigUrlSchema = t.String({ maxLength: 1000 })

export const ScreenshotsSchema = t.Record(t.String(), ThumbnailUrlSchema)

export const ContextSchema = t.String()

export const StepSchema = t.Object(
  {
    stepName: t.Intersect([StepNameSchema, t.Unknown()]),
    startTime: t.Intersect([StartTimeSchema, t.Unknown()]),
    status: t.Intersect([JobStatusSchema, t.Unknown()]),
    endTime: t.Intersect([EndTimeSchema, t.Unknown()]),
    logUrl: t.Optional(t.Intersect([LogUrlSchema, t.Unknown()])),
    artifactsUrl: t.Optional(t.Intersect([ArtifactsUrlSchema, t.Unknown()])),
    testArtifactsUrl: t.Optional(t.Intersect([TestArtifactsUrlSchema, t.Unknown()])),
    testConfigUrl: t.Optional(t.Intersect([TestConfigUrlSchema, t.Unknown()])),
    screenshots: t.Optional(t.Intersect([ScreenshotsSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StatusReasonSchema, t.Unknown()])),
    context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
  },
  { description: ' Describes an execution step, for an execution job, for an Amplify app. ' },
)

export const StepsSchema = t.Array(StepSchema)

export const JobSchema = t.Object(
  {
    summary: t.Intersect([JobSummarySchema, t.Unknown()]),
    steps: t.Intersect([StepsSchema, t.Unknown()]),
  },
  { description: ' Describes an execution job for an Amplify app. ' },
)

export const GetJobResultSchema = t.Object({ job: JobSchema })

export const GetWebhookResultSchema = t.Object(
  { webhook: t.Intersect([WebhookSchema, t.Unknown()]) },
  { description: ' The result structure for the get webhook request. ' },
)

export const AppsSchema = t.Array(AppSchema)

export const NextTokenSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })

export const ListAppsResultSchema = t.Object(
  {
    apps: t.Intersect([AppsSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The result structure for an Amplify app list request. ' },
)

export const ArtifactFileNameSchema = t.String({ maxLength: 1000 })

export const ArtifactSchema = t.Object(
  {
    artifactFileName: t.Intersect([ArtifactFileNameSchema, t.Unknown()]),
    artifactId: t.Intersect([ArtifactIdSchema, t.Unknown()]),
  },
  { description: ' Describes an artifact. ' },
)

export const ArtifactsSchema = t.Array(ArtifactSchema)

export const ListArtifactsResultSchema = t.Object(
  {
    artifacts: t.Intersect([ArtifactsSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The result structure for the list artifacts request. ' },
)

export const BackendEnvironmentsSchema = t.Array(BackendEnvironmentSchema)

export const ListBackendEnvironmentsResultSchema = t.Object(
  {
    backendEnvironments: t.Intersect([BackendEnvironmentsSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The result structure for the list backend environments result. ' },
)

export const BranchesSchema = t.Array(BranchSchema, { maxItems: 255 })

export const ListBranchesResultSchema = t.Object(
  {
    branches: t.Intersect([BranchesSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The result structure for the list branches request. ' },
)

export const DomainAssociationsSchema = t.Array(DomainAssociationSchema, { maxItems: 255 })

export const ListDomainAssociationsResultSchema = t.Object(
  {
    domainAssociations: t.Intersect([DomainAssociationsSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The result structure for the list domain association request. ' },
)

export const JobSummariesSchema = t.Array(JobSummarySchema)

export const ListJobsResultSchema = t.Object(
  {
    jobSummaries: t.Intersect([JobSummariesSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The maximum number of records to list in a single response. ' },
)

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  { description: ' The response for the list tags for resource request. ' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const WebhooksSchema = t.Array(WebhookSchema)

export const ListWebhooksResultSchema = t.Object(
  {
    webhooks: t.Intersect([WebhooksSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: ' The result structure for the list webhooks request. ' },
)

export const StartDeploymentResultSchema = t.Object(
  { jobSummary: t.Intersect([JobSummarySchema, t.Unknown()]) },
  { description: ' The result structure for the start a deployment request. ' },
)

export const StartJobResultSchema = t.Object(
  { jobSummary: t.Intersect([JobSummarySchema, t.Unknown()]) },
  { description: ' The result structure for the run job request. ' },
)

export const StopJobResultSchema = t.Object(
  { jobSummary: t.Intersect([JobSummarySchema, t.Unknown()]) },
  { description: ' The result structure for the stop job request. ' },
)

export const TagResourceResponseSchema = t.Object(
  {},
  { description: ' The response for the tag resource request. ' },
)

export const UntagResourceResponseSchema = t.Object(
  {},
  { description: ' The response for the untag resource request. ' },
)

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateAppResultSchema = t.Object(
  { app: t.Intersect([AppSchema, t.Unknown()]) },
  { description: ' The result structure for an Amplify app update request. ' },
)

export const UpdateBranchResultSchema = t.Object(
  { branch: t.Intersect([BranchSchema, t.Unknown()]) },
  { description: ' The result structure for the update branch request. ' },
)

export const UpdateDomainAssociationResultSchema = t.Object(
  { domainAssociation: t.Intersect([DomainAssociationSchema, t.Unknown()]) },
  { description: ' The result structure for the update domain association request. ' },
)

export const UpdateWebhookResultSchema = t.Object(
  { webhook: t.Intersect([WebhookSchema, t.Unknown()]) },
  { description: ' The result structure for the update webhook request. ' },
)

export const AccessTokenSchema = t.String({
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export const OauthTokenSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 1000 })

export const CreateAppRequestSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    iamServiceRoleArn: t.Optional(t.Intersect([ServiceRoleArnSchema, t.Unknown()])),
    oauthToken: t.Optional(t.Intersect([OauthTokenSchema, t.Unknown()])),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    enableBranchAutoBuild: t.Optional(t.Intersect([EnableBranchAutoBuildSchema, t.Unknown()])),
    enableBranchAutoDeletion: t.Optional(
      t.Intersect([EnableBranchAutoDeletionSchema, t.Unknown()]),
    ),
    enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    customRules: t.Optional(t.Intersect([CustomRulesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    customHeaders: t.Optional(t.Intersect([CustomHeadersSchema, t.Unknown()])),
    enableAutoBranchCreation: t.Optional(
      t.Intersect([EnableAutoBranchCreationSchema, t.Unknown()]),
    ),
    autoBranchCreationPatterns: t.Optional(
      t.Intersect([AutoBranchCreationPatternsSchema, t.Unknown()]),
    ),
    autoBranchCreationConfig: t.Optional(
      t.Intersect([AutoBranchCreationConfigSchema, t.Unknown()]),
    ),
  },
  {
    title: 'CreateAppRequest',
    description: ' The request structure used to create apps in Amplify. ',
  },
)

export const CreateBackendEnvironmentRequestSchema = t.Object(
  {
    environmentName: t.Intersect([EnvironmentNameSchema, t.Unknown()]),
    stackName: t.Optional(t.Intersect([StackNameSchema, t.Unknown()])),
    deploymentArtifacts: t.Optional(t.Intersect([DeploymentArtifactsSchema, t.Unknown()])),
  },
  {
    title: 'CreateBackendEnvironmentRequest',
    description: ' The request structure for the backend environment create request. ',
  },
)

export const CreateBranchRequestSchema = t.Object(
  {
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    stage: t.Optional(t.Intersect([StageSchema, t.Unknown()])),
    framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
    enableNotification: t.Optional(t.Intersect([EnableNotificationSchema, t.Unknown()])),
    enableAutoBuild: t.Optional(t.Intersect([EnableAutoBuildSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
    enablePerformanceMode: t.Optional(t.Intersect([EnablePerformanceModeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    ttl: t.Optional(t.Intersect([TTLSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    enablePullRequestPreview: t.Optional(
      t.Intersect([EnablePullRequestPreviewSchema, t.Unknown()]),
    ),
    pullRequestEnvironmentName: t.Optional(
      t.Intersect([PullRequestEnvironmentNameSchema, t.Unknown()]),
    ),
    backendEnvironmentArn: t.Optional(t.Intersect([BackendEnvironmentArnSchema, t.Unknown()])),
  },
  {
    title: 'CreateBranchRequest',
    description: ' The request structure for the create branch request. ',
  },
)

export const FileMapSchema = t.Record(t.String(), MD5HashSchema)

export const CreateDeploymentRequestSchema = t.Object(
  { fileMap: t.Optional(t.Intersect([FileMapSchema, t.Unknown()])) },
  {
    title: 'CreateDeploymentRequest',
    description: ' The request structure for the create a new deployment request. ',
  },
)

export const SubDomainSettingsSchema = t.Array(SubDomainSettingSchema, { maxItems: 500 })

export const CreateDomainAssociationRequestSchema = t.Object(
  {
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    enableAutoSubDomain: t.Optional(t.Intersect([EnableAutoSubDomainSchema, t.Unknown()])),
    subDomainSettings: t.Intersect([SubDomainSettingsSchema, t.Unknown()]),
    autoSubDomainCreationPatterns: t.Optional(
      t.Intersect([AutoSubDomainCreationPatternsSchema, t.Unknown()]),
    ),
    autoSubDomainIAMRole: t.Optional(t.Intersect([AutoSubDomainIAMRoleSchema, t.Unknown()])),
  },
  {
    title: 'CreateDomainAssociationRequest',
    description: ' The request structure for the create domain association request. ',
  },
)

export const CreateWebhookRequestSchema = t.Object(
  {
    branchName: t.Intersect([BranchNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    title: 'CreateWebhookRequest',
    description: ' The request structure for the create webhook request. ',
  },
)

export const DeleteAppRequestSchema = t.Object(
  {},
  {
    title: 'DeleteAppRequest',
    description: ' Describes the request structure for the delete app request. ',
  },
)

export const DeleteBackendEnvironmentRequestSchema = t.Object(
  {},
  {
    title: 'DeleteBackendEnvironmentRequest',
    description: ' The request structure for the delete backend environment request. ',
  },
)

export const DeleteBranchRequestSchema = t.Object(
  {},
  {
    title: 'DeleteBranchRequest',
    description: ' The request structure for the delete branch request. ',
  },
)

export const DeleteDomainAssociationRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDomainAssociationRequest',
    description: ' The request structure for the delete domain association request. ',
  },
)

export const DeleteJobRequestSchema = t.Object(
  {},
  { title: 'DeleteJobRequest', description: ' The request structure for the delete job request. ' },
)

export const DeleteWebhookRequestSchema = t.Object(
  {},
  {
    title: 'DeleteWebhookRequest',
    description: ' The request structure for the delete webhook request. ',
  },
)

export const EnvKeySchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const FileNameSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const GenerateAccessLogsRequestSchema = t.Object(
  {
    startTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    domainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  {
    title: 'GenerateAccessLogsRequest',
    description: ' The request structure for the generate access logs request. ',
  },
)

export const GetAppRequestSchema = t.Object(
  {},
  { title: 'GetAppRequest', description: ' The request structure for the get app request. ' },
)

export const GetArtifactUrlRequestSchema = t.Object(
  {},
  {
    title: 'GetArtifactUrlRequest',
    description: ' Returns the request structure for the get artifact request. ',
  },
)

export const GetBackendEnvironmentRequestSchema = t.Object(
  {},
  {
    title: 'GetBackendEnvironmentRequest',
    description: ' The request structure for the get backend environment request. ',
  },
)

export const GetBranchRequestSchema = t.Object(
  {},
  { title: 'GetBranchRequest', description: ' The request structure for the get branch request. ' },
)

export const GetDomainAssociationRequestSchema = t.Object(
  {},
  {
    title: 'GetDomainAssociationRequest',
    description: ' The request structure for the get domain association request. ',
  },
)

export const GetJobRequestSchema = t.Object(
  {},
  { title: 'GetJobRequest', description: ' The request structure for the get job request. ' },
)

export const GetWebhookRequestSchema = t.Object(
  {},
  {
    title: 'GetWebhookRequest',
    description: ' The request structure for the get webhook request. ',
  },
)

export const JobReasonSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 255 })

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListAppsRequestSchema = t.Object(
  {},
  { title: 'ListAppsRequest', description: ' The request structure for the list apps request. ' },
)

export const ListArtifactsRequestSchema = t.Object(
  {},
  {
    title: 'ListArtifactsRequest',
    description: ' Describes the request structure for the list artifacts request. ',
  },
)

export const ListBackendEnvironmentsRequestSchema = t.Object(
  {},
  {
    title: 'ListBackendEnvironmentsRequest',
    description: ' The request structure for the list backend environments request. ',
  },
)

export const ListBranchesRequestSchema = t.Object(
  {},
  {
    title: 'ListBranchesRequest',
    description: ' The request structure for the list branches request. ',
  },
)

export const ListDomainAssociationsRequestSchema = t.Object(
  {},
  {
    title: 'ListDomainAssociationsRequest',
    description: ' The request structure for the list domain associations request. ',
  },
)

export const ListJobsRequestSchema = t.Object(
  {},
  { title: 'ListJobsRequest', description: ' The request structure for the list jobs request. ' },
)

export const ResourceArnSchema = t.String({
  pattern: '^arn:aws:amplify:.*',
  minLength: 0,
  maxLength: 2048,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsForResourceRequest',
    description: ' The request structure to use to list tags for a resource. ',
  },
)

export const ListWebhooksRequestSchema = t.Object(
  {},
  {
    title: 'ListWebhooksRequest',
    description: ' The request structure for the list webhooks request. ',
  },
)

export const SourceUrlSchema = t.String({ pattern: '\\(\\?s\\).*', maxLength: 3000 })

export const StartDeploymentRequestSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    sourceUrl: t.Optional(t.Intersect([SourceUrlSchema, t.Unknown()])),
  },
  {
    title: 'StartDeploymentRequest',
    description: ' The request structure for the start a deployment request. ',
  },
)

export const StartJobRequestSchema = t.Object(
  {
    jobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    jobType: t.Intersect([JobTypeSchema, t.Unknown()]),
    jobReason: t.Optional(t.Intersect([JobReasonSchema, t.Unknown()])),
    commitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
    commitMessage: t.Optional(t.Intersect([CommitMessageSchema, t.Unknown()])),
    commitTime: t.Optional(t.Intersect([CommitTimeSchema, t.Unknown()])),
  },
  { title: 'StartJobRequest', description: ' The request structure for the start job request. ' },
)

export const StopJobRequestSchema = t.Object(
  {},
  { title: 'StopJobRequest', description: ' The request structure for the stop job request. ' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  {
    title: 'TagResourceRequest',
    description: ' The request structure to tag a resource with a tag key and value. ',
  },
)

export const ThumbnailNameSchema = t.String({ maxLength: 256 })

export const UntagResourceRequestSchema = t.Object(
  {},
  {
    title: 'UntagResourceRequest',
    description: ' The request structure for the untag resource request. ',
  },
)

export const UpdateAppRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([PlatformSchema, t.Unknown()])),
    iamServiceRoleArn: t.Optional(t.Intersect([ServiceRoleArnSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    enableBranchAutoBuild: t.Optional(t.Intersect([EnableAutoBuildSchema, t.Unknown()])),
    enableBranchAutoDeletion: t.Optional(
      t.Intersect([EnableBranchAutoDeletionSchema, t.Unknown()]),
    ),
    enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    customRules: t.Optional(t.Intersect([CustomRulesSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    customHeaders: t.Optional(t.Intersect([CustomHeadersSchema, t.Unknown()])),
    enableAutoBranchCreation: t.Optional(
      t.Intersect([EnableAutoBranchCreationSchema, t.Unknown()]),
    ),
    autoBranchCreationPatterns: t.Optional(
      t.Intersect([AutoBranchCreationPatternsSchema, t.Unknown()]),
    ),
    autoBranchCreationConfig: t.Optional(
      t.Intersect([AutoBranchCreationConfigSchema, t.Unknown()]),
    ),
    repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])),
    oauthToken: t.Optional(t.Intersect([OauthTokenSchema, t.Unknown()])),
    accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateAppRequest', description: ' The request structure for the update app request. ' },
)

export const UpdateBranchRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
    stage: t.Optional(t.Intersect([StageSchema, t.Unknown()])),
    enableNotification: t.Optional(t.Intersect([EnableNotificationSchema, t.Unknown()])),
    enableAutoBuild: t.Optional(t.Intersect([EnableAutoBuildSchema, t.Unknown()])),
    environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
    enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
    enablePerformanceMode: t.Optional(t.Intersect([EnablePerformanceModeSchema, t.Unknown()])),
    buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
    ttl: t.Optional(t.Intersect([TTLSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    enablePullRequestPreview: t.Optional(
      t.Intersect([EnablePullRequestPreviewSchema, t.Unknown()]),
    ),
    pullRequestEnvironmentName: t.Optional(
      t.Intersect([PullRequestEnvironmentNameSchema, t.Unknown()]),
    ),
    backendEnvironmentArn: t.Optional(t.Intersect([BackendEnvironmentArnSchema, t.Unknown()])),
  },
  {
    title: 'UpdateBranchRequest',
    description: ' The request structure for the update branch request. ',
  },
)

export const UpdateDomainAssociationRequestSchema = t.Object(
  {
    enableAutoSubDomain: t.Optional(t.Intersect([EnableAutoSubDomainSchema, t.Unknown()])),
    subDomainSettings: t.Optional(t.Intersect([SubDomainSettingsSchema, t.Unknown()])),
    autoSubDomainCreationPatterns: t.Optional(
      t.Intersect([AutoSubDomainCreationPatternsSchema, t.Unknown()]),
    ),
    autoSubDomainIAMRole: t.Optional(t.Intersect([AutoSubDomainIAMRoleSchema, t.Unknown()])),
  },
  {
    title: 'UpdateDomainAssociationRequest',
    description: ' The request structure for the update domain association request. ',
  },
)

export const UpdateWebhookRequestSchema = t.Object(
  {
    branchName: t.Optional(t.Intersect([BranchNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    title: 'UpdateWebhookRequest',
    description: ' The request structure for the update webhook request. ',
  },
)
