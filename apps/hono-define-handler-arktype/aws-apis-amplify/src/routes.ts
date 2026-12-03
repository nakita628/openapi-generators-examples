import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AppIdSchema = type('string')
  .and(/d[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type AppId = typeof AppIdSchema.infer

export const AppArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type AppArn = typeof AppArnSchema.infer

export const NameSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Name = typeof NameSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const DescriptionSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Description = typeof DescriptionSchema.infer

export const RepositorySchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type Repository = typeof RepositorySchema.infer

export const PlatformSchema = type("'WEB' | 'WEB_DYNAMIC' | 'WEB_COMPUTE'")

export type Platform = typeof PlatformSchema.infer

export const CreateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreateTime = typeof CreateTimeSchema.infer

export const UpdateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdateTime = typeof UpdateTimeSchema.infer

export const ServiceRoleArnSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type ServiceRoleArn = typeof ServiceRoleArnSchema.infer

export const EnvValueSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 5500 || ctx.mustBe('at most 5500 characters'))

export type EnvValue = typeof EnvValueSchema.infer

export const EnvironmentVariablesSchema = type({ '[string]': EnvValueSchema })

export type EnvironmentVariables = typeof EnvironmentVariablesSchema.infer

export const DefaultDomainSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DefaultDomain = typeof DefaultDomainSchema.infer

export const EnableBranchAutoBuildSchema = type('boolean')

export type EnableBranchAutoBuild = typeof EnableBranchAutoBuildSchema.infer

export const EnableBranchAutoDeletionSchema = type('boolean')

export type EnableBranchAutoDeletion = typeof EnableBranchAutoDeletionSchema.infer

export const EnableBasicAuthSchema = type('boolean')

export type EnableBasicAuth = typeof EnableBasicAuthSchema.infer

export const BasicAuthCredentialsSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type BasicAuthCredentials = typeof BasicAuthCredentialsSchema.infer

export const SourceSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Source = typeof SourceSchema.infer

export const TargetSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Target = typeof TargetSchema.infer

export const StatusSchema = type('string')
  .and(/.{3,7}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))

export type Status = typeof StatusSchema.infer

export const ConditionSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Condition = typeof ConditionSchema.infer

export const CustomRuleSchema = type({
  source: type(SourceSchema).and(
    type('unknown').describe(' The source pattern for a URL rewrite or redirect rule. '),
  ),
  target: type(TargetSchema).and(
    type('unknown').describe(' The target pattern for a URL rewrite or redirect rule. '),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(
      '<p> The status code for a URL rewrite or redirect rule. </p> <dl> <dt>200</dt> <dd> <p>Represents a 200 rewrite rule.</p> </dd> <dt>301</dt> <dd> <p>Represents a 301 (moved pemanently) redirect rule. This and all future requests should be directed to the target URL. </p> </dd> <dt>302</dt> <dd> <p>Represents a 302 temporary redirect rule.</p> </dd> <dt>404</dt> <dd> <p>Represents a 404 redirect rule.</p> </dd> <dt>404-200</dt> <dd> <p>Represents a 404 rewrite rule.</p> </dd> </dl>',
    ),
  ),
  'condition?': type(ConditionSchema).and(
    type('unknown').describe(
      ' The condition for a URL rewrite or redirect rule, such as a country code. ',
    ),
  ),
}).describe(' Describes a custom rewrite or redirect rule. ')

export type CustomRule = typeof CustomRuleSchema.infer

export const CustomRulesSchema = type(CustomRuleSchema).array()

export type CustomRules = typeof CustomRulesSchema.infer

export const LastDeployTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastDeployTime = typeof LastDeployTimeSchema.infer

export const ThumbnailUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type ThumbnailUrl = typeof ThumbnailUrlSchema.infer

export const BranchNameSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type BranchName = typeof BranchNameSchema.infer

export const ProductionBranchSchema = type({
  'lastDeployTime?': type(LastDeployTimeSchema).and(
    type('unknown').describe(' The last deploy time of the production branch. '),
  ),
  'status?': type(StatusSchema).and(
    type('unknown').describe(' The status of the production branch. '),
  ),
  'thumbnailUrl?': type(ThumbnailUrlSchema).and(
    type('unknown').describe(' The thumbnail URL for the production branch. '),
  ),
  'branchName?': type(BranchNameSchema).and(
    type('unknown').describe(' The branch name for the production branch. '),
  ),
}).describe(' Describes the information about a production branch for an Amplify app. ')

export type ProductionBranch = typeof ProductionBranchSchema.infer

export const BuildSpecSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
  .describe(' The build specification (build spec) file for an Amplify app build. ')

export type BuildSpec = typeof BuildSpecSchema.infer

export const CustomHeadersSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))

export type CustomHeaders = typeof CustomHeadersSchema.infer

export const EnableAutoBranchCreationSchema = type('boolean')

export type EnableAutoBranchCreation = typeof EnableAutoBranchCreationSchema.infer

export const AutoBranchCreationPatternSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AutoBranchCreationPattern = typeof AutoBranchCreationPatternSchema.infer

export const AutoBranchCreationPatternsSchema = type(AutoBranchCreationPatternSchema).array()

export type AutoBranchCreationPatterns = typeof AutoBranchCreationPatternsSchema.infer

export const StageSchema = type(
  "'PRODUCTION' | 'BETA' | 'DEVELOPMENT' | 'EXPERIMENTAL' | 'PULL_REQUEST'",
)

export type Stage = typeof StageSchema.infer

export const FrameworkSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Framework = typeof FrameworkSchema.infer

export const EnableAutoBuildSchema = type('boolean')

export type EnableAutoBuild = typeof EnableAutoBuildSchema.infer

export const EnablePerformanceModeSchema = type('boolean')

export type EnablePerformanceMode = typeof EnablePerformanceModeSchema.infer

export const EnablePullRequestPreviewSchema = type('boolean')

export type EnablePullRequestPreview = typeof EnablePullRequestPreviewSchema.infer

export const PullRequestEnvironmentNameSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type PullRequestEnvironmentName = typeof PullRequestEnvironmentNameSchema.infer

export const AutoBranchCreationConfigSchema = type({
  'stage?': type(StageSchema).and(
    type('unknown').describe(' Describes the current stage for the autocreated branch. '),
  ),
  'framework?': type(FrameworkSchema).and(
    type('unknown').describe(' The framework for the autocreated branch. '),
  ),
  'enableAutoBuild?': type(EnableAutoBuildSchema).and(
    type('unknown').describe(' Enables auto building for the autocreated branch. '),
  ),
  'environmentVariables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables for the autocreated branch. '),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The basic authorization credentials for the autocreated branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'enableBasicAuth?': type(EnableBasicAuthSchema).and(
    type('unknown').describe(' Enables basic authorization for the autocreated branch. '),
  ),
  'enablePerformanceMode?': type(EnablePerformanceModeSchema).and(
    type('unknown').describe(
      '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
    ),
  ),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(' The build specification (build spec) for the autocreated branch. '),
  ),
  'enablePullRequestPreview?': type(EnablePullRequestPreviewSchema).and(
    type('unknown').describe(' Enables pull request previews for the autocreated branch. '),
  ),
  'pullRequestEnvironmentName?': type(PullRequestEnvironmentNameSchema).and(
    type('unknown').describe(' The Amplify environment name for the pull request. '),
  ),
}).describe(' Describes the automated branch creation configuration. ')

export type AutoBranchCreationConfig = typeof AutoBranchCreationConfigSchema.infer

export const RepositoryCloneMethodSchema = type("'SSH' | 'TOKEN' | 'SIGV4'")

export type RepositoryCloneMethod = typeof RepositoryCloneMethodSchema.infer

export const AppSchema = type({
  appId: type(AppIdSchema).and(type('unknown').describe(' The unique ID of the Amplify app. ')),
  appArn: type(AppArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the Amplify app. '),
  ),
  name: type(NameSchema).and(type('unknown').describe(' The name for the Amplify app. ')),
  'tags?': type(TagMapSchema).and(type('unknown').describe(' The tag for the Amplify app. ')),
  description: type(DescriptionSchema).and(
    type('unknown').describe(' The description for the Amplify app. '),
  ),
  repository: type(RepositorySchema).and(
    type('unknown').describe(' The Git repository for the Amplify app. '),
  ),
  platform: type(PlatformSchema).and(
    type('unknown').describe(
      " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
    ),
  ),
  createTime: type(CreateTimeSchema).and(
    type('unknown').describe(' Creates a date and time for the Amplify app. '),
  ),
  updateTime: type(UpdateTimeSchema).and(
    type('unknown').describe(' Updates the date and time for the Amplify app. '),
  ),
  'iamServiceRoleArn?': type(ServiceRoleArnSchema).and(
    type('unknown').describe(
      ' The AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) of the Amplify app. ',
    ),
  ),
  environmentVariables: type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables for the Amplify app. '),
  ),
  defaultDomain: type(DefaultDomainSchema).and(
    type('unknown').describe(' The default domain for the Amplify app. '),
  ),
  enableBranchAutoBuild: type(EnableBranchAutoBuildSchema).and(
    type('unknown').describe(' Enables the auto-building of branches for the Amplify app. '),
  ),
  'enableBranchAutoDeletion?': type(EnableBranchAutoDeletionSchema).and(
    type('unknown').describe(
      ' Automatically disconnect a branch in the Amplify Console when you delete a branch from your Git repository. ',
    ),
  ),
  enableBasicAuth: type(EnableBasicAuthSchema).and(
    type('unknown').describe(" Enables basic authorization for the Amplify app's branches. "),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The basic authorization credentials for branches for the Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'customRules?': type(CustomRulesSchema).and(
    type('unknown').describe(
      ' Describes the custom redirect and rewrite rules for the Amplify app. ',
    ),
  ),
  'productionBranch?': type(ProductionBranchSchema).and(
    type('unknown').describe(
      ' Describes the information about a production branch of the Amplify app. ',
    ),
  ),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(
      ' Describes the content of the build specification (build spec) for the Amplify app. ',
    ),
  ),
  'customHeaders?': type(CustomHeadersSchema).and(
    type('unknown').describe('Describes the custom HTTP headers for the Amplify app.'),
  ),
  'enableAutoBranchCreation?': type(EnableAutoBranchCreationSchema).and(
    type('unknown').describe(' Enables automated branch creation for the Amplify app. '),
  ),
  'autoBranchCreationPatterns?': type(AutoBranchCreationPatternsSchema).and(
    type('unknown').describe(
      ' Describes the automated branch creation glob patterns for the Amplify app. ',
    ),
  ),
  'autoBranchCreationConfig?': type(AutoBranchCreationConfigSchema).and(
    type('unknown').describe(
      ' Describes the automated branch creation configuration for the Amplify app. ',
    ),
  ),
  'repositoryCloneMethod?': type(RepositoryCloneMethodSchema).and(
    type('unknown').describe(
      '<note> <p>This is for internal use.</p> </note> <p>The Amplify service uses this parameter to specify the authentication protocol to use to access the Git repository for an Amplify app. Amplify specifies <code>TOKEN</code> for a GitHub repository, <code>SIGV4</code> for an Amazon Web Services CodeCommit repository, and <code>SSH</code> for GitLab and Bitbucket repositories.</p>',
    ),
  ),
}).describe(
  ' Represents the different branches of a repository for building, deploying, and hosting an Amplify app. ',
)

export type App = typeof AppSchema.infer

export const CreateAppResultSchema = type({ app: AppSchema })

export type CreateAppResult = typeof CreateAppResultSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DependentServiceFailureExceptionSchema = type('unknown')

export type DependentServiceFailureException = typeof DependentServiceFailureExceptionSchema.infer

export const BackendEnvironmentArnSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type BackendEnvironmentArn = typeof BackendEnvironmentArnSchema.infer

export const EnvironmentNameSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EnvironmentName = typeof EnvironmentNameSchema.infer

export const StackNameSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type StackName = typeof StackNameSchema.infer

export const DeploymentArtifactsSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type DeploymentArtifacts = typeof DeploymentArtifactsSchema.infer

export const BackendEnvironmentSchema = type({
  backendEnvironmentArn: type(BackendEnvironmentArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
    ),
  ),
  environmentName: type(EnvironmentNameSchema).and(
    type('unknown').describe(
      ' The name for a backend environment that is part of an Amplify app. ',
    ),
  ),
  'stackName?': type(StackNameSchema).and(
    type('unknown').describe(' The AWS CloudFormation stack name of a backend environment. '),
  ),
  'deploymentArtifacts?': type(DeploymentArtifactsSchema).and(
    type('unknown').describe(' The name of deployment artifacts. '),
  ),
  createTime: type(CreateTimeSchema).and(
    type('unknown').describe(
      ' The creation date and time for a backend environment that is part of an Amplify app. ',
    ),
  ),
  updateTime: type(UpdateTimeSchema).and(
    type('unknown').describe(
      ' The last updated date and time for a backend environment that is part of an Amplify app. ',
    ),
  ),
}).describe(' Describes the backend environment for an Amplify app. ')

export type BackendEnvironment = typeof BackendEnvironmentSchema.infer

export const CreateBackendEnvironmentResultSchema = type({
  backendEnvironment: type(BackendEnvironmentSchema).and(
    type('unknown').describe(' Describes the backend environment for an Amplify app. '),
  ),
}).describe(' The result structure for the create backend environment request. ')

export type CreateBackendEnvironmentResult = typeof CreateBackendEnvironmentResultSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const BranchArnSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type BranchArn = typeof BranchArnSchema.infer

export const DisplayNameSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DisplayName = typeof DisplayNameSchema.infer

export const EnableNotificationSchema = type('boolean')

export type EnableNotification = typeof EnableNotificationSchema.infer

export const CustomDomainSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type CustomDomain = typeof CustomDomainSchema.infer

export const CustomDomainsSchema = type(type(CustomDomainSchema).array()).and(
  type('unknown[] <= 255'),
)

export type CustomDomains = typeof CustomDomainsSchema.infer

export const ActiveJobIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type ActiveJobId = typeof ActiveJobIdSchema.infer

export const TotalNumberOfJobsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type TotalNumberOfJobs = typeof TotalNumberOfJobsSchema.infer

export const TTLSchema = type('string')
  .and(/\d*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
  .describe(' The content Time to Live (TTL) for the website in seconds. ')

export type TTL = typeof TTLSchema.infer

export const AssociatedResourceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AssociatedResource = typeof AssociatedResourceSchema.infer

export const AssociatedResourcesSchema = type(AssociatedResourceSchema).array()

export type AssociatedResources = typeof AssociatedResourcesSchema.infer

export const BranchSchema = type({
  branchArn: type(BranchArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for a branch that is part of an Amplify app. ',
    ),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe(' The name for the branch that is part of an Amplify app. '),
  ),
  description: type(DescriptionSchema).and(
    type('unknown').describe(' The description for the branch that is part of an Amplify app. '),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tag for the branch of an Amplify app. '),
  ),
  stage: type(StageSchema).and(
    type('unknown').describe(' The current stage for the branch that is part of an Amplify app. '),
  ),
  displayName: type(DisplayNameSchema).and(
    type('unknown').describe(
      ' The display name for the branch. This is used as the default domain prefix. ',
    ),
  ),
  enableNotification: type(EnableNotificationSchema).and(
    type('unknown').describe(
      ' Enables notifications for a branch that is part of an Amplify app. ',
    ),
  ),
  createTime: type(CreateTimeSchema).and(
    type('unknown').describe(
      ' The creation date and time for a branch that is part of an Amplify app. ',
    ),
  ),
  updateTime: type(UpdateTimeSchema).and(
    type('unknown').describe(
      ' The last updated date and time for a branch that is part of an Amplify app. ',
    ),
  ),
  environmentVariables: type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables specific to a branch of an Amplify app. '),
  ),
  enableAutoBuild: type(EnableAutoBuildSchema).and(
    type('unknown').describe(' Enables auto-building on push for a branch of an Amplify app. '),
  ),
  customDomains: type(CustomDomainsSchema).and(
    type('unknown').describe(' The custom domains for a branch of an Amplify app. '),
  ),
  framework: type(FrameworkSchema).and(
    type('unknown').describe(' The framework for a branch of an Amplify app. '),
  ),
  activeJobId: type(ActiveJobIdSchema).and(
    type('unknown').describe(' The ID of the active job for a branch of an Amplify app. '),
  ),
  totalNumberOfJobs: type(TotalNumberOfJobsSchema).and(
    type('unknown').describe(' The total number of jobs that are part of an Amplify app. '),
  ),
  enableBasicAuth: type(EnableBasicAuthSchema).and(
    type('unknown').describe(' Enables basic authorization for a branch of an Amplify app. '),
  ),
  'enablePerformanceMode?': type(EnablePerformanceModeSchema).and(
    type('unknown').describe(
      '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
    ),
  ),
  'thumbnailUrl?': type(ThumbnailUrlSchema).and(
    type('unknown').describe(' The thumbnail URL for the branch of an Amplify app. '),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The basic authorization credentials for a branch of an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(
      ' The build specification (build spec) content for the branch of an Amplify app. ',
    ),
  ),
  ttl: type(TTLSchema).and(
    type('unknown').describe(' The content Time to Live (TTL) for the website in seconds. '),
  ),
  'associatedResources?': type(AssociatedResourcesSchema).and(
    type('unknown').describe(' A list of custom resources that are linked to this branch. '),
  ),
  enablePullRequestPreview: type(EnablePullRequestPreviewSchema).and(
    type('unknown').describe(' Enables pull request previews for the branch. '),
  ),
  'pullRequestEnvironmentName?': type(PullRequestEnvironmentNameSchema).and(
    type('unknown').describe(' The Amplify environment name for the pull request. '),
  ),
  'destinationBranch?': type(BranchNameSchema).and(
    type('unknown').describe(' The destination branch if the branch is a pull request branch. '),
  ),
  'sourceBranch?': type(BranchNameSchema).and(
    type('unknown').describe(' The source branch if the branch is a pull request branch. '),
  ),
  'backendEnvironmentArn?': type(BackendEnvironmentArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
    ),
  ),
}).describe(' The branch for an Amplify app, which maps to a third-party repository branch. ')

export type Branch = typeof BranchSchema.infer

export const CreateBranchResultSchema = type({
  branch: type(BranchSchema).and(
    type('unknown').describe(
      ' Describes the branch for an Amplify app, which maps to a third-party repository branch. ',
    ),
  ),
}).describe(' The result structure for create branch request. ')

export type CreateBranchResult = typeof CreateBranchResultSchema.infer

export const JobIdSchema = type('string')
  .and(/[0-9]+/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type JobId = typeof JobIdSchema.infer

export const UploadUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type UploadUrl = typeof UploadUrlSchema.infer

export const FileUploadUrlsSchema = type({ '[string]': UploadUrlSchema })

export type FileUploadUrls = typeof FileUploadUrlsSchema.infer

export const CreateDeploymentResultSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      ' The job ID for this deployment. will supply to start deployment api. ',
    ),
  ),
  fileUploadUrls: type(FileUploadUrlsSchema).and(
    type('unknown').describe(
      ' When the <code>fileMap</code> argument is provided in the request, <code>fileUploadUrls</code> will contain a map of file names to upload URLs. ',
    ),
  ),
  zipUploadUrl: type(UploadUrlSchema).and(
    type('unknown').describe(
      ' When the <code>fileMap</code> argument is not provided in the request, this <code>zipUploadUrl</code> is returned. ',
    ),
  ),
}).describe(' The result structure for the create a new deployment request. ')

export type CreateDeploymentResult = typeof CreateDeploymentResultSchema.infer

export const MD5HashSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type MD5Hash = typeof MD5HashSchema.infer

export const DomainAssociationArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type DomainAssociationArn = typeof DomainAssociationArnSchema.infer

export const DomainNameSchema = type('string')
  .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const EnableAutoSubDomainSchema = type('boolean')

export type EnableAutoSubDomain = typeof EnableAutoSubDomainSchema.infer

export const AutoSubDomainCreationPatternSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AutoSubDomainCreationPattern = typeof AutoSubDomainCreationPatternSchema.infer

export const AutoSubDomainCreationPatternsSchema = type(AutoSubDomainCreationPatternSchema).array()

export type AutoSubDomainCreationPatterns = typeof AutoSubDomainCreationPatternsSchema.infer

export const AutoSubDomainIAMRoleSchema = type('string')
  .and(/^$|^arn:aws:iam::\d{12}:role.+/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type AutoSubDomainIAMRole = typeof AutoSubDomainIAMRoleSchema.infer

export const DomainStatusSchema = type(
  "'PENDING_VERIFICATION' | 'IN_PROGRESS' | 'AVAILABLE' | 'PENDING_DEPLOYMENT' | 'FAILED' | 'CREATING' | 'REQUESTING_CERTIFICATE' | 'UPDATING'",
)

export type DomainStatus = typeof DomainStatusSchema.infer

export const StatusReasonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type StatusReason = typeof StatusReasonSchema.infer

export const CertificateVerificationDNSRecordSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type CertificateVerificationDNSRecord = typeof CertificateVerificationDNSRecordSchema.infer

export const DomainPrefixSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DomainPrefix = typeof DomainPrefixSchema.infer

export const SubDomainSettingSchema = type({
  prefix: type(DomainPrefixSchema).and(
    type('unknown').describe(' The prefix setting for the subdomain. '),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe(' The branch name setting for the subdomain. '),
  ),
}).describe(' Describes the settings for the subdomain. ')

export type SubDomainSetting = typeof SubDomainSettingSchema.infer

export const VerifiedSchema = type('boolean')

export type Verified = typeof VerifiedSchema.infer

export const DNSRecordSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type DNSRecord = typeof DNSRecordSchema.infer

export const SubDomainSchema = type({
  subDomainSetting: type(SubDomainSettingSchema).and(
    type('unknown').describe(' Describes the settings for the subdomain. '),
  ),
  verified: type(VerifiedSchema).and(
    type('unknown').describe(' The verified status of the subdomain '),
  ),
  dnsRecord: type(DNSRecordSchema).and(
    type('unknown').describe(' The DNS record for the subdomain. '),
  ),
}).describe(' The subdomain for the domain association. ')

export type SubDomain = typeof SubDomainSchema.infer

export const SubDomainsSchema = type(type(SubDomainSchema).array()).and(type('unknown[] <= 500'))

export type SubDomains = typeof SubDomainsSchema.infer

export const DomainAssociationSchema = type({
  domainAssociationArn: type(DomainAssociationArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) for the domain association. '),
  ),
  domainName: type(DomainNameSchema).and(type('unknown').describe(' The name of the domain. ')),
  enableAutoSubDomain: type(EnableAutoSubDomainSchema).and(
    type('unknown').describe(' Enables the automated creation of subdomains for branches. '),
  ),
  'autoSubDomainCreationPatterns?': type(AutoSubDomainCreationPatternsSchema).and(
    type('unknown').describe(' Sets branch patterns for automatic subdomain creation. '),
  ),
  'autoSubDomainIAMRole?': type(AutoSubDomainIAMRoleSchema).and(
    type('unknown').describe(
      ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
    ),
  ),
  domainStatus: type(DomainStatusSchema).and(
    type('unknown').describe(' The current status of the domain association. '),
  ),
  statusReason: type(StatusReasonSchema).and(
    type('unknown').describe(' The reason for the current status of the domain association. '),
  ),
  'certificateVerificationDNSRecord?': type(CertificateVerificationDNSRecordSchema).and(
    type('unknown').describe(' The DNS record for certificate verification. '),
  ),
  subDomains: type(SubDomainsSchema).and(
    type('unknown').describe(' The subdomains for the domain association. '),
  ),
}).describe(' Describes a domain association that associates a custom domain with an Amplify app. ')

export type DomainAssociation = typeof DomainAssociationSchema.infer

export const CreateDomainAssociationResultSchema = type({
  domainAssociation: type(DomainAssociationSchema).and(
    type('unknown').describe(
      ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
    ),
  ),
}).describe(' The result structure for the create domain association request. ')

export type CreateDomainAssociationResult = typeof CreateDomainAssociationResultSchema.infer

export const WebhookArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type WebhookArn = typeof WebhookArnSchema.infer

export const WebhookIdSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type WebhookId = typeof WebhookIdSchema.infer

export const WebhookUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type WebhookUrl = typeof WebhookUrlSchema.infer

export const WebhookSchema = type({
  webhookArn: type(WebhookArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) for the webhook. '),
  ),
  webhookId: type(WebhookIdSchema).and(type('unknown').describe(' The ID of the webhook. ')),
  webhookUrl: type(WebhookUrlSchema).and(type('unknown').describe(' The URL of the webhook. ')),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe(' The name for a branch that is part of an Amplify app. '),
  ),
  description: type(DescriptionSchema).and(
    type('unknown').describe(' The description for a webhook. '),
  ),
  createTime: type(CreateTimeSchema).and(
    type('unknown').describe(' The create date and time for a webhook. '),
  ),
  updateTime: type(UpdateTimeSchema).and(
    type('unknown').describe(' Updates the date and time for a webhook. '),
  ),
}).describe(' Describes a webhook that connects repository events to an Amplify app. ')

export type Webhook = typeof WebhookSchema.infer

export const CreateWebhookResultSchema = type({
  webhook: type(WebhookSchema).and(
    type('unknown').describe(
      ' Describes a webhook that connects repository events to an Amplify app. ',
    ),
  ),
}).describe(' The result structure for the create webhook request. ')

export type CreateWebhookResult = typeof CreateWebhookResultSchema.infer

export const DeleteAppResultSchema = type({ app: AppSchema }).describe(
  ' The result structure for the delete app request. ',
)

export type DeleteAppResult = typeof DeleteAppResultSchema.infer

export const DeleteBackendEnvironmentResultSchema = type({
  backendEnvironment: type(BackendEnvironmentSchema).and(
    type('unknown').describe(' Describes the backend environment for an Amplify app. '),
  ),
}).describe(' The result structure of the delete backend environment result. ')

export type DeleteBackendEnvironmentResult = typeof DeleteBackendEnvironmentResultSchema.infer

export const DeleteBranchResultSchema = type({
  branch: type(BranchSchema).and(
    type('unknown').describe(
      ' The branch for an Amplify app, which maps to a third-party repository branch. ',
    ),
  ),
}).describe(' The result structure for the delete branch request. ')

export type DeleteBranchResult = typeof DeleteBranchResultSchema.infer

export const DeleteDomainAssociationResultSchema = type({
  domainAssociation: DomainAssociationSchema,
})

export type DeleteDomainAssociationResult = typeof DeleteDomainAssociationResultSchema.infer

export const JobArnSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type JobArn = typeof JobArnSchema.infer

export const CommitIdSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type CommitId = typeof CommitIdSchema.infer

export const CommitMessageSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type CommitMessage = typeof CommitMessageSchema.infer

export const CommitTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CommitTime = typeof CommitTimeSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTime = typeof StartTimeSchema.infer

export const JobStatusSchema = type(
  "'PENDING' | 'PROVISIONING' | 'RUNNING' | 'FAILED' | 'SUCCEED' | 'CANCELLING' | 'CANCELLED'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndTime = typeof EndTimeSchema.infer

export const JobTypeSchema = type("'RELEASE' | 'RETRY' | 'MANUAL' | 'WEB_HOOK'")

export type JobType = typeof JobTypeSchema.infer

export const JobSummarySchema = type({
  jobArn: type(JobArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) for the job. '),
  ),
  jobId: type(JobIdSchema).and(type('unknown').describe(' The unique ID for the job. ')),
  commitId: type(CommitIdSchema).and(
    type('unknown').describe(' The commit ID from a third-party repository provider for the job. '),
  ),
  commitMessage: type(CommitMessageSchema).and(
    type('unknown').describe(
      ' The commit message from a third-party repository provider for the job. ',
    ),
  ),
  commitTime: type(CommitTimeSchema).and(
    type('unknown').describe(' The commit date and time for the job. '),
  ),
  startTime: type(StartTimeSchema).and(
    type('unknown').describe(' The start date and time for the job. '),
  ),
  status: type(JobStatusSchema).and(type('unknown').describe(' The current status for the job. ')),
  'endTime?': type(EndTimeSchema).and(
    type('unknown').describe(' The end date and time for the job. '),
  ),
  jobType: type(JobTypeSchema).and(
    type('unknown').describe(
      ' The type for the job. If the value is <code>RELEASE</code>, the job was manually released from its source by using the <code>StartJob</code> API. If the value is <code>RETRY</code>, the job was manually retried using the <code>StartJob</code> API. If the value is <code>WEB_HOOK</code>, the job was automatically triggered by webhooks. ',
    ),
  ),
}).describe(' Describes the summary for an execution job for an Amplify app. ')

export type JobSummary = typeof JobSummarySchema.infer

export const DeleteJobResultSchema = type({ jobSummary: JobSummarySchema }).describe(
  ' The result structure for the delete job request. ',
)

export type DeleteJobResult = typeof DeleteJobResultSchema.infer

export const DeleteWebhookResultSchema = type({
  webhook: type(WebhookSchema).and(
    type('unknown').describe(
      ' Describes a webhook that connects repository events to an Amplify app. ',
    ),
  ),
}).describe(' The result structure for the delete webhook request. ')

export type DeleteWebhookResult = typeof DeleteWebhookResultSchema.infer

export const LogUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type LogUrl = typeof LogUrlSchema.infer

export const GenerateAccessLogsResultSchema = type({
  'logUrl?': type(LogUrlSchema).and(
    type('unknown').describe(' The pre-signed URL for the requested access logs. '),
  ),
}).describe(' The result structure for the generate access logs request. ')

export type GenerateAccessLogsResult = typeof GenerateAccessLogsResultSchema.infer

export const GetAppResultSchema = type({ app: AppSchema })

export type GetAppResult = typeof GetAppResultSchema.infer

export const ArtifactIdSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ArtifactId = typeof ArtifactIdSchema.infer

export const ArtifactUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type ArtifactUrl = typeof ArtifactUrlSchema.infer

export const GetArtifactUrlResultSchema = type({
  artifactId: type(ArtifactIdSchema).and(
    type('unknown').describe(' The unique ID for an artifact. '),
  ),
  artifactUrl: type(ArtifactUrlSchema).and(
    type('unknown').describe(' The presigned URL for the artifact. '),
  ),
}).describe(' Returns the result structure for the get artifact request. ')

export type GetArtifactUrlResult = typeof GetArtifactUrlResultSchema.infer

export const GetBackendEnvironmentResultSchema = type({
  backendEnvironment: type(BackendEnvironmentSchema).and(
    type('unknown').describe(' Describes the backend environment for an Amplify app. '),
  ),
}).describe(' The result structure for the get backend environment result. ')

export type GetBackendEnvironmentResult = typeof GetBackendEnvironmentResultSchema.infer

export const GetBranchResultSchema = type({ branch: BranchSchema })

export type GetBranchResult = typeof GetBranchResultSchema.infer

export const GetDomainAssociationResultSchema = type({
  domainAssociation: type(DomainAssociationSchema).and(
    type('unknown').describe(
      ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
    ),
  ),
}).describe(' The result structure for the get domain association request. ')

export type GetDomainAssociationResult = typeof GetDomainAssociationResultSchema.infer

export const StepNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type StepName = typeof StepNameSchema.infer

export const ArtifactsUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type ArtifactsUrl = typeof ArtifactsUrlSchema.infer

export const TestArtifactsUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type TestArtifactsUrl = typeof TestArtifactsUrlSchema.infer

export const TestConfigUrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type TestConfigUrl = typeof TestConfigUrlSchema.infer

export const ScreenshotsSchema = type({ '[string]': ThumbnailUrlSchema })

export type Screenshots = typeof ScreenshotsSchema.infer

export const ContextSchema = type('string')

export type Context = typeof ContextSchema.infer

export const StepSchema = type({
  stepName: type(StepNameSchema).and(type('unknown').describe(' The name of the execution step. ')),
  startTime: type(StartTimeSchema).and(
    type('unknown').describe(' The start date and time of the execution step. '),
  ),
  status: type(JobStatusSchema).and(
    type('unknown').describe(' The status of the execution step. '),
  ),
  endTime: type(EndTimeSchema).and(
    type('unknown').describe(' The end date and time of the execution step. '),
  ),
  'logUrl?': type(LogUrlSchema).and(
    type('unknown').describe(' The URL to the logs for the execution step. '),
  ),
  'artifactsUrl?': type(ArtifactsUrlSchema).and(
    type('unknown').describe(' The URL to the artifact for the execution step. '),
  ),
  'testArtifactsUrl?': type(TestArtifactsUrlSchema).and(
    type('unknown').describe(' The URL to the test artifact for the execution step. '),
  ),
  'testConfigUrl?': type(TestConfigUrlSchema).and(
    type('unknown').describe(' The URL to the test configuration for the execution step. '),
  ),
  'screenshots?': type(ScreenshotsSchema).and(
    type('unknown').describe(' The list of screenshot URLs for the execution step, if relevant. '),
  ),
  'statusReason?': type(StatusReasonSchema).and(
    type('unknown').describe(' The reason for the current step status. '),
  ),
  'context?': type(ContextSchema).and(
    type('unknown').describe(
      ' The context for the current step. Includes a build image if the step is build. ',
    ),
  ),
}).describe(' Describes an execution step, for an execution job, for an Amplify app. ')

export type Step = typeof StepSchema.infer

export const StepsSchema = type(StepSchema).array()

export type Steps = typeof StepsSchema.infer

export const JobSchema = type({
  summary: type(JobSummarySchema).and(
    type('unknown').describe(' Describes the summary for an execution job for an Amplify app. '),
  ),
  steps: type(StepsSchema).and(
    type('unknown').describe(' The execution steps for an execution job, for an Amplify app. '),
  ),
}).describe(' Describes an execution job for an Amplify app. ')

export type Job = typeof JobSchema.infer

export const GetJobResultSchema = type({ job: JobSchema })

export type GetJobResult = typeof GetJobResultSchema.infer

export const GetWebhookResultSchema = type({
  webhook: type(WebhookSchema).and(
    type('unknown').describe(' Describes the structure of a webhook. '),
  ),
}).describe(' The result structure for the get webhook request. ')

export type GetWebhookResult = typeof GetWebhookResultSchema.infer

export const AppsSchema = type(AppSchema).array()

export type Apps = typeof AppsSchema.infer

export const NextTokenSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListAppsResultSchema = type({
  apps: type(AppsSchema).and(type('unknown').describe(' A list of Amplify apps. ')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. Set to null to start listing apps from start. If non-null, the pagination token is returned in a result. Pass its value in here to list more projects. ',
    ),
  ),
}).describe(' The result structure for an Amplify app list request. ')

export type ListAppsResult = typeof ListAppsResultSchema.infer

export const ArtifactFileNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type ArtifactFileName = typeof ArtifactFileNameSchema.infer

export const ArtifactSchema = type({
  artifactFileName: type(ArtifactFileNameSchema).and(
    type('unknown').describe(' The file name for the artifact. '),
  ),
  artifactId: type(ArtifactIdSchema).and(
    type('unknown').describe(' The unique ID for the artifact. '),
  ),
}).describe(' Describes an artifact. ')

export type Artifact = typeof ArtifactSchema.infer

export const ArtifactsSchema = type(ArtifactSchema).array()

export type Artifacts = typeof ArtifactsSchema.infer

export const ListArtifactsResultSchema = type({
  artifacts: type(ArtifactsSchema).and(type('unknown').describe(' A list of artifacts. ')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
    ),
  ),
}).describe(' The result structure for the list artifacts request. ')

export type ListArtifactsResult = typeof ListArtifactsResultSchema.infer

export const BackendEnvironmentsSchema = type(BackendEnvironmentSchema).array()

export type BackendEnvironments = typeof BackendEnvironmentsSchema.infer

export const ListBackendEnvironmentsResultSchema = type({
  backendEnvironments: type(BackendEnvironmentsSchema).and(
    type('unknown').describe(' The list of backend environments for an Amplify app. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
    ),
  ),
}).describe(' The result structure for the list backend environments result. ')

export type ListBackendEnvironmentsResult = typeof ListBackendEnvironmentsResultSchema.infer

export const BranchesSchema = type(type(BranchSchema).array()).and(type('unknown[] <= 255'))

export type Branches = typeof BranchesSchema.infer

export const ListBranchesResultSchema = type({
  branches: type(BranchesSchema).and(
    type('unknown').describe(' A list of branches for an Amplify app. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
    ),
  ),
}).describe(' The result structure for the list branches request. ')

export type ListBranchesResult = typeof ListBranchesResultSchema.infer

export const DomainAssociationsSchema = type(type(DomainAssociationSchema).array()).and(
  type('unknown[] <= 255'),
)

export type DomainAssociations = typeof DomainAssociationsSchema.infer

export const ListDomainAssociationsResultSchema = type({
  domainAssociations: type(DomainAssociationsSchema).and(
    type('unknown').describe(' A list of domain associations. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. If non-null, a pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
    ),
  ),
}).describe(' The result structure for the list domain association request. ')

export type ListDomainAssociationsResult = typeof ListDomainAssociationsResultSchema.infer

export const JobSummariesSchema = type(JobSummarySchema).array()

export type JobSummaries = typeof JobSummariesSchema.infer

export const ListJobsResultSchema = type({
  jobSummaries: type(JobSummariesSchema).and(
    type('unknown').describe(' The result structure for the list job result request. '),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. If non-null the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
    ),
  ),
}).describe(' The maximum number of records to list in a single response. ')

export type ListJobsResult = typeof ListJobsResultSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(' A list of tags for the specified The Amazon Resource Name (ARN). '),
  ),
}).describe(' The response for the list tags for resource request. ')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const WebhooksSchema = type(WebhookSchema).array()

export type Webhooks = typeof WebhooksSchema.infer

export const ListWebhooksResultSchema = type({
  webhooks: type(WebhooksSchema).and(type('unknown').describe(' A list of webhooks. ')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' A pagination token. If non-null, the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
    ),
  ),
}).describe(' The result structure for the list webhooks request. ')

export type ListWebhooksResult = typeof ListWebhooksResultSchema.infer

export const StartDeploymentResultSchema = type({
  jobSummary: type(JobSummarySchema).and(type('unknown').describe(' The summary for the job. ')),
}).describe(' The result structure for the start a deployment request. ')

export type StartDeploymentResult = typeof StartDeploymentResultSchema.infer

export const StartJobResultSchema = type({
  jobSummary: type(JobSummarySchema).and(type('unknown').describe(' The summary for the job. ')),
}).describe(' The result structure for the run job request. ')

export type StartJobResult = typeof StartJobResultSchema.infer

export const StopJobResultSchema = type({
  jobSummary: type(JobSummarySchema).and(type('unknown').describe(' The summary for the job. ')),
}).describe(' The result structure for the stop job request. ')

export type StopJobResult = typeof StopJobResultSchema.infer

export const TagResourceResponseSchema = type({}).describe(
  ' The response for the tag resource request. ',
)

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).describe(
  ' The response for the untag resource request. ',
)

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAppResultSchema = type({
  app: type(AppSchema).and(type('unknown').describe(' Represents the updated Amplify app. ')),
}).describe(' The result structure for an Amplify app update request. ')

export type UpdateAppResult = typeof UpdateAppResultSchema.infer

export const UpdateBranchResultSchema = type({
  branch: type(BranchSchema).and(
    type('unknown').describe(
      ' The branch for an Amplify app, which maps to a third-party repository branch. ',
    ),
  ),
}).describe(' The result structure for the update branch request. ')

export type UpdateBranchResult = typeof UpdateBranchResultSchema.infer

export const UpdateDomainAssociationResultSchema = type({
  domainAssociation: type(DomainAssociationSchema).and(
    type('unknown').describe(
      ' Describes a domain association, which associates a custom domain with an Amplify app. ',
    ),
  ),
}).describe(' The result structure for the update domain association request. ')

export type UpdateDomainAssociationResult = typeof UpdateDomainAssociationResultSchema.infer

export const UpdateWebhookResultSchema = type({
  webhook: type(WebhookSchema).and(
    type('unknown').describe(
      ' Describes a webhook that connects repository events to an Amplify app. ',
    ),
  ),
}).describe(' The result structure for the update webhook request. ')

export type UpdateWebhookResult = typeof UpdateWebhookResultSchema.infer

export const AccessTokenSchema = type('string')
  .and(/\(\?s\).\+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AccessToken = typeof AccessTokenSchema.infer

export const OauthTokenSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type OauthToken = typeof OauthTokenSchema.infer

export const CreateAppRequestSchema = type({
  name: type(NameSchema).and(type('unknown').describe(' The name for an Amplify app. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description for an Amplify app. '),
  ),
  'repository?': type(RepositorySchema).and(
    type('unknown').describe(' The repository for an Amplify app. '),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe(
      " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
    ),
  ),
  'iamServiceRoleArn?': type(ServiceRoleArnSchema).and(
    type('unknown').describe(
      ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
    ),
  ),
  'oauthToken?': type(OauthTokenSchema).and(
    type('unknown').describe(
      '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(
      '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
    ),
  ),
  'environmentVariables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables map for an Amplify app. '),
  ),
  'enableBranchAutoBuild?': type(EnableBranchAutoBuildSchema).and(
    type('unknown').describe(' Enables the auto building of branches for an Amplify app. '),
  ),
  'enableBranchAutoDeletion?': type(EnableBranchAutoDeletionSchema).and(
    type('unknown').describe(
      ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
    ),
  ),
  'enableBasicAuth?': type(EnableBasicAuthSchema).and(
    type('unknown').describe(
      ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
    ),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'customRules?': type(CustomRulesSchema).and(
    type('unknown').describe(' The custom rewrite and redirect rules for an Amplify app. '),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe(' The tag for an Amplify app. ')),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(' The build specification (build spec) for an Amplify app. '),
  ),
  'customHeaders?': type(CustomHeadersSchema).and(
    type('unknown').describe('The custom HTTP headers for an Amplify app.'),
  ),
  'enableAutoBranchCreation?': type(EnableAutoBranchCreationSchema).and(
    type('unknown').describe(' Enables automated branch creation for an Amplify app. '),
  ),
  'autoBranchCreationPatterns?': type(AutoBranchCreationPatternsSchema).and(
    type('unknown').describe(' The automated branch creation glob patterns for an Amplify app. '),
  ),
  'autoBranchCreationConfig?': type(AutoBranchCreationConfigSchema).and(
    type('unknown').describe(' The automated branch creation configuration for an Amplify app. '),
  ),
}).describe(' The request structure used to create apps in Amplify. ')

export type CreateAppRequest = typeof CreateAppRequestSchema.infer

export const CreateBackendEnvironmentRequestSchema = type({
  environmentName: type(EnvironmentNameSchema).and(
    type('unknown').describe(' The name for the backend environment. '),
  ),
  'stackName?': type(StackNameSchema).and(
    type('unknown').describe(' The AWS CloudFormation stack name of a backend environment. '),
  ),
  'deploymentArtifacts?': type(DeploymentArtifactsSchema).and(
    type('unknown').describe(' The name of deployment artifacts. '),
  ),
}).describe(' The request structure for the backend environment create request. ')

export type CreateBackendEnvironmentRequest = typeof CreateBackendEnvironmentRequestSchema.infer

export const CreateBranchRequestSchema = type({
  branchName: type(BranchNameSchema).and(type('unknown').describe(' The name for the branch. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description for the branch. '),
  ),
  'stage?': type(StageSchema).and(
    type('unknown').describe(' Describes the current stage for the branch. '),
  ),
  'framework?': type(FrameworkSchema).and(
    type('unknown').describe(' The framework for the branch. '),
  ),
  'enableNotification?': type(EnableNotificationSchema).and(
    type('unknown').describe(' Enables notifications for the branch. '),
  ),
  'enableAutoBuild?': type(EnableAutoBuildSchema).and(
    type('unknown').describe(' Enables auto building for the branch. '),
  ),
  'environmentVariables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables for the branch. '),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'enableBasicAuth?': type(EnableBasicAuthSchema).and(
    type('unknown').describe(' Enables basic authorization for the branch. '),
  ),
  'enablePerformanceMode?': type(EnablePerformanceModeSchema).and(
    type('unknown').describe(
      '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
    ),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe(' The tag for the branch. ')),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(' The build specification (build spec) for the branch. '),
  ),
  'ttl?': type(TTLSchema).and(
    type('unknown').describe(' The content Time To Live (TTL) for the website in seconds. '),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      ' The display name for a branch. This is used as the default domain prefix. ',
    ),
  ),
  'enablePullRequestPreview?': type(EnablePullRequestPreviewSchema).and(
    type('unknown').describe(' Enables pull request previews for this branch. '),
  ),
  'pullRequestEnvironmentName?': type(PullRequestEnvironmentNameSchema).and(
    type('unknown').describe(' The Amplify environment name for the pull request. '),
  ),
  'backendEnvironmentArn?': type(BackendEnvironmentArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
    ),
  ),
}).describe(' The request structure for the create branch request. ')

export type CreateBranchRequest = typeof CreateBranchRequestSchema.infer

export const FileMapSchema = type({ '[string]': MD5HashSchema })

export type FileMap = typeof FileMapSchema.infer

export const CreateDeploymentRequestSchema = type({
  'fileMap?': type(FileMapSchema).and(
    type('unknown').describe(
      ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
    ),
  ),
}).describe(' The request structure for the create a new deployment request. ')

export type CreateDeploymentRequest = typeof CreateDeploymentRequestSchema.infer

export const SubDomainSettingsSchema = type(type(SubDomainSettingSchema).array()).and(
  type('unknown[] <= 500'),
)

export type SubDomainSettings = typeof SubDomainSettingsSchema.infer

export const CreateDomainAssociationRequestSchema = type({
  domainName: type(DomainNameSchema).and(
    type('unknown').describe(' The domain name for the domain association. '),
  ),
  'enableAutoSubDomain?': type(EnableAutoSubDomainSchema).and(
    type('unknown').describe(' Enables the automated creation of subdomains for branches. '),
  ),
  subDomainSettings: type(SubDomainSettingsSchema).and(
    type('unknown').describe(' The setting for the subdomain. '),
  ),
  'autoSubDomainCreationPatterns?': type(AutoSubDomainCreationPatternsSchema).and(
    type('unknown').describe(' Sets the branch patterns for automatic subdomain creation. '),
  ),
  'autoSubDomainIAMRole?': type(AutoSubDomainIAMRoleSchema).and(
    type('unknown').describe(
      ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
    ),
  ),
}).describe(' The request structure for the create domain association request. ')

export type CreateDomainAssociationRequest = typeof CreateDomainAssociationRequestSchema.infer

export const CreateWebhookRequestSchema = type({
  branchName: type(BranchNameSchema).and(
    type('unknown').describe(' The name for a branch that is part of an Amplify app. '),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description for a webhook. '),
  ),
}).describe(' The request structure for the create webhook request. ')

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const DeleteAppRequestSchema = type({}).describe(
  ' Describes the request structure for the delete app request. ',
)

export type DeleteAppRequest = typeof DeleteAppRequestSchema.infer

export const DeleteBackendEnvironmentRequestSchema = type({}).describe(
  ' The request structure for the delete backend environment request. ',
)

export type DeleteBackendEnvironmentRequest = typeof DeleteBackendEnvironmentRequestSchema.infer

export const DeleteBranchRequestSchema = type({}).describe(
  ' The request structure for the delete branch request. ',
)

export type DeleteBranchRequest = typeof DeleteBranchRequestSchema.infer

export const DeleteDomainAssociationRequestSchema = type({}).describe(
  ' The request structure for the delete domain association request. ',
)

export type DeleteDomainAssociationRequest = typeof DeleteDomainAssociationRequestSchema.infer

export const DeleteJobRequestSchema = type({}).describe(
  ' The request structure for the delete job request. ',
)

export type DeleteJobRequest = typeof DeleteJobRequestSchema.infer

export const DeleteWebhookRequestSchema = type({}).describe(
  ' The request structure for the delete webhook request. ',
)

export type DeleteWebhookRequest = typeof DeleteWebhookRequestSchema.infer

export const EnvKeySchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EnvKey = typeof EnvKeySchema.infer

export const FileNameSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FileName = typeof FileNameSchema.infer

export const GenerateAccessLogsRequestSchema = type({
  'startTime?': type(StartTimeSchema).and(
    type('unknown').describe(
      ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
    ),
  ),
  'endTime?': type(EndTimeSchema).and(
    type('unknown').describe(
      ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
    ),
  ),
  domainName: type(DomainNameSchema).and(type('unknown').describe(' The name of the domain. ')),
}).describe(' The request structure for the generate access logs request. ')

export type GenerateAccessLogsRequest = typeof GenerateAccessLogsRequestSchema.infer

export const GetAppRequestSchema = type({}).describe(
  ' The request structure for the get app request. ',
)

export type GetAppRequest = typeof GetAppRequestSchema.infer

export const GetArtifactUrlRequestSchema = type({}).describe(
  ' Returns the request structure for the get artifact request. ',
)

export type GetArtifactUrlRequest = typeof GetArtifactUrlRequestSchema.infer

export const GetBackendEnvironmentRequestSchema = type({}).describe(
  ' The request structure for the get backend environment request. ',
)

export type GetBackendEnvironmentRequest = typeof GetBackendEnvironmentRequestSchema.infer

export const GetBranchRequestSchema = type({}).describe(
  ' The request structure for the get branch request. ',
)

export type GetBranchRequest = typeof GetBranchRequestSchema.infer

export const GetDomainAssociationRequestSchema = type({}).describe(
  ' The request structure for the get domain association request. ',
)

export type GetDomainAssociationRequest = typeof GetDomainAssociationRequestSchema.infer

export const GetJobRequestSchema = type({}).describe(
  ' The request structure for the get job request. ',
)

export type GetJobRequest = typeof GetJobRequestSchema.infer

export const GetWebhookRequestSchema = type({}).describe(
  ' The request structure for the get webhook request. ',
)

export type GetWebhookRequest = typeof GetWebhookRequestSchema.infer

export const JobReasonSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type JobReason = typeof JobReasonSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAppsRequestSchema = type({}).describe(
  ' The request structure for the list apps request. ',
)

export type ListAppsRequest = typeof ListAppsRequestSchema.infer

export const ListArtifactsRequestSchema = type({}).describe(
  ' Describes the request structure for the list artifacts request. ',
)

export type ListArtifactsRequest = typeof ListArtifactsRequestSchema.infer

export const ListBackendEnvironmentsRequestSchema = type({}).describe(
  ' The request structure for the list backend environments request. ',
)

export type ListBackendEnvironmentsRequest = typeof ListBackendEnvironmentsRequestSchema.infer

export const ListBranchesRequestSchema = type({}).describe(
  ' The request structure for the list branches request. ',
)

export type ListBranchesRequest = typeof ListBranchesRequestSchema.infer

export const ListDomainAssociationsRequestSchema = type({}).describe(
  ' The request structure for the list domain associations request. ',
)

export type ListDomainAssociationsRequest = typeof ListDomainAssociationsRequestSchema.infer

export const ListJobsRequestSchema = type({}).describe(
  ' The request structure for the list jobs request. ',
)

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^arn:aws:amplify:.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({}).describe(
  ' The request structure to use to list tags for a resource. ',
)

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWebhooksRequestSchema = type({}).describe(
  ' The request structure for the list webhooks request. ',
)

export type ListWebhooksRequest = typeof ListWebhooksRequestSchema.infer

export const SourceUrlSchema = type('string')
  .and(/\(\?s\).*/)
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))

export type SourceUrl = typeof SourceUrlSchema.infer

export const StartDeploymentRequestSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      ' The job ID for this deployment, generated by the create deployment request. ',
    ),
  ),
  'sourceUrl?': type(SourceUrlSchema).and(
    type('unknown').describe(
      ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
    ),
  ),
}).describe(' The request structure for the start a deployment request. ')

export type StartDeploymentRequest = typeof StartDeploymentRequestSchema.infer

export const StartJobRequestSchema = type({
  'jobId?': type(JobIdSchema).and(
    type('unknown').describe(
      ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
    ),
  ),
  jobType: type(JobTypeSchema).and(
    type('unknown').describe(
      ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
    ),
  ),
  'jobReason?': type(JobReasonSchema).and(
    type('unknown').describe(' A descriptive reason for starting this job. '),
  ),
  'commitId?': type(CommitIdSchema).and(
    type('unknown').describe(' The commit ID from a third-party repository provider for the job. '),
  ),
  'commitMessage?': type(CommitMessageSchema).and(
    type('unknown').describe(
      ' The commit message from a third-party repository provider for the job. ',
    ),
  ),
  'commitTime?': type(CommitTimeSchema).and(
    type('unknown').describe(' The commit date and time for the job. '),
  ),
}).describe(' The request structure for the start job request. ')

export type StartJobRequest = typeof StartJobRequestSchema.infer

export const StopJobRequestSchema = type({}).describe(
  ' The request structure for the stop job request. ',
)

export type StopJobRequest = typeof StopJobRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(type('unknown').describe(' The tags used to tag the resource. ')),
}).describe(' The request structure to tag a resource with a tag key and value. ')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const ThumbnailNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ThumbnailName = typeof ThumbnailNameSchema.infer

export const UntagResourceRequestSchema = type({}).describe(
  ' The request structure for the untag resource request. ',
)

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAppRequestSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe(' The name for an Amplify app. ')),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description for an Amplify app. '),
  ),
  'platform?': type(PlatformSchema).and(
    type('unknown').describe(
      " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
    ),
  ),
  'iamServiceRoleArn?': type(ServiceRoleArnSchema).and(
    type('unknown').describe(
      ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
    ),
  ),
  'environmentVariables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables for an Amplify app. '),
  ),
  'enableBranchAutoBuild?': type(EnableAutoBuildSchema).and(
    type('unknown').describe(' Enables branch auto-building for an Amplify app. '),
  ),
  'enableBranchAutoDeletion?': type(EnableBranchAutoDeletionSchema).and(
    type('unknown').describe(
      ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
    ),
  ),
  'enableBasicAuth?': type(EnableBasicAuthSchema).and(
    type('unknown').describe(' Enables basic authorization for an Amplify app. '),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'customRules?': type(CustomRulesSchema).and(
    type('unknown').describe(' The custom redirect and rewrite rules for an Amplify app. '),
  ),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(' The build specification (build spec) for an Amplify app. '),
  ),
  'customHeaders?': type(CustomHeadersSchema).and(
    type('unknown').describe('The custom HTTP headers for an Amplify app.'),
  ),
  'enableAutoBranchCreation?': type(EnableAutoBranchCreationSchema).and(
    type('unknown').describe(' Enables automated branch creation for an Amplify app. '),
  ),
  'autoBranchCreationPatterns?': type(AutoBranchCreationPatternsSchema).and(
    type('unknown').describe(
      ' Describes the automated branch creation glob patterns for an Amplify app. ',
    ),
  ),
  'autoBranchCreationConfig?': type(AutoBranchCreationConfigSchema).and(
    type('unknown').describe(' The automated branch creation configuration for an Amplify app. '),
  ),
  'repository?': type(RepositorySchema).and(
    type('unknown').describe(' The name of the repository for an Amplify app '),
  ),
  'oauthToken?': type(OauthTokenSchema).and(
    type('unknown').describe(
      '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
    ),
  ),
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(
      '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
    ),
  ),
}).describe(' The request structure for the update app request. ')

export type UpdateAppRequest = typeof UpdateAppRequestSchema.infer

export const UpdateBranchRequestSchema = type({
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description for the branch. '),
  ),
  'framework?': type(FrameworkSchema).and(
    type('unknown').describe(' The framework for the branch. '),
  ),
  'stage?': type(StageSchema).and(
    type('unknown').describe(' Describes the current stage for the branch. '),
  ),
  'enableNotification?': type(EnableNotificationSchema).and(
    type('unknown').describe(' Enables notifications for the branch. '),
  ),
  'enableAutoBuild?': type(EnableAutoBuildSchema).and(
    type('unknown').describe(' Enables auto building for the branch. '),
  ),
  'environmentVariables?': type(EnvironmentVariablesSchema).and(
    type('unknown').describe(' The environment variables for the branch. '),
  ),
  'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
    type('unknown').describe(
      ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
    ),
  ),
  'enableBasicAuth?': type(EnableBasicAuthSchema).and(
    type('unknown').describe(' Enables basic authorization for the branch. '),
  ),
  'enablePerformanceMode?': type(EnablePerformanceModeSchema).and(
    type('unknown').describe(
      '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
    ),
  ),
  'buildSpec?': type(BuildSpecSchema).and(
    type('unknown').describe(' The build specification (build spec) for the branch. '),
  ),
  'ttl?': type(TTLSchema).and(
    type('unknown').describe(' The content Time to Live (TTL) for the website in seconds. '),
  ),
  'displayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      ' The display name for a branch. This is used as the default domain prefix. ',
    ),
  ),
  'enablePullRequestPreview?': type(EnablePullRequestPreviewSchema).and(
    type('unknown').describe(' Enables pull request previews for this branch. '),
  ),
  'pullRequestEnvironmentName?': type(PullRequestEnvironmentNameSchema).and(
    type('unknown').describe(' The Amplify environment name for the pull request. '),
  ),
  'backendEnvironmentArn?': type(BackendEnvironmentArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
    ),
  ),
}).describe(' The request structure for the update branch request. ')

export type UpdateBranchRequest = typeof UpdateBranchRequestSchema.infer

export const UpdateDomainAssociationRequestSchema = type({
  'enableAutoSubDomain?': type(EnableAutoSubDomainSchema).and(
    type('unknown').describe(' Enables the automated creation of subdomains for branches. '),
  ),
  'subDomainSettings?': type(SubDomainSettingsSchema).and(
    type('unknown').describe(' Describes the settings for the subdomain. '),
  ),
  'autoSubDomainCreationPatterns?': type(AutoSubDomainCreationPatternsSchema).and(
    type('unknown').describe(' Sets the branch patterns for automatic subdomain creation. '),
  ),
  'autoSubDomainIAMRole?': type(AutoSubDomainIAMRoleSchema).and(
    type('unknown').describe(
      ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
    ),
  ),
}).describe(' The request structure for the update domain association request. ')

export type UpdateDomainAssociationRequest = typeof UpdateDomainAssociationRequestSchema.infer

export const UpdateWebhookRequestSchema = type({
  'branchName?': type(BranchNameSchema).and(
    type('unknown').describe(' The name for a branch that is part of an Amplify app. '),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(' The description for a webhook. '),
  ),
}).describe(' The request structure for the update webhook request. ')

export type UpdateWebhookRequest = typeof UpdateWebhookRequestSchema.infer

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

export const getAppsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListAppsResultSchema['~standard'] },
})

export const postAppsHandler = defineHandler({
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
      name: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for an Amplify app. '),
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for an Amplify app. '),
      'repository?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The repository for an Amplify app. '),
      'platform?': type("'WEB' | 'WEB_DYNAMIC' | 'WEB_COMPUTE'").describe(
        " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
      ),
      'iamServiceRoleArn?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
        ),
      'oauthToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        ),
      'accessToken?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        ),
      'environmentVariables?': type({ '[string]': EnvValueSchema }).describe(
        ' The environment variables map for an Amplify app. ',
      ),
      'enableBranchAutoBuild?': type('boolean').describe(
        ' Enables the auto building of branches for an Amplify app. ',
      ),
      'enableBranchAutoDeletion?': type('boolean').describe(
        ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
      ),
      'enableBasicAuth?': type('boolean').describe(
        ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
      ),
      'basicAuthCredentials?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        ),
      'customRules?': type(CustomRuleSchema)
        .array()
        .describe(' The custom rewrite and redirect rules for an Amplify app. '),
      'tags?': type({ '[string]': TagValueSchema }).describe(' The tag for an Amplify app. '),
      'buildSpec?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
        .describe(' The build specification (build spec) file for an Amplify app build. '),
      'customHeaders?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
        .describe('The custom HTTP headers for an Amplify app.'),
      'enableAutoBranchCreation?': type('boolean').describe(
        ' Enables automated branch creation for an Amplify app. ',
      ),
      'autoBranchCreationPatterns?': type(AutoBranchCreationPatternSchema)
        .array()
        .describe(' The automated branch creation glob patterns for an Amplify app. '),
      'autoBranchCreationConfig?': type({
        'stage?': type(StageSchema).and(
          type('unknown').describe(' Describes the current stage for the autocreated branch. '),
        ),
        'framework?': type(FrameworkSchema).and(
          type('unknown').describe(' The framework for the autocreated branch. '),
        ),
        'enableAutoBuild?': type(EnableAutoBuildSchema).and(
          type('unknown').describe(' Enables auto building for the autocreated branch. '),
        ),
        'environmentVariables?': type(EnvironmentVariablesSchema).and(
          type('unknown').describe(' The environment variables for the autocreated branch. '),
        ),
        'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
          type('unknown').describe(
            ' The basic authorization credentials for the autocreated branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          ),
        ),
        'enableBasicAuth?': type(EnableBasicAuthSchema).and(
          type('unknown').describe(' Enables basic authorization for the autocreated branch. '),
        ),
        'enablePerformanceMode?': type(EnablePerformanceModeSchema).and(
          type('unknown').describe(
            '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          ),
        ),
        'buildSpec?': type(BuildSpecSchema).and(
          type('unknown').describe(
            ' The build specification (build spec) for the autocreated branch. ',
          ),
        ),
        'enablePullRequestPreview?': type(EnablePullRequestPreviewSchema).and(
          type('unknown').describe(' Enables pull request previews for the autocreated branch. '),
        ),
        'pullRequestEnvironmentName?': type(PullRequestEnvironmentNameSchema).and(
          type('unknown').describe(' The Amplify environment name for the pull request. '),
        ),
      }).describe(' Describes the automated branch creation configuration. '),
    })['~standard'],
  },
  response: { '~standard': CreateAppResultSchema['~standard'] },
})

export const getAppsAppIdBackendenvironmentsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'environmentName?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListBackendEnvironmentsResultSchema['~standard'] },
})

export const postAppsAppIdBackendenvironmentsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      environmentName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for the backend environment. '),
      'stackName?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The AWS CloudFormation stack name of a backend environment. '),
      'deploymentArtifacts?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The name of deployment artifacts. '),
    })['~standard'],
  },
  response: { '~standard': CreateBackendEnvironmentResultSchema['~standard'] },
})

export const getAppsAppIdBranchesHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListBranchesResultSchema['~standard'] },
})

export const postAppsAppIdBranchesHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for the branch. '),
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for the branch. '),
      'stage?': type(
        "'PRODUCTION' | 'BETA' | 'DEVELOPMENT' | 'EXPERIMENTAL' | 'PULL_REQUEST'",
      ).describe(' Describes the current stage for the branch. '),
      'framework?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The framework for the branch. '),
      'enableNotification?': type('boolean').describe(' Enables notifications for the branch. '),
      'enableAutoBuild?': type('boolean').describe(' Enables auto building for the branch. '),
      'environmentVariables?': type({ '[string]': EnvValueSchema }).describe(
        ' The environment variables for the branch. ',
      ),
      'basicAuthCredentials?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        ),
      'enableBasicAuth?': type('boolean').describe(' Enables basic authorization for the branch. '),
      'enablePerformanceMode?': type('boolean').describe(
        '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(' The tag for the branch. '),
      'buildSpec?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
        .describe(' The build specification (build spec) file for an Amplify app build. '),
      'ttl?': type('string')
        .and(/\d*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(' The content Time to Live (TTL) for the website in seconds. '),
      'displayName?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The display name for a branch. This is used as the default domain prefix. '),
      'enablePullRequestPreview?': type('boolean').describe(
        ' Enables pull request previews for this branch. ',
      ),
      'pullRequestEnvironmentName?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe(' The Amplify environment name for the pull request. '),
      'backendEnvironmentArn?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateBranchResultSchema['~standard'] },
})

export const postAppsAppIdBranchesBranchNameDeploymentsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      'fileMap?': type({ '[string]': MD5HashSchema }).describe(
        ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateDeploymentResultSchema['~standard'] },
})

export const getAppsAppIdDomainsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListDomainAssociationsResultSchema['~standard'] },
})

export const postAppsAppIdDomainsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      domainName: type('string')
        .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(' The domain name for the domain association. '),
      'enableAutoSubDomain?': type('boolean').describe(
        ' Enables the automated creation of subdomains for branches. ',
      ),
      subDomainSettings: type(type(SubDomainSettingSchema).array())
        .and(type('unknown[] <= 500'))
        .describe(' The setting for the subdomain. '),
      'autoSubDomainCreationPatterns?': type(AutoSubDomainCreationPatternSchema)
        .array()
        .describe(' Sets the branch patterns for automatic subdomain creation. '),
      'autoSubDomainIAMRole?': type('string')
        .and(/^$|^arn:aws:iam::\d{12}:role.+/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateDomainAssociationResultSchema['~standard'] },
})

export const getAppsAppIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListWebhooksResultSchema['~standard'] },
})

export const postAppsAppIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for a branch that is part of an Amplify app. '),
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for a webhook. '),
    })['~standard'],
  },
  response: { '~standard': CreateWebhookResultSchema['~standard'] },
})

export const getAppsAppIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
  response: { '~standard': GetAppResultSchema['~standard'] },
})

export const postAppsAppIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      'name?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for an Amplify app. '),
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for an Amplify app. '),
      'platform?': type("'WEB' | 'WEB_DYNAMIC' | 'WEB_COMPUTE'").describe(
        " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
      ),
      'iamServiceRoleArn?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
        ),
      'environmentVariables?': type({ '[string]': EnvValueSchema }).describe(
        ' The environment variables for an Amplify app. ',
      ),
      'enableBranchAutoBuild?': type('boolean').describe(
        ' Enables branch auto-building for an Amplify app. ',
      ),
      'enableBranchAutoDeletion?': type('boolean').describe(
        ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
      ),
      'enableBasicAuth?': type('boolean').describe(
        ' Enables basic authorization for an Amplify app. ',
      ),
      'basicAuthCredentials?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        ),
      'customRules?': type(CustomRuleSchema)
        .array()
        .describe(' The custom redirect and rewrite rules for an Amplify app. '),
      'buildSpec?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
        .describe(' The build specification (build spec) file for an Amplify app build. '),
      'customHeaders?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
        .describe('The custom HTTP headers for an Amplify app.'),
      'enableAutoBranchCreation?': type('boolean').describe(
        ' Enables automated branch creation for an Amplify app. ',
      ),
      'autoBranchCreationPatterns?': type(AutoBranchCreationPatternSchema)
        .array()
        .describe(' Describes the automated branch creation glob patterns for an Amplify app. '),
      'autoBranchCreationConfig?': type({
        'stage?': type(StageSchema).and(
          type('unknown').describe(' Describes the current stage for the autocreated branch. '),
        ),
        'framework?': type(FrameworkSchema).and(
          type('unknown').describe(' The framework for the autocreated branch. '),
        ),
        'enableAutoBuild?': type(EnableAutoBuildSchema).and(
          type('unknown').describe(' Enables auto building for the autocreated branch. '),
        ),
        'environmentVariables?': type(EnvironmentVariablesSchema).and(
          type('unknown').describe(' The environment variables for the autocreated branch. '),
        ),
        'basicAuthCredentials?': type(BasicAuthCredentialsSchema).and(
          type('unknown').describe(
            ' The basic authorization credentials for the autocreated branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          ),
        ),
        'enableBasicAuth?': type(EnableBasicAuthSchema).and(
          type('unknown').describe(' Enables basic authorization for the autocreated branch. '),
        ),
        'enablePerformanceMode?': type(EnablePerformanceModeSchema).and(
          type('unknown').describe(
            '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          ),
        ),
        'buildSpec?': type(BuildSpecSchema).and(
          type('unknown').describe(
            ' The build specification (build spec) for the autocreated branch. ',
          ),
        ),
        'enablePullRequestPreview?': type(EnablePullRequestPreviewSchema).and(
          type('unknown').describe(' Enables pull request previews for the autocreated branch. '),
        ),
        'pullRequestEnvironmentName?': type(PullRequestEnvironmentNameSchema).and(
          type('unknown').describe(' The Amplify environment name for the pull request. '),
        ),
      }).describe(' Describes the automated branch creation configuration. '),
      'repository?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The name of the repository for an Amplify app '),
      'oauthToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        ),
      'accessToken?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateAppResultSchema['~standard'] },
})

export const deleteAppsAppIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
  response: { '~standard': DeleteAppResultSchema['~standard'] },
})

export const getAppsAppIdBackendenvironmentsEnvironmentNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      environmentName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': GetBackendEnvironmentResultSchema['~standard'] },
})

export const deleteAppsAppIdBackendenvironmentsEnvironmentNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      environmentName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': DeleteBackendEnvironmentResultSchema['~standard'] },
})

export const getAppsAppIdBranchesBranchNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': GetBranchResultSchema['~standard'] },
})

export const postAppsAppIdBranchesBranchNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for the branch. '),
      'framework?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The framework for the branch. '),
      'stage?': type(
        "'PRODUCTION' | 'BETA' | 'DEVELOPMENT' | 'EXPERIMENTAL' | 'PULL_REQUEST'",
      ).describe(' Describes the current stage for the branch. '),
      'enableNotification?': type('boolean').describe(' Enables notifications for the branch. '),
      'enableAutoBuild?': type('boolean').describe(' Enables auto building for the branch. '),
      'environmentVariables?': type({ '[string]': EnvValueSchema }).describe(
        ' The environment variables for the branch. ',
      ),
      'basicAuthCredentials?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        ),
      'enableBasicAuth?': type('boolean').describe(' Enables basic authorization for the branch. '),
      'enablePerformanceMode?': type('boolean').describe(
        '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
      ),
      'buildSpec?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'))
        .describe(' The build specification (build spec) file for an Amplify app build. '),
      'ttl?': type('string')
        .and(/\d*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(' The content Time to Live (TTL) for the website in seconds. '),
      'displayName?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The display name for a branch. This is used as the default domain prefix. '),
      'enablePullRequestPreview?': type('boolean').describe(
        ' Enables pull request previews for this branch. ',
      ),
      'pullRequestEnvironmentName?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe(' The Amplify environment name for the pull request. '),
      'backendEnvironmentArn?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateBranchResultSchema['~standard'] },
})

export const deleteAppsAppIdBranchesBranchNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': DeleteBranchResultSchema['~standard'] },
})

export const getAppsAppIdDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      domainName: type('string')
        .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': GetDomainAssociationResultSchema['~standard'] },
})

export const postAppsAppIdDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      domainName: type('string')
        .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
      'enableAutoSubDomain?': type('boolean').describe(
        ' Enables the automated creation of subdomains for branches. ',
      ),
      'subDomainSettings?': type(type(SubDomainSettingSchema).array())
        .and(type('unknown[] <= 500'))
        .describe(' Describes the settings for the subdomain. '),
      'autoSubDomainCreationPatterns?': type(AutoSubDomainCreationPatternSchema)
        .array()
        .describe(' Sets the branch patterns for automatic subdomain creation. '),
      'autoSubDomainIAMRole?': type('string')
        .and(/^$|^arn:aws:iam::\d{12}:role.+/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateDomainAssociationResultSchema['~standard'] },
})

export const deleteAppsAppIdDomainsDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      domainName: type('string')
        .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  response: { '~standard': DeleteDomainAssociationResultSchema['~standard'] },
})

export const getAppsAppIdBranchesBranchNameJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      jobId: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': GetJobResultSchema['~standard'] },
})

export const deleteAppsAppIdBranchesBranchNameJobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      jobId: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': DeleteJobResultSchema['~standard'] },
})

export const postAppsAppIdAccesslogsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
      ),
      domainName: type('string')
        .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(' The name of the domain. '),
    })['~standard'],
  },
  response: { '~standard': GenerateAccessLogsResultSchema['~standard'] },
})

export const getAppsAppIdBranchesBranchNameJobsJobIdArtifactsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      jobId: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListArtifactsResultSchema['~standard'] },
})

export const getAppsAppIdBranchesBranchNameJobsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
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
  response: { '~standard': ListJobsResultSchema['~standard'] },
})

export const postAppsAppIdBranchesBranchNameJobsHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      'jobId?': type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
        ),
      jobType: type("'RELEASE' | 'RETRY' | 'MANUAL' | 'WEB_HOOK'").describe(
        ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
      ),
      'jobReason?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' A descriptive reason for starting this job. '),
      'commitId?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The commit ID from a third-party repository provider for the job. '),
      'commitMessage?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(' The commit message from a third-party repository provider for the job. '),
      'commitTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(' The commit date and time for the job. '),
    })['~standard'],
  },
  response: { '~standard': StartJobResultSchema['~standard'] },
})

export const postAppsAppIdBranchesBranchNameDeploymentsStartHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      'jobId?': type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The job ID for this deployment, generated by the create deployment request. '),
      'sourceUrl?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
        ),
    })['~standard'],
  },
  response: { '~standard': StartDeploymentResultSchema['~standard'] },
})

export const deleteAppsAppIdBranchesBranchNameJobsJobIdStopHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .and(/d[a-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      branchName: type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      jobId: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': StopJobResultSchema['~standard'] },
})

export const getWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': GetWebhookResultSchema['~standard'] },
})

export const postWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      'branchName?': type('string')
        .and(/\(\?s\).\+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(' The name for a branch that is part of an Amplify app. '),
      'description?': type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(' The description for a webhook. '),
    })['~standard'],
  },
  response: { '~standard': UpdateWebhookResultSchema['~standard'] },
})

export const deleteWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      webhookId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': DeleteWebhookResultSchema['~standard'] },
})

export const getArtifactsArtifactIdHandler = defineHandler({
  param: {
    '~standard': type({
      artifactId: type('string')
        .and(/\(\?s\).*/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
  response: { '~standard': GetArtifactUrlResultSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:amplify:.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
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
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:amplify:.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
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
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(' The tags used to tag the resource. '),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:amplify:.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
