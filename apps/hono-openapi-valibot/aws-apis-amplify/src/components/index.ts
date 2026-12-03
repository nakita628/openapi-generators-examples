import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AppIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'AppId' }),
)

export type AppId = v.InferOutput<typeof AppIdSchema>

export const AppArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'AppArn' }),
)

export type AppArn = v.InferOutput<typeof AppArnSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const RepositorySchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'Repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const PlatformSchema = v.pipe(
  v.picklist(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE']),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const CreateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreateTime' }),
)

export type CreateTime = v.InferOutput<typeof CreateTimeSchema>

export const UpdateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'UpdateTime' }),
)

export type UpdateTime = v.InferOutput<typeof UpdateTimeSchema>

export const ServiceRoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ServiceRoleArn' }),
)

export type ServiceRoleArn = v.InferOutput<typeof ServiceRoleArnSchema>

export const EnvValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(5500)),
  v.metadata({ ref: 'EnvValue' }),
)

export type EnvValue = v.InferOutput<typeof EnvValueSchema>

export const EnvironmentVariablesSchema = v.pipe(
  v.record(v.string(), EnvValueSchema),
  v.metadata({ ref: 'EnvironmentVariables' }),
)

export type EnvironmentVariables = v.InferOutput<typeof EnvironmentVariablesSchema>

export const DefaultDomainSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'DefaultDomain' }),
)

export type DefaultDomain = v.InferOutput<typeof DefaultDomainSchema>

export const EnableBranchAutoBuildSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnableBranchAutoBuild' }),
)

export type EnableBranchAutoBuild = v.InferOutput<typeof EnableBranchAutoBuildSchema>

export const EnableBranchAutoDeletionSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnableBranchAutoDeletion' }),
)

export type EnableBranchAutoDeletion = v.InferOutput<typeof EnableBranchAutoDeletionSchema>

export const EnableBasicAuthSchema = v.pipe(v.boolean(), v.metadata({ ref: 'EnableBasicAuth' }))

export type EnableBasicAuth = v.InferOutput<typeof EnableBasicAuthSchema>

export const BasicAuthCredentialsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
  v.metadata({ ref: 'BasicAuthCredentials' }),
)

export type BasicAuthCredentials = v.InferOutput<typeof BasicAuthCredentialsSchema>

export const SourceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const TargetSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const StatusSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.{3,7}/), v.minCodePoints(3), v.maxCodePoints(7)),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const ConditionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'Condition' }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const CustomRuleSchema = v.pipe(
  v.pipe(
    v.object({
      source: v.intersect([
        SourceSchema,
        v.pipe(v.any(), v.description(' The source pattern for a URL rewrite or redirect rule. ')),
      ]),
      target: v.intersect([
        TargetSchema,
        v.pipe(v.any(), v.description(' The target pattern for a URL rewrite or redirect rule. ')),
      ]),
      status: v.optional(
        v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The status code for a URL rewrite or redirect rule. </p> <dl> <dt>200</dt> <dd> <p>Represents a 200 rewrite rule.</p> </dd> <dt>301</dt> <dd> <p>Represents a 301 (moved pemanently) redirect rule. This and all future requests should be directed to the target URL. </p> </dd> <dt>302</dt> <dd> <p>Represents a 302 temporary redirect rule.</p> </dd> <dt>404</dt> <dd> <p>Represents a 404 redirect rule.</p> </dd> <dt>404-200</dt> <dd> <p>Represents a 404 rewrite rule.</p> </dd> </dl>',
            ),
          ),
        ]),
      ),
      condition: v.optional(
        v.intersect([
          ConditionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The condition for a URL rewrite or redirect rule, such as a country code. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' Describes a custom rewrite or redirect rule. '),
  ),
  v.metadata({ ref: 'CustomRule' }),
)

export type CustomRule = v.InferOutput<typeof CustomRuleSchema>

export const CustomRulesSchema = v.pipe(
  v.array(CustomRuleSchema),
  v.metadata({ ref: 'CustomRules' }),
)

export type CustomRules = v.InferOutput<typeof CustomRulesSchema>

export const LastDeployTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastDeployTime' }),
)

export type LastDeployTime = v.InferOutput<typeof LastDeployTimeSchema>

export const ThumbnailUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.metadata({ ref: 'ThumbnailUrl' }),
)

export type ThumbnailUrl = v.InferOutput<typeof ThumbnailUrlSchema>

export const BranchNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'BranchName' }),
)

export type BranchName = v.InferOutput<typeof BranchNameSchema>

export const ProductionBranchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lastDeployTime: v.intersect([
          LastDeployTimeSchema,
          v.pipe(v.any(), v.description(' The last deploy time of the production branch. ')),
        ]),
        status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description(' The status of the production branch. ')),
        ]),
        thumbnailUrl: v.intersect([
          ThumbnailUrlSchema,
          v.pipe(v.any(), v.description(' The thumbnail URL for the production branch. ')),
        ]),
        branchName: v.intersect([
          BranchNameSchema,
          v.pipe(v.any(), v.description(' The branch name for the production branch. ')),
        ]),
      }),
    ),
    v.description(' Describes the information about a production branch for an Amplify app. '),
  ),
  v.metadata({ ref: 'ProductionBranch' }),
)

export type ProductionBranch = v.InferOutput<typeof ProductionBranchSchema>

export const BuildSpecSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(25000)),
    v.description(' The build specification (build spec) file for an Amplify app build. '),
  ),
  v.metadata({ ref: 'BuildSpec' }),
)

export type BuildSpec = v.InferOutput<typeof BuildSpecSchema>

export const CustomHeadersSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(25000)),
  v.metadata({ ref: 'CustomHeaders' }),
)

export type CustomHeaders = v.InferOutput<typeof CustomHeadersSchema>

export const EnableAutoBranchCreationSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnableAutoBranchCreation' }),
)

export type EnableAutoBranchCreation = v.InferOutput<typeof EnableAutoBranchCreationSchema>

export const AutoBranchCreationPatternSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AutoBranchCreationPattern' }),
)

export type AutoBranchCreationPattern = v.InferOutput<typeof AutoBranchCreationPatternSchema>

export const AutoBranchCreationPatternsSchema = v.pipe(
  v.array(AutoBranchCreationPatternSchema),
  v.metadata({ ref: 'AutoBranchCreationPatterns' }),
)

export type AutoBranchCreationPatterns = v.InferOutput<typeof AutoBranchCreationPatternsSchema>

export const StageSchema = v.pipe(
  v.picklist(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST']),
  v.metadata({ ref: 'Stage' }),
)

export type Stage = v.InferOutput<typeof StageSchema>

export const FrameworkSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'Framework' }),
)

export type Framework = v.InferOutput<typeof FrameworkSchema>

export const EnableAutoBuildSchema = v.pipe(v.boolean(), v.metadata({ ref: 'EnableAutoBuild' }))

export type EnableAutoBuild = v.InferOutput<typeof EnableAutoBuildSchema>

export const EnablePerformanceModeSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnablePerformanceMode' }),
)

export type EnablePerformanceMode = v.InferOutput<typeof EnablePerformanceModeSchema>

export const EnablePullRequestPreviewSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnablePullRequestPreview' }),
)

export type EnablePullRequestPreview = v.InferOutput<typeof EnablePullRequestPreviewSchema>

export const PullRequestEnvironmentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(20)),
  v.metadata({ ref: 'PullRequestEnvironmentName' }),
)

export type PullRequestEnvironmentName = v.InferOutput<typeof PullRequestEnvironmentNameSchema>

export const AutoBranchCreationConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        stage: v.intersect([
          StageSchema,
          v.pipe(
            v.any(),
            v.description(' Describes the current stage for the autocreated branch. '),
          ),
        ]),
        framework: v.intersect([
          FrameworkSchema,
          v.pipe(v.any(), v.description(' The framework for the autocreated branch. ')),
        ]),
        enableAutoBuild: v.intersect([
          EnableAutoBuildSchema,
          v.pipe(v.any(), v.description(' Enables auto building for the autocreated branch. ')),
        ]),
        environmentVariables: v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(v.any(), v.description(' The environment variables for the autocreated branch. ')),
        ]),
        basicAuthCredentials: v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The basic authorization credentials for the autocreated branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
        enableBasicAuth: v.intersect([
          EnableBasicAuthSchema,
          v.pipe(
            v.any(),
            v.description(' Enables basic authorization for the autocreated branch. '),
          ),
        ]),
        enablePerformanceMode: v.intersect([
          EnablePerformanceModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
            ),
          ),
        ]),
        buildSpec: v.intersect([
          BuildSpecSchema,
          v.pipe(
            v.any(),
            v.description(' The build specification (build spec) for the autocreated branch. '),
          ),
        ]),
        enablePullRequestPreview: v.intersect([
          EnablePullRequestPreviewSchema,
          v.pipe(
            v.any(),
            v.description(' Enables pull request previews for the autocreated branch. '),
          ),
        ]),
        pullRequestEnvironmentName: v.intersect([
          PullRequestEnvironmentNameSchema,
          v.pipe(v.any(), v.description(' The Amplify environment name for the pull request. ')),
        ]),
      }),
    ),
    v.description(' Describes the automated branch creation configuration. '),
  ),
  v.metadata({ ref: 'AutoBranchCreationConfig' }),
)

export type AutoBranchCreationConfig = v.InferOutput<typeof AutoBranchCreationConfigSchema>

export const RepositoryCloneMethodSchema = v.pipe(
  v.picklist(['SSH', 'TOKEN', 'SIGV4']),
  v.metadata({ ref: 'RepositoryCloneMethod' }),
)

export type RepositoryCloneMethod = v.InferOutput<typeof RepositoryCloneMethodSchema>

export const AppSchema = v.pipe(
  v.pipe(
    v.object({
      appId: v.intersect([
        AppIdSchema,
        v.pipe(v.any(), v.description(' The unique ID of the Amplify app. ')),
      ]),
      appArn: v.intersect([
        AppArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the Amplify app. ')),
      ]),
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description(' The name for the Amplify app. ')),
      ]),
      tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description(' The tag for the Amplify app. ')),
        ]),
      ),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description(' The description for the Amplify app. ')),
      ]),
      repository: v.intersect([
        RepositorySchema,
        v.pipe(v.any(), v.description(' The Git repository for the Amplify app. ')),
      ]),
      platform: v.intersect([
        PlatformSchema,
        v.pipe(
          v.any(),
          v.description(
            " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
          ),
        ),
      ]),
      createTime: v.intersect([
        CreateTimeSchema,
        v.pipe(v.any(), v.description(' Creates a date and time for the Amplify app. ')),
      ]),
      updateTime: v.intersect([
        UpdateTimeSchema,
        v.pipe(v.any(), v.description(' Updates the date and time for the Amplify app. ')),
      ]),
      iamServiceRoleArn: v.optional(
        v.intersect([
          ServiceRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) of the Amplify app. ',
            ),
          ),
        ]),
      ),
      environmentVariables: v.intersect([
        EnvironmentVariablesSchema,
        v.pipe(v.any(), v.description(' The environment variables for the Amplify app. ')),
      ]),
      defaultDomain: v.intersect([
        DefaultDomainSchema,
        v.pipe(v.any(), v.description(' The default domain for the Amplify app. ')),
      ]),
      enableBranchAutoBuild: v.intersect([
        EnableBranchAutoBuildSchema,
        v.pipe(
          v.any(),
          v.description(' Enables the auto-building of branches for the Amplify app. '),
        ),
      ]),
      enableBranchAutoDeletion: v.optional(
        v.intersect([
          EnableBranchAutoDeletionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Automatically disconnect a branch in the Amplify Console when you delete a branch from your Git repository. ',
            ),
          ),
        ]),
      ),
      enableBasicAuth: v.intersect([
        EnableBasicAuthSchema,
        v.pipe(
          v.any(),
          v.description(" Enables basic authorization for the Amplify app's branches. "),
        ),
      ]),
      basicAuthCredentials: v.optional(
        v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The basic authorization credentials for branches for the Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
      ),
      customRules: v.optional(
        v.intersect([
          CustomRulesSchema,
          v.pipe(
            v.any(),
            v.description(' Describes the custom redirect and rewrite rules for the Amplify app. '),
          ),
        ]),
      ),
      productionBranch: v.optional(
        v.intersect([
          ProductionBranchSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Describes the information about a production branch of the Amplify app. ',
            ),
          ),
        ]),
      ),
      buildSpec: v.optional(
        v.intersect([
          BuildSpecSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Describes the content of the build specification (build spec) for the Amplify app. ',
            ),
          ),
        ]),
      ),
      customHeaders: v.optional(
        v.intersect([
          CustomHeadersSchema,
          v.pipe(v.any(), v.description('Describes the custom HTTP headers for the Amplify app.')),
        ]),
      ),
      enableAutoBranchCreation: v.optional(
        v.intersect([
          EnableAutoBranchCreationSchema,
          v.pipe(
            v.any(),
            v.description(' Enables automated branch creation for the Amplify app. '),
          ),
        ]),
      ),
      autoBranchCreationPatterns: v.optional(
        v.intersect([
          AutoBranchCreationPatternsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Describes the automated branch creation glob patterns for the Amplify app. ',
            ),
          ),
        ]),
      ),
      autoBranchCreationConfig: v.optional(
        v.intersect([
          AutoBranchCreationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Describes the automated branch creation configuration for the Amplify app. ',
            ),
          ),
        ]),
      ),
      repositoryCloneMethod: v.optional(
        v.intersect([
          RepositoryCloneMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              '<note> <p>This is for internal use.</p> </note> <p>The Amplify service uses this parameter to specify the authentication protocol to use to access the Git repository for an Amplify app. Amplify specifies <code>TOKEN</code> for a GitHub repository, <code>SIGV4</code> for an Amazon Web Services CodeCommit repository, and <code>SSH</code> for GitLab and Bitbucket repositories.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' Represents the different branches of a repository for building, deploying, and hosting an Amplify app. ',
    ),
  ),
  v.metadata({ ref: 'App' }),
)

export type App = v.InferOutput<typeof AppSchema>

export const CreateAppResultSchema = v.pipe(
  v.object({ app: AppSchema }),
  v.metadata({ ref: 'CreateAppResult' }),
)

export type CreateAppResult = v.InferOutput<typeof CreateAppResultSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const InternalFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalFailureException' }),
)

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DependentServiceFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DependentServiceFailureException' }),
)

export type DependentServiceFailureException = v.InferOutput<
  typeof DependentServiceFailureExceptionSchema
>

export const BackendEnvironmentArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'BackendEnvironmentArn' }),
)

export type BackendEnvironmentArn = v.InferOutput<typeof BackendEnvironmentArnSchema>

export const EnvironmentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'EnvironmentName' }),
)

export type EnvironmentName = v.InferOutput<typeof EnvironmentNameSchema>

export const StackNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'StackName' }),
)

export type StackName = v.InferOutput<typeof StackNameSchema>

export const DeploymentArtifactsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'DeploymentArtifacts' }),
)

export type DeploymentArtifacts = v.InferOutput<typeof DeploymentArtifactsSchema>

export const BackendEnvironmentSchema = v.pipe(
  v.pipe(
    v.object({
      backendEnvironmentArn: v.intersect([
        BackendEnvironmentArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          ),
        ),
      ]),
      environmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(
          v.any(),
          v.description(' The name for a backend environment that is part of an Amplify app. '),
        ),
      ]),
      stackName: v.optional(
        v.intersect([
          StackNameSchema,
          v.pipe(
            v.any(),
            v.description(' The AWS CloudFormation stack name of a backend environment. '),
          ),
        ]),
      ),
      deploymentArtifacts: v.optional(
        v.intersect([
          DeploymentArtifactsSchema,
          v.pipe(v.any(), v.description(' The name of deployment artifacts. ')),
        ]),
      ),
      createTime: v.intersect([
        CreateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The creation date and time for a backend environment that is part of an Amplify app. ',
          ),
        ),
      ]),
      updateTime: v.intersect([
        UpdateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The last updated date and time for a backend environment that is part of an Amplify app. ',
          ),
        ),
      ]),
    }),
    v.description(' Describes the backend environment for an Amplify app. '),
  ),
  v.metadata({ ref: 'BackendEnvironment' }),
)

export type BackendEnvironment = v.InferOutput<typeof BackendEnvironmentSchema>

export const CreateBackendEnvironmentResultSchema = v.pipe(
  v.pipe(
    v.object({
      backendEnvironment: v.intersect([
        BackendEnvironmentSchema,
        v.pipe(v.any(), v.description(' Describes the backend environment for an Amplify app. ')),
      ]),
    }),
    v.description(' The result structure for the create backend environment request. '),
  ),
  v.metadata({ ref: 'CreateBackendEnvironmentResult' }),
)

export type CreateBackendEnvironmentResult = v.InferOutput<
  typeof CreateBackendEnvironmentResultSchema
>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const BranchArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'BranchArn' }),
)

export type BranchArn = v.InferOutput<typeof BranchArnSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'DisplayName' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const EnableNotificationSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnableNotification' }),
)

export type EnableNotification = v.InferOutput<typeof EnableNotificationSchema>

export const CustomDomainSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'CustomDomain' }),
)

export type CustomDomain = v.InferOutput<typeof CustomDomainSchema>

export const CustomDomainsSchema = v.pipe(
  v.pipe(v.array(CustomDomainSchema), v.maxLength(255)),
  v.metadata({ ref: 'CustomDomains' }),
)

export type CustomDomains = v.InferOutput<typeof CustomDomainsSchema>

export const ActiveJobIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ActiveJobId' }),
)

export type ActiveJobId = v.InferOutput<typeof ActiveJobIdSchema>

export const TotalNumberOfJobsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'TotalNumberOfJobs' }),
)

export type TotalNumberOfJobs = v.InferOutput<typeof TotalNumberOfJobsSchema>

export const TTLSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\d*/), v.minCodePoints(0), v.maxCodePoints(32)),
    v.description(' The content Time to Live (TTL) for the website in seconds. '),
  ),
  v.metadata({ ref: 'TTL' }),
)

export type TTL = v.InferOutput<typeof TTLSchema>

export const AssociatedResourceSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AssociatedResource' }),
)

export type AssociatedResource = v.InferOutput<typeof AssociatedResourceSchema>

export const AssociatedResourcesSchema = v.pipe(
  v.array(AssociatedResourceSchema),
  v.metadata({ ref: 'AssociatedResources' }),
)

export type AssociatedResources = v.InferOutput<typeof AssociatedResourcesSchema>

export const BranchSchema = v.pipe(
  v.pipe(
    v.object({
      branchArn: v.intersect([
        BranchArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) for a branch that is part of an Amplify app. ',
          ),
        ),
      ]),
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description(' The name for the branch that is part of an Amplify app. ')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(' The description for the branch that is part of an Amplify app. '),
        ),
      ]),
      tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description(' The tag for the branch of an Amplify app. ')),
        ]),
      ),
      stage: v.intersect([
        StageSchema,
        v.pipe(
          v.any(),
          v.description(' The current stage for the branch that is part of an Amplify app. '),
        ),
      ]),
      displayName: v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The display name for the branch. This is used as the default domain prefix. ',
          ),
        ),
      ]),
      enableNotification: v.intersect([
        EnableNotificationSchema,
        v.pipe(
          v.any(),
          v.description(' Enables notifications for a branch that is part of an Amplify app. '),
        ),
      ]),
      createTime: v.intersect([
        CreateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The creation date and time for a branch that is part of an Amplify app. ',
          ),
        ),
      ]),
      updateTime: v.intersect([
        UpdateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The last updated date and time for a branch that is part of an Amplify app. ',
          ),
        ),
      ]),
      environmentVariables: v.intersect([
        EnvironmentVariablesSchema,
        v.pipe(
          v.any(),
          v.description(' The environment variables specific to a branch of an Amplify app. '),
        ),
      ]),
      enableAutoBuild: v.intersect([
        EnableAutoBuildSchema,
        v.pipe(
          v.any(),
          v.description(' Enables auto-building on push for a branch of an Amplify app. '),
        ),
      ]),
      customDomains: v.intersect([
        CustomDomainsSchema,
        v.pipe(v.any(), v.description(' The custom domains for a branch of an Amplify app. ')),
      ]),
      framework: v.intersect([
        FrameworkSchema,
        v.pipe(v.any(), v.description(' The framework for a branch of an Amplify app. ')),
      ]),
      activeJobId: v.intersect([
        ActiveJobIdSchema,
        v.pipe(
          v.any(),
          v.description(' The ID of the active job for a branch of an Amplify app. '),
        ),
      ]),
      totalNumberOfJobs: v.intersect([
        TotalNumberOfJobsSchema,
        v.pipe(
          v.any(),
          v.description(' The total number of jobs that are part of an Amplify app. '),
        ),
      ]),
      enableBasicAuth: v.intersect([
        EnableBasicAuthSchema,
        v.pipe(
          v.any(),
          v.description(' Enables basic authorization for a branch of an Amplify app. '),
        ),
      ]),
      enablePerformanceMode: v.optional(
        v.intersect([
          EnablePerformanceModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
            ),
          ),
        ]),
      ),
      thumbnailUrl: v.optional(
        v.intersect([
          ThumbnailUrlSchema,
          v.pipe(v.any(), v.description(' The thumbnail URL for the branch of an Amplify app. ')),
        ]),
      ),
      basicAuthCredentials: v.optional(
        v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The basic authorization credentials for a branch of an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
      ),
      buildSpec: v.optional(
        v.intersect([
          BuildSpecSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The build specification (build spec) content for the branch of an Amplify app. ',
            ),
          ),
        ]),
      ),
      ttl: v.intersect([
        TTLSchema,
        v.pipe(
          v.any(),
          v.description(' The content Time to Live (TTL) for the website in seconds. '),
        ),
      ]),
      associatedResources: v.optional(
        v.intersect([
          AssociatedResourcesSchema,
          v.pipe(
            v.any(),
            v.description(' A list of custom resources that are linked to this branch. '),
          ),
        ]),
      ),
      enablePullRequestPreview: v.intersect([
        EnablePullRequestPreviewSchema,
        v.pipe(v.any(), v.description(' Enables pull request previews for the branch. ')),
      ]),
      pullRequestEnvironmentName: v.optional(
        v.intersect([
          PullRequestEnvironmentNameSchema,
          v.pipe(v.any(), v.description(' The Amplify environment name for the pull request. ')),
        ]),
      ),
      destinationBranch: v.optional(
        v.intersect([
          BranchNameSchema,
          v.pipe(
            v.any(),
            v.description(' The destination branch if the branch is a pull request branch. '),
          ),
        ]),
      ),
      sourceBranch: v.optional(
        v.intersect([
          BranchNameSchema,
          v.pipe(
            v.any(),
            v.description(' The source branch if the branch is a pull request branch. '),
          ),
        ]),
      ),
      backendEnvironmentArn: v.optional(
        v.intersect([
          BackendEnvironmentArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' The branch for an Amplify app, which maps to a third-party repository branch. ',
    ),
  ),
  v.metadata({ ref: 'Branch' }),
)

export type Branch = v.InferOutput<typeof BranchSchema>

export const CreateBranchResultSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        BranchSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the branch for an Amplify app, which maps to a third-party repository branch. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for create branch request. '),
  ),
  v.metadata({ ref: 'CreateBranchResult' }),
)

export type CreateBranchResult = v.InferOutput<typeof CreateBranchResultSchema>

export const JobIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
  v.metadata({ ref: 'JobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const UploadUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'UploadUrl' }),
)

export type UploadUrl = v.InferOutput<typeof UploadUrlSchema>

export const FileUploadUrlsSchema = v.pipe(
  v.record(v.string(), UploadUrlSchema),
  v.metadata({ ref: 'FileUploadUrls' }),
)

export type FileUploadUrls = v.InferOutput<typeof FileUploadUrlsSchema>

export const CreateDeploymentResultSchema = v.pipe(
  v.pipe(
    v.object({
      jobId: v.optional(
        v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(' The job ID for this deployment. will supply to start deployment api. '),
          ),
        ]),
      ),
      fileUploadUrls: v.intersect([
        FileUploadUrlsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When the <code>fileMap</code> argument is provided in the request, <code>fileUploadUrls</code> will contain a map of file names to upload URLs. ',
          ),
        ),
      ]),
      zipUploadUrl: v.intersect([
        UploadUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            ' When the <code>fileMap</code> argument is not provided in the request, this <code>zipUploadUrl</code> is returned. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for the create a new deployment request. '),
  ),
  v.metadata({ ref: 'CreateDeploymentResult' }),
)

export type CreateDeploymentResult = v.InferOutput<typeof CreateDeploymentResultSchema>

export const MD5HashSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(32)),
  v.metadata({ ref: 'MD5Hash' }),
)

export type MD5Hash = v.InferOutput<typeof MD5HashSchema>

export const DomainAssociationArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'DomainAssociationArn' }),
)

export type DomainAssociationArn = v.InferOutput<typeof DomainAssociationArnSchema>

export const DomainNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/),
    v.maxCodePoints(64),
  ),
  v.metadata({ ref: 'DomainName' }),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const EnableAutoSubDomainSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'EnableAutoSubDomain' }),
)

export type EnableAutoSubDomain = v.InferOutput<typeof EnableAutoSubDomainSchema>

export const AutoSubDomainCreationPatternSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AutoSubDomainCreationPattern' }),
)

export type AutoSubDomainCreationPattern = v.InferOutput<typeof AutoSubDomainCreationPatternSchema>

export const AutoSubDomainCreationPatternsSchema = v.pipe(
  v.array(AutoSubDomainCreationPatternSchema),
  v.metadata({ ref: 'AutoSubDomainCreationPatterns' }),
)

export type AutoSubDomainCreationPatterns = v.InferOutput<
  typeof AutoSubDomainCreationPatternsSchema
>

export const AutoSubDomainIAMRoleSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^$|^arn:aws:iam::\d{12}:role.+/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'AutoSubDomainIAMRole' }),
)

export type AutoSubDomainIAMRole = v.InferOutput<typeof AutoSubDomainIAMRoleSchema>

export const DomainStatusSchema = v.pipe(
  v.picklist([
    'PENDING_VERIFICATION',
    'IN_PROGRESS',
    'AVAILABLE',
    'PENDING_DEPLOYMENT',
    'FAILED',
    'CREATING',
    'REQUESTING_CERTIFICATE',
    'UPDATING',
  ]),
  v.metadata({ ref: 'DomainStatus' }),
)

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const StatusReasonSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'StatusReason' }),
)

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const CertificateVerificationDNSRecordSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'CertificateVerificationDNSRecord' }),
)

export type CertificateVerificationDNSRecord = v.InferOutput<
  typeof CertificateVerificationDNSRecordSchema
>

export const DomainPrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'DomainPrefix' }),
)

export type DomainPrefix = v.InferOutput<typeof DomainPrefixSchema>

export const SubDomainSettingSchema = v.pipe(
  v.pipe(
    v.object({
      prefix: v.intersect([
        DomainPrefixSchema,
        v.pipe(v.any(), v.description(' The prefix setting for the subdomain. ')),
      ]),
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description(' The branch name setting for the subdomain. ')),
      ]),
    }),
    v.description(' Describes the settings for the subdomain. '),
  ),
  v.metadata({ ref: 'SubDomainSetting' }),
)

export type SubDomainSetting = v.InferOutput<typeof SubDomainSettingSchema>

export const VerifiedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Verified' }))

export type Verified = v.InferOutput<typeof VerifiedSchema>

export const DNSRecordSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'DNSRecord' }),
)

export type DNSRecord = v.InferOutput<typeof DNSRecordSchema>

export const SubDomainSchema = v.pipe(
  v.pipe(
    v.object({
      subDomainSetting: v.intersect([
        SubDomainSettingSchema,
        v.pipe(v.any(), v.description(' Describes the settings for the subdomain. ')),
      ]),
      verified: v.intersect([
        VerifiedSchema,
        v.pipe(v.any(), v.description(' The verified status of the subdomain ')),
      ]),
      dnsRecord: v.intersect([
        DNSRecordSchema,
        v.pipe(v.any(), v.description(' The DNS record for the subdomain. ')),
      ]),
    }),
    v.description(' The subdomain for the domain association. '),
  ),
  v.metadata({ ref: 'SubDomain' }),
)

export type SubDomain = v.InferOutput<typeof SubDomainSchema>

export const SubDomainsSchema = v.pipe(
  v.pipe(v.array(SubDomainSchema), v.maxLength(500)),
  v.metadata({ ref: 'SubDomains' }),
)

export type SubDomains = v.InferOutput<typeof SubDomainsSchema>

export const DomainAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      domainAssociationArn: v.intersect([
        DomainAssociationArnSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) for the domain association. '),
        ),
      ]),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The name of the domain. ')),
      ]),
      enableAutoSubDomain: v.intersect([
        EnableAutoSubDomainSchema,
        v.pipe(
          v.any(),
          v.description(' Enables the automated creation of subdomains for branches. '),
        ),
      ]),
      autoSubDomainCreationPatterns: v.optional(
        v.intersect([
          AutoSubDomainCreationPatternsSchema,
          v.pipe(
            v.any(),
            v.description(' Sets branch patterns for automatic subdomain creation. '),
          ),
        ]),
      ),
      autoSubDomainIAMRole: v.optional(
        v.intersect([
          AutoSubDomainIAMRoleSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
            ),
          ),
        ]),
      ),
      domainStatus: v.intersect([
        DomainStatusSchema,
        v.pipe(v.any(), v.description(' The current status of the domain association. ')),
      ]),
      statusReason: v.intersect([
        StatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(' The reason for the current status of the domain association. '),
        ),
      ]),
      certificateVerificationDNSRecord: v.optional(
        v.intersect([
          CertificateVerificationDNSRecordSchema,
          v.pipe(v.any(), v.description(' The DNS record for certificate verification. ')),
        ]),
      ),
      subDomains: v.intersect([
        SubDomainsSchema,
        v.pipe(v.any(), v.description(' The subdomains for the domain association. ')),
      ]),
    }),
    v.description(
      ' Describes a domain association that associates a custom domain with an Amplify app. ',
    ),
  ),
  v.metadata({ ref: 'DomainAssociation' }),
)

export type DomainAssociation = v.InferOutput<typeof DomainAssociationSchema>

export const CreateDomainAssociationResultSchema = v.pipe(
  v.pipe(
    v.object({
      domainAssociation: v.intersect([
        DomainAssociationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for the create domain association request. '),
  ),
  v.metadata({ ref: 'CreateDomainAssociationResult' }),
)

export type CreateDomainAssociationResult = v.InferOutput<
  typeof CreateDomainAssociationResultSchema
>

export const WebhookArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'WebhookArn' }),
)

export type WebhookArn = v.InferOutput<typeof WebhookArnSchema>

export const WebhookIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'WebhookId' }),
)

export type WebhookId = v.InferOutput<typeof WebhookIdSchema>

export const WebhookUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'WebhookUrl' }),
)

export type WebhookUrl = v.InferOutput<typeof WebhookUrlSchema>

export const WebhookSchema = v.pipe(
  v.pipe(
    v.object({
      webhookArn: v.intersect([
        WebhookArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) for the webhook. ')),
      ]),
      webhookId: v.intersect([
        WebhookIdSchema,
        v.pipe(v.any(), v.description(' The ID of the webhook. ')),
      ]),
      webhookUrl: v.intersect([
        WebhookUrlSchema,
        v.pipe(v.any(), v.description(' The URL of the webhook. ')),
      ]),
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description(' The name for a branch that is part of an Amplify app. ')),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description(' The description for a webhook. ')),
      ]),
      createTime: v.intersect([
        CreateTimeSchema,
        v.pipe(v.any(), v.description(' The create date and time for a webhook. ')),
      ]),
      updateTime: v.intersect([
        UpdateTimeSchema,
        v.pipe(v.any(), v.description(' Updates the date and time for a webhook. ')),
      ]),
    }),
    v.description(' Describes a webhook that connects repository events to an Amplify app. '),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const CreateWebhookResultSchema = v.pipe(
  v.pipe(
    v.object({
      webhook: v.intersect([
        WebhookSchema,
        v.pipe(
          v.any(),
          v.description(' Describes a webhook that connects repository events to an Amplify app. '),
        ),
      ]),
    }),
    v.description(' The result structure for the create webhook request. '),
  ),
  v.metadata({ ref: 'CreateWebhookResult' }),
)

export type CreateWebhookResult = v.InferOutput<typeof CreateWebhookResultSchema>

export const DeleteAppResultSchema = v.pipe(
  v.pipe(
    v.object({ app: AppSchema }),
    v.description(' The result structure for the delete app request. '),
  ),
  v.metadata({ ref: 'DeleteAppResult' }),
)

export type DeleteAppResult = v.InferOutput<typeof DeleteAppResultSchema>

export const DeleteBackendEnvironmentResultSchema = v.pipe(
  v.pipe(
    v.object({
      backendEnvironment: v.intersect([
        BackendEnvironmentSchema,
        v.pipe(v.any(), v.description(' Describes the backend environment for an Amplify app. ')),
      ]),
    }),
    v.description(' The result structure of the delete backend environment result. '),
  ),
  v.metadata({ ref: 'DeleteBackendEnvironmentResult' }),
)

export type DeleteBackendEnvironmentResult = v.InferOutput<
  typeof DeleteBackendEnvironmentResultSchema
>

export const DeleteBranchResultSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        BranchSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The branch for an Amplify app, which maps to a third-party repository branch. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for the delete branch request. '),
  ),
  v.metadata({ ref: 'DeleteBranchResult' }),
)

export type DeleteBranchResult = v.InferOutput<typeof DeleteBranchResultSchema>

export const DeleteDomainAssociationResultSchema = v.pipe(
  v.object({ domainAssociation: DomainAssociationSchema }),
  v.metadata({ ref: 'DeleteDomainAssociationResult' }),
)

export type DeleteDomainAssociationResult = v.InferOutput<
  typeof DeleteDomainAssociationResultSchema
>

export const JobArnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'JobArn' }),
)

export type JobArn = v.InferOutput<typeof JobArnSchema>

export const CommitIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'CommitId' }),
)

export type CommitId = v.InferOutput<typeof CommitIdSchema>

export const CommitMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(10000)),
  v.metadata({ ref: 'CommitMessage' }),
)

export type CommitMessage = v.InferOutput<typeof CommitMessageSchema>

export const CommitTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CommitTime' }),
)

export type CommitTime = v.InferOutput<typeof CommitTimeSchema>

export const StartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'StartTime' }),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const JobStatusSchema = v.pipe(
  v.picklist([
    'PENDING',
    'PROVISIONING',
    'RUNNING',
    'FAILED',
    'SUCCEED',
    'CANCELLING',
    'CANCELLED',
  ]),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const EndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'EndTime' }),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const JobTypeSchema = v.pipe(
  v.picklist(['RELEASE', 'RETRY', 'MANUAL', 'WEB_HOOK']),
  v.metadata({ ref: 'JobType' }),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const JobSummarySchema = v.pipe(
  v.pipe(
    v.object({
      jobArn: v.intersect([
        JobArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) for the job. ')),
      ]),
      jobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description(' The unique ID for the job. ')),
      ]),
      commitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(' The commit ID from a third-party repository provider for the job. '),
        ),
      ]),
      commitMessage: v.intersect([
        CommitMessageSchema,
        v.pipe(
          v.any(),
          v.description(' The commit message from a third-party repository provider for the job. '),
        ),
      ]),
      commitTime: v.intersect([
        CommitTimeSchema,
        v.pipe(v.any(), v.description(' The commit date and time for the job. ')),
      ]),
      startTime: v.intersect([
        StartTimeSchema,
        v.pipe(v.any(), v.description(' The start date and time for the job. ')),
      ]),
      status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description(' The current status for the job. ')),
      ]),
      endTime: v.optional(
        v.intersect([
          EndTimeSchema,
          v.pipe(v.any(), v.description(' The end date and time for the job. ')),
        ]),
      ),
      jobType: v.intersect([
        JobTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The type for the job. If the value is <code>RELEASE</code>, the job was manually released from its source by using the <code>StartJob</code> API. If the value is <code>RETRY</code>, the job was manually retried using the <code>StartJob</code> API. If the value is <code>WEB_HOOK</code>, the job was automatically triggered by webhooks. ',
          ),
        ),
      ]),
    }),
    v.description(' Describes the summary for an execution job for an Amplify app. '),
  ),
  v.metadata({ ref: 'JobSummary' }),
)

export type JobSummary = v.InferOutput<typeof JobSummarySchema>

export const DeleteJobResultSchema = v.pipe(
  v.pipe(
    v.object({ jobSummary: JobSummarySchema }),
    v.description(' The result structure for the delete job request. '),
  ),
  v.metadata({ ref: 'DeleteJobResult' }),
)

export type DeleteJobResult = v.InferOutput<typeof DeleteJobResultSchema>

export const DeleteWebhookResultSchema = v.pipe(
  v.pipe(
    v.object({
      webhook: v.intersect([
        WebhookSchema,
        v.pipe(
          v.any(),
          v.description(' Describes a webhook that connects repository events to an Amplify app. '),
        ),
      ]),
    }),
    v.description(' The result structure for the delete webhook request. '),
  ),
  v.metadata({ ref: 'DeleteWebhookResult' }),
)

export type DeleteWebhookResult = v.InferOutput<typeof DeleteWebhookResultSchema>

export const LogUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'LogUrl' }),
)

export type LogUrl = v.InferOutput<typeof LogUrlSchema>

export const GenerateAccessLogsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logUrl: v.intersect([
          LogUrlSchema,
          v.pipe(v.any(), v.description(' The pre-signed URL for the requested access logs. ')),
        ]),
      }),
    ),
    v.description(' The result structure for the generate access logs request. '),
  ),
  v.metadata({ ref: 'GenerateAccessLogsResult' }),
)

export type GenerateAccessLogsResult = v.InferOutput<typeof GenerateAccessLogsResultSchema>

export const GetAppResultSchema = v.pipe(
  v.object({ app: AppSchema }),
  v.metadata({ ref: 'GetAppResult' }),
)

export type GetAppResult = v.InferOutput<typeof GetAppResultSchema>

export const ArtifactIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'ArtifactId' }),
)

export type ArtifactId = v.InferOutput<typeof ArtifactIdSchema>

export const ArtifactUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ArtifactUrl' }),
)

export type ArtifactUrl = v.InferOutput<typeof ArtifactUrlSchema>

export const GetArtifactUrlResultSchema = v.pipe(
  v.pipe(
    v.object({
      artifactId: v.intersect([
        ArtifactIdSchema,
        v.pipe(v.any(), v.description(' The unique ID for an artifact. ')),
      ]),
      artifactUrl: v.intersect([
        ArtifactUrlSchema,
        v.pipe(v.any(), v.description(' The presigned URL for the artifact. ')),
      ]),
    }),
    v.description(' Returns the result structure for the get artifact request. '),
  ),
  v.metadata({ ref: 'GetArtifactUrlResult' }),
)

export type GetArtifactUrlResult = v.InferOutput<typeof GetArtifactUrlResultSchema>

export const GetBackendEnvironmentResultSchema = v.pipe(
  v.pipe(
    v.object({
      backendEnvironment: v.intersect([
        BackendEnvironmentSchema,
        v.pipe(v.any(), v.description(' Describes the backend environment for an Amplify app. ')),
      ]),
    }),
    v.description(' The result structure for the get backend environment result. '),
  ),
  v.metadata({ ref: 'GetBackendEnvironmentResult' }),
)

export type GetBackendEnvironmentResult = v.InferOutput<typeof GetBackendEnvironmentResultSchema>

export const GetBranchResultSchema = v.pipe(
  v.object({ branch: BranchSchema }),
  v.metadata({ ref: 'GetBranchResult' }),
)

export type GetBranchResult = v.InferOutput<typeof GetBranchResultSchema>

export const GetDomainAssociationResultSchema = v.pipe(
  v.pipe(
    v.object({
      domainAssociation: v.intersect([
        DomainAssociationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for the get domain association request. '),
  ),
  v.metadata({ ref: 'GetDomainAssociationResult' }),
)

export type GetDomainAssociationResult = v.InferOutput<typeof GetDomainAssociationResultSchema>

export const StepNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'StepName' }),
)

export type StepName = v.InferOutput<typeof StepNameSchema>

export const ArtifactsUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ArtifactsUrl' }),
)

export type ArtifactsUrl = v.InferOutput<typeof ArtifactsUrlSchema>

export const TestArtifactsUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'TestArtifactsUrl' }),
)

export type TestArtifactsUrl = v.InferOutput<typeof TestArtifactsUrlSchema>

export const TestConfigUrlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'TestConfigUrl' }),
)

export type TestConfigUrl = v.InferOutput<typeof TestConfigUrlSchema>

export const ScreenshotsSchema = v.pipe(
  v.record(v.string(), ThumbnailUrlSchema),
  v.metadata({ ref: 'Screenshots' }),
)

export type Screenshots = v.InferOutput<typeof ScreenshotsSchema>

export const ContextSchema = v.pipe(v.string(), v.metadata({ ref: 'Context' }))

export type Context = v.InferOutput<typeof ContextSchema>

export const StepSchema = v.pipe(
  v.pipe(
    v.object({
      stepName: v.intersect([
        StepNameSchema,
        v.pipe(v.any(), v.description(' The name of the execution step. ')),
      ]),
      startTime: v.intersect([
        StartTimeSchema,
        v.pipe(v.any(), v.description(' The start date and time of the execution step. ')),
      ]),
      status: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description(' The status of the execution step. ')),
      ]),
      endTime: v.intersect([
        EndTimeSchema,
        v.pipe(v.any(), v.description(' The end date and time of the execution step. ')),
      ]),
      logUrl: v.optional(
        v.intersect([
          LogUrlSchema,
          v.pipe(v.any(), v.description(' The URL to the logs for the execution step. ')),
        ]),
      ),
      artifactsUrl: v.optional(
        v.intersect([
          ArtifactsUrlSchema,
          v.pipe(v.any(), v.description(' The URL to the artifact for the execution step. ')),
        ]),
      ),
      testArtifactsUrl: v.optional(
        v.intersect([
          TestArtifactsUrlSchema,
          v.pipe(v.any(), v.description(' The URL to the test artifact for the execution step. ')),
        ]),
      ),
      testConfigUrl: v.optional(
        v.intersect([
          TestConfigUrlSchema,
          v.pipe(
            v.any(),
            v.description(' The URL to the test configuration for the execution step. '),
          ),
        ]),
      ),
      screenshots: v.optional(
        v.intersect([
          ScreenshotsSchema,
          v.pipe(
            v.any(),
            v.description(' The list of screenshot URLs for the execution step, if relevant. '),
          ),
        ]),
      ),
      statusReason: v.optional(
        v.intersect([
          StatusReasonSchema,
          v.pipe(v.any(), v.description(' The reason for the current step status. ')),
        ]),
      ),
      context: v.optional(
        v.intersect([
          ContextSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The context for the current step. Includes a build image if the step is build. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' Describes an execution step, for an execution job, for an Amplify app. '),
  ),
  v.metadata({ ref: 'Step' }),
)

export type Step = v.InferOutput<typeof StepSchema>

export const StepsSchema = v.pipe(v.array(StepSchema), v.metadata({ ref: 'Steps' }))

export type Steps = v.InferOutput<typeof StepsSchema>

export const JobSchema = v.pipe(
  v.pipe(
    v.object({
      summary: v.intersect([
        JobSummarySchema,
        v.pipe(
          v.any(),
          v.description(' Describes the summary for an execution job for an Amplify app. '),
        ),
      ]),
      steps: v.intersect([
        StepsSchema,
        v.pipe(
          v.any(),
          v.description(' The execution steps for an execution job, for an Amplify app. '),
        ),
      ]),
    }),
    v.description(' Describes an execution job for an Amplify app. '),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const GetJobResultSchema = v.pipe(
  v.object({ job: JobSchema }),
  v.metadata({ ref: 'GetJobResult' }),
)

export type GetJobResult = v.InferOutput<typeof GetJobResultSchema>

export const GetWebhookResultSchema = v.pipe(
  v.pipe(
    v.object({
      webhook: v.intersect([
        WebhookSchema,
        v.pipe(v.any(), v.description(' Describes the structure of a webhook. ')),
      ]),
    }),
    v.description(' The result structure for the get webhook request. '),
  ),
  v.metadata({ ref: 'GetWebhookResult' }),
)

export type GetWebhookResult = v.InferOutput<typeof GetWebhookResultSchema>

export const AppsSchema = v.pipe(v.array(AppSchema), v.metadata({ ref: 'Apps' }))

export type Apps = v.InferOutput<typeof AppsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAppsResultSchema = v.pipe(
  v.pipe(
    v.object({
      apps: v.intersect([AppsSchema, v.pipe(v.any(), v.description(' A list of Amplify apps. '))]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. Set to null to start listing apps from start. If non-null, the pagination token is returned in a result. Pass its value in here to list more projects. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The result structure for an Amplify app list request. '),
  ),
  v.metadata({ ref: 'ListAppsResult' }),
)

export type ListAppsResult = v.InferOutput<typeof ListAppsResultSchema>

export const ArtifactFileNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ArtifactFileName' }),
)

export type ArtifactFileName = v.InferOutput<typeof ArtifactFileNameSchema>

export const ArtifactSchema = v.pipe(
  v.pipe(
    v.object({
      artifactFileName: v.intersect([
        ArtifactFileNameSchema,
        v.pipe(v.any(), v.description(' The file name for the artifact. ')),
      ]),
      artifactId: v.intersect([
        ArtifactIdSchema,
        v.pipe(v.any(), v.description(' The unique ID for the artifact. ')),
      ]),
    }),
    v.description(' Describes an artifact. '),
  ),
  v.metadata({ ref: 'Artifact' }),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactsSchema = v.pipe(v.array(ArtifactSchema), v.metadata({ ref: 'Artifacts' }))

export type Artifacts = v.InferOutput<typeof ArtifactsSchema>

export const ListArtifactsResultSchema = v.pipe(
  v.pipe(
    v.object({
      artifacts: v.intersect([
        ArtifactsSchema,
        v.pipe(v.any(), v.description(' A list of artifacts. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The result structure for the list artifacts request. '),
  ),
  v.metadata({ ref: 'ListArtifactsResult' }),
)

export type ListArtifactsResult = v.InferOutput<typeof ListArtifactsResultSchema>

export const BackendEnvironmentsSchema = v.pipe(
  v.array(BackendEnvironmentSchema),
  v.metadata({ ref: 'BackendEnvironments' }),
)

export type BackendEnvironments = v.InferOutput<typeof BackendEnvironmentsSchema>

export const ListBackendEnvironmentsResultSchema = v.pipe(
  v.pipe(
    v.object({
      backendEnvironments: v.intersect([
        BackendEnvironmentsSchema,
        v.pipe(v.any(), v.description(' The list of backend environments for an Amplify app. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The result structure for the list backend environments result. '),
  ),
  v.metadata({ ref: 'ListBackendEnvironmentsResult' }),
)

export type ListBackendEnvironmentsResult = v.InferOutput<
  typeof ListBackendEnvironmentsResultSchema
>

export const BranchesSchema = v.pipe(
  v.pipe(v.array(BranchSchema), v.maxLength(255)),
  v.metadata({ ref: 'Branches' }),
)

export type Branches = v.InferOutput<typeof BranchesSchema>

export const ListBranchesResultSchema = v.pipe(
  v.pipe(
    v.object({
      branches: v.intersect([
        BranchesSchema,
        v.pipe(v.any(), v.description(' A list of branches for an Amplify app. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The result structure for the list branches request. '),
  ),
  v.metadata({ ref: 'ListBranchesResult' }),
)

export type ListBranchesResult = v.InferOutput<typeof ListBranchesResultSchema>

export const DomainAssociationsSchema = v.pipe(
  v.pipe(v.array(DomainAssociationSchema), v.maxLength(255)),
  v.metadata({ ref: 'DomainAssociations' }),
)

export type DomainAssociations = v.InferOutput<typeof DomainAssociationsSchema>

export const ListDomainAssociationsResultSchema = v.pipe(
  v.pipe(
    v.object({
      domainAssociations: v.intersect([
        DomainAssociationsSchema,
        v.pipe(v.any(), v.description(' A list of domain associations. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. If non-null, a pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The result structure for the list domain association request. '),
  ),
  v.metadata({ ref: 'ListDomainAssociationsResult' }),
)

export type ListDomainAssociationsResult = v.InferOutput<typeof ListDomainAssociationsResultSchema>

export const JobSummariesSchema = v.pipe(
  v.array(JobSummarySchema),
  v.metadata({ ref: 'JobSummaries' }),
)

export type JobSummaries = v.InferOutput<typeof JobSummariesSchema>

export const ListJobsResultSchema = v.pipe(
  v.pipe(
    v.object({
      jobSummaries: v.intersect([
        JobSummariesSchema,
        v.pipe(v.any(), v.description(' The result structure for the list job result request. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. If non-null the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The maximum number of records to list in a single response. '),
  ),
  v.metadata({ ref: 'ListJobsResult' }),
)

export type ListJobsResult = v.InferOutput<typeof ListJobsResultSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tags: v.intersect([
          TagMapSchema,
          v.pipe(
            v.any(),
            v.description(' A list of tags for the specified The Amazon Resource Name (ARN). '),
          ),
        ]),
      }),
    ),
    v.description(' The response for the list tags for resource request. '),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const WebhooksSchema = v.pipe(v.array(WebhookSchema), v.metadata({ ref: 'Webhooks' }))

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const ListWebhooksResultSchema = v.pipe(
  v.pipe(
    v.object({
      webhooks: v.intersect([
        WebhooksSchema,
        v.pipe(v.any(), v.description(' A list of webhooks. ')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A pagination token. If non-null, the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The result structure for the list webhooks request. '),
  ),
  v.metadata({ ref: 'ListWebhooksResult' }),
)

export type ListWebhooksResult = v.InferOutput<typeof ListWebhooksResultSchema>

export const StartDeploymentResultSchema = v.pipe(
  v.pipe(
    v.object({
      jobSummary: v.intersect([
        JobSummarySchema,
        v.pipe(v.any(), v.description(' The summary for the job. ')),
      ]),
    }),
    v.description(' The result structure for the start a deployment request. '),
  ),
  v.metadata({ ref: 'StartDeploymentResult' }),
)

export type StartDeploymentResult = v.InferOutput<typeof StartDeploymentResultSchema>

export const StartJobResultSchema = v.pipe(
  v.pipe(
    v.object({
      jobSummary: v.intersect([
        JobSummarySchema,
        v.pipe(v.any(), v.description(' The summary for the job. ')),
      ]),
    }),
    v.description(' The result structure for the run job request. '),
  ),
  v.metadata({ ref: 'StartJobResult' }),
)

export type StartJobResult = v.InferOutput<typeof StartJobResultSchema>

export const StopJobResultSchema = v.pipe(
  v.pipe(
    v.object({
      jobSummary: v.intersect([
        JobSummarySchema,
        v.pipe(v.any(), v.description(' The summary for the job. ')),
      ]),
    }),
    v.description(' The result structure for the stop job request. '),
  ),
  v.metadata({ ref: 'StopJobResult' }),
)

export type StopJobResult = v.InferOutput<typeof StopJobResultSchema>

export const TagResourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description(' The response for the tag resource request. ')),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description(' The response for the untag resource request. ')),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAppResultSchema = v.pipe(
  v.pipe(
    v.object({
      app: v.intersect([
        AppSchema,
        v.pipe(v.any(), v.description(' Represents the updated Amplify app. ')),
      ]),
    }),
    v.description(' The result structure for an Amplify app update request. '),
  ),
  v.metadata({ ref: 'UpdateAppResult' }),
)

export type UpdateAppResult = v.InferOutput<typeof UpdateAppResultSchema>

export const UpdateBranchResultSchema = v.pipe(
  v.pipe(
    v.object({
      branch: v.intersect([
        BranchSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The branch for an Amplify app, which maps to a third-party repository branch. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for the update branch request. '),
  ),
  v.metadata({ ref: 'UpdateBranchResult' }),
)

export type UpdateBranchResult = v.InferOutput<typeof UpdateBranchResultSchema>

export const UpdateDomainAssociationResultSchema = v.pipe(
  v.pipe(
    v.object({
      domainAssociation: v.intersect([
        DomainAssociationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes a domain association, which associates a custom domain with an Amplify app. ',
          ),
        ),
      ]),
    }),
    v.description(' The result structure for the update domain association request. '),
  ),
  v.metadata({ ref: 'UpdateDomainAssociationResult' }),
)

export type UpdateDomainAssociationResult = v.InferOutput<
  typeof UpdateDomainAssociationResultSchema
>

export const UpdateWebhookResultSchema = v.pipe(
  v.pipe(
    v.object({
      webhook: v.intersect([
        WebhookSchema,
        v.pipe(
          v.any(),
          v.description(' Describes a webhook that connects repository events to an Amplify app. '),
        ),
      ]),
    }),
    v.description(' The result structure for the update webhook request. '),
  ),
  v.metadata({ ref: 'UpdateWebhookResult' }),
)

export type UpdateWebhookResult = v.InferOutput<typeof UpdateWebhookResultSchema>

export const AccessTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'AccessToken' }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const OauthTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
  v.metadata({ ref: 'OauthToken' }),
)

export type OauthToken = v.InferOutput<typeof OauthTokenSchema>

export const CreateAppRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description(' The name for an Amplify app. ')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description(' The description for an Amplify app. ')),
        ]),
      ),
      repository: v.optional(
        v.intersect([
          RepositorySchema,
          v.pipe(v.any(), v.description(' The repository for an Amplify app. ')),
        ]),
      ),
      platform: v.optional(
        v.intersect([
          PlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
            ),
          ),
        ]),
      ),
      iamServiceRoleArn: v.optional(
        v.intersect([
          ServiceRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
            ),
          ),
        ]),
      ),
      oauthToken: v.optional(
        v.intersect([
          OauthTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        ]),
      ),
      accessToken: v.optional(
        v.intersect([
          AccessTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        ]),
      ),
      environmentVariables: v.optional(
        v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(v.any(), v.description(' The environment variables map for an Amplify app. ')),
        ]),
      ),
      enableBranchAutoBuild: v.optional(
        v.intersect([
          EnableBranchAutoBuildSchema,
          v.pipe(
            v.any(),
            v.description(' Enables the auto building of branches for an Amplify app. '),
          ),
        ]),
      ),
      enableBranchAutoDeletion: v.optional(
        v.intersect([
          EnableBranchAutoDeletionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
            ),
          ),
        ]),
      ),
      enableBasicAuth: v.optional(
        v.intersect([
          EnableBasicAuthSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
            ),
          ),
        ]),
      ),
      basicAuthCredentials: v.optional(
        v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
      ),
      customRules: v.optional(
        v.intersect([
          CustomRulesSchema,
          v.pipe(
            v.any(),
            v.description(' The custom rewrite and redirect rules for an Amplify app. '),
          ),
        ]),
      ),
      tags: v.optional(
        v.intersect([
          TagMapSchema,
          v.pipe(v.any(), v.description(' The tag for an Amplify app. ')),
        ]),
      ),
      buildSpec: v.optional(
        v.intersect([
          BuildSpecSchema,
          v.pipe(
            v.any(),
            v.description(' The build specification (build spec) for an Amplify app. '),
          ),
        ]),
      ),
      customHeaders: v.optional(
        v.intersect([
          CustomHeadersSchema,
          v.pipe(v.any(), v.description('The custom HTTP headers for an Amplify app.')),
        ]),
      ),
      enableAutoBranchCreation: v.optional(
        v.intersect([
          EnableAutoBranchCreationSchema,
          v.pipe(v.any(), v.description(' Enables automated branch creation for an Amplify app. ')),
        ]),
      ),
      autoBranchCreationPatterns: v.optional(
        v.intersect([
          AutoBranchCreationPatternsSchema,
          v.pipe(
            v.any(),
            v.description(' The automated branch creation glob patterns for an Amplify app. '),
          ),
        ]),
      ),
      autoBranchCreationConfig: v.optional(
        v.intersect([
          AutoBranchCreationConfigSchema,
          v.pipe(
            v.any(),
            v.description(' The automated branch creation configuration for an Amplify app. '),
          ),
        ]),
      ),
    }),
    v.description(' The request structure used to create apps in Amplify. '),
  ),
  v.metadata({ ref: 'CreateAppRequest' }),
)

export type CreateAppRequest = v.InferOutput<typeof CreateAppRequestSchema>

export const CreateBackendEnvironmentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      environmentName: v.intersect([
        EnvironmentNameSchema,
        v.pipe(v.any(), v.description(' The name for the backend environment. ')),
      ]),
      stackName: v.optional(
        v.intersect([
          StackNameSchema,
          v.pipe(
            v.any(),
            v.description(' The AWS CloudFormation stack name of a backend environment. '),
          ),
        ]),
      ),
      deploymentArtifacts: v.optional(
        v.intersect([
          DeploymentArtifactsSchema,
          v.pipe(v.any(), v.description(' The name of deployment artifacts. ')),
        ]),
      ),
    }),
    v.description(' The request structure for the backend environment create request. '),
  ),
  v.metadata({ ref: 'CreateBackendEnvironmentRequest' }),
)

export type CreateBackendEnvironmentRequest = v.InferOutput<
  typeof CreateBackendEnvironmentRequestSchema
>

export const CreateBranchRequestSchema = v.pipe(
  v.pipe(
    v.object({
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description(' The name for the branch. ')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description(' The description for the branch. ')),
        ]),
      ),
      stage: v.optional(
        v.intersect([
          StageSchema,
          v.pipe(v.any(), v.description(' Describes the current stage for the branch. ')),
        ]),
      ),
      framework: v.optional(
        v.intersect([
          FrameworkSchema,
          v.pipe(v.any(), v.description(' The framework for the branch. ')),
        ]),
      ),
      enableNotification: v.optional(
        v.intersect([
          EnableNotificationSchema,
          v.pipe(v.any(), v.description(' Enables notifications for the branch. ')),
        ]),
      ),
      enableAutoBuild: v.optional(
        v.intersect([
          EnableAutoBuildSchema,
          v.pipe(v.any(), v.description(' Enables auto building for the branch. ')),
        ]),
      ),
      environmentVariables: v.optional(
        v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(v.any(), v.description(' The environment variables for the branch. ')),
        ]),
      ),
      basicAuthCredentials: v.optional(
        v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
      ),
      enableBasicAuth: v.optional(
        v.intersect([
          EnableBasicAuthSchema,
          v.pipe(v.any(), v.description(' Enables basic authorization for the branch. ')),
        ]),
      ),
      enablePerformanceMode: v.optional(
        v.intersect([
          EnablePerformanceModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
            ),
          ),
        ]),
      ),
      tags: v.optional(
        v.intersect([TagMapSchema, v.pipe(v.any(), v.description(' The tag for the branch. '))]),
      ),
      buildSpec: v.optional(
        v.intersect([
          BuildSpecSchema,
          v.pipe(v.any(), v.description(' The build specification (build spec) for the branch. ')),
        ]),
      ),
      ttl: v.optional(
        v.intersect([
          TTLSchema,
          v.pipe(
            v.any(),
            v.description(' The content Time To Live (TTL) for the website in seconds. '),
          ),
        ]),
      ),
      displayName: v.optional(
        v.intersect([
          DisplayNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The display name for a branch. This is used as the default domain prefix. ',
            ),
          ),
        ]),
      ),
      enablePullRequestPreview: v.optional(
        v.intersect([
          EnablePullRequestPreviewSchema,
          v.pipe(v.any(), v.description(' Enables pull request previews for this branch. ')),
        ]),
      ),
      pullRequestEnvironmentName: v.optional(
        v.intersect([
          PullRequestEnvironmentNameSchema,
          v.pipe(v.any(), v.description(' The Amplify environment name for the pull request. ')),
        ]),
      ),
      backendEnvironmentArn: v.optional(
        v.intersect([
          BackendEnvironmentArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The request structure for the create branch request. '),
  ),
  v.metadata({ ref: 'CreateBranchRequest' }),
)

export type CreateBranchRequest = v.InferOutput<typeof CreateBranchRequestSchema>

export const FileMapSchema = v.pipe(
  v.record(v.string(), MD5HashSchema),
  v.metadata({ ref: 'FileMap' }),
)

export type FileMap = v.InferOutput<typeof FileMapSchema>

export const CreateDeploymentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fileMap: v.intersect([
          FileMapSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The request structure for the create a new deployment request. '),
  ),
  v.metadata({ ref: 'CreateDeploymentRequest' }),
)

export type CreateDeploymentRequest = v.InferOutput<typeof CreateDeploymentRequestSchema>

export const SubDomainSettingsSchema = v.pipe(
  v.pipe(v.array(SubDomainSettingSchema), v.maxLength(500)),
  v.metadata({ ref: 'SubDomainSettings' }),
)

export type SubDomainSettings = v.InferOutput<typeof SubDomainSettingsSchema>

export const CreateDomainAssociationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The domain name for the domain association. ')),
      ]),
      enableAutoSubDomain: v.optional(
        v.intersect([
          EnableAutoSubDomainSchema,
          v.pipe(
            v.any(),
            v.description(' Enables the automated creation of subdomains for branches. '),
          ),
        ]),
      ),
      subDomainSettings: v.intersect([
        SubDomainSettingsSchema,
        v.pipe(v.any(), v.description(' The setting for the subdomain. ')),
      ]),
      autoSubDomainCreationPatterns: v.optional(
        v.intersect([
          AutoSubDomainCreationPatternsSchema,
          v.pipe(
            v.any(),
            v.description(' Sets the branch patterns for automatic subdomain creation. '),
          ),
        ]),
      ),
      autoSubDomainIAMRole: v.optional(
        v.intersect([
          AutoSubDomainIAMRoleSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(' The request structure for the create domain association request. '),
  ),
  v.metadata({ ref: 'CreateDomainAssociationRequest' }),
)

export type CreateDomainAssociationRequest = v.InferOutput<
  typeof CreateDomainAssociationRequestSchema
>

export const CreateWebhookRequestSchema = v.pipe(
  v.pipe(
    v.object({
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description(' The name for a branch that is part of an Amplify app. ')),
      ]),
      description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description(' The description for a webhook. ')),
        ]),
      ),
    }),
    v.description(' The request structure for the create webhook request. '),
  ),
  v.metadata({ ref: 'CreateWebhookRequest' }),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const DeleteAppRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' Describes the request structure for the delete app request. '),
  ),
  v.metadata({ ref: 'DeleteAppRequest' }),
)

export type DeleteAppRequest = v.InferOutput<typeof DeleteAppRequestSchema>

export const DeleteBackendEnvironmentRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the delete backend environment request. '),
  ),
  v.metadata({ ref: 'DeleteBackendEnvironmentRequest' }),
)

export type DeleteBackendEnvironmentRequest = v.InferOutput<
  typeof DeleteBackendEnvironmentRequestSchema
>

export const DeleteBranchRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the delete branch request. '),
  ),
  v.metadata({ ref: 'DeleteBranchRequest' }),
)

export type DeleteBranchRequest = v.InferOutput<typeof DeleteBranchRequestSchema>

export const DeleteDomainAssociationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the delete domain association request. '),
  ),
  v.metadata({ ref: 'DeleteDomainAssociationRequest' }),
)

export type DeleteDomainAssociationRequest = v.InferOutput<
  typeof DeleteDomainAssociationRequestSchema
>

export const DeleteJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the delete job request. '),
  ),
  v.metadata({ ref: 'DeleteJobRequest' }),
)

export type DeleteJobRequest = v.InferOutput<typeof DeleteJobRequestSchema>

export const DeleteWebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the delete webhook request. '),
  ),
  v.metadata({ ref: 'DeleteWebhookRequest' }),
)

export type DeleteWebhookRequest = v.InferOutput<typeof DeleteWebhookRequestSchema>

export const EnvKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'EnvKey' }),
)

export type EnvKey = v.InferOutput<typeof EnvKeySchema>

export const FileNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'FileName' }),
)

export type FileName = v.InferOutput<typeof FileNameSchema>

export const GenerateAccessLogsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      startTime: v.optional(
        v.intersect([
          StartTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
            ),
          ),
        ]),
      ),
      endTime: v.optional(
        v.intersect([
          EndTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
            ),
          ),
        ]),
      ),
      domainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' The name of the domain. ')),
      ]),
    }),
    v.description(' The request structure for the generate access logs request. '),
  ),
  v.metadata({ ref: 'GenerateAccessLogsRequest' }),
)

export type GenerateAccessLogsRequest = v.InferOutput<typeof GenerateAccessLogsRequestSchema>

export const GetAppRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the get app request. '),
  ),
  v.metadata({ ref: 'GetAppRequest' }),
)

export type GetAppRequest = v.InferOutput<typeof GetAppRequestSchema>

export const GetArtifactUrlRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' Returns the request structure for the get artifact request. '),
  ),
  v.metadata({ ref: 'GetArtifactUrlRequest' }),
)

export type GetArtifactUrlRequest = v.InferOutput<typeof GetArtifactUrlRequestSchema>

export const GetBackendEnvironmentRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the get backend environment request. '),
  ),
  v.metadata({ ref: 'GetBackendEnvironmentRequest' }),
)

export type GetBackendEnvironmentRequest = v.InferOutput<typeof GetBackendEnvironmentRequestSchema>

export const GetBranchRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the get branch request. '),
  ),
  v.metadata({ ref: 'GetBranchRequest' }),
)

export type GetBranchRequest = v.InferOutput<typeof GetBranchRequestSchema>

export const GetDomainAssociationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the get domain association request. '),
  ),
  v.metadata({ ref: 'GetDomainAssociationRequest' }),
)

export type GetDomainAssociationRequest = v.InferOutput<typeof GetDomainAssociationRequestSchema>

export const GetJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the get job request. '),
  ),
  v.metadata({ ref: 'GetJobRequest' }),
)

export type GetJobRequest = v.InferOutput<typeof GetJobRequestSchema>

export const GetWebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the get webhook request. '),
  ),
  v.metadata({ ref: 'GetWebhookRequest' }),
)

export type GetWebhookRequest = v.InferOutput<typeof GetWebhookRequestSchema>

export const JobReasonSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
  v.metadata({ ref: 'JobReason' }),
)

export type JobReason = v.InferOutput<typeof JobReasonSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAppsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the list apps request. '),
  ),
  v.metadata({ ref: 'ListAppsRequest' }),
)

export type ListAppsRequest = v.InferOutput<typeof ListAppsRequestSchema>

export const ListArtifactsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' Describes the request structure for the list artifacts request. '),
  ),
  v.metadata({ ref: 'ListArtifactsRequest' }),
)

export type ListArtifactsRequest = v.InferOutput<typeof ListArtifactsRequestSchema>

export const ListBackendEnvironmentsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the list backend environments request. '),
  ),
  v.metadata({ ref: 'ListBackendEnvironmentsRequest' }),
)

export type ListBackendEnvironmentsRequest = v.InferOutput<
  typeof ListBackendEnvironmentsRequestSchema
>

export const ListBranchesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the list branches request. '),
  ),
  v.metadata({ ref: 'ListBranchesRequest' }),
)

export type ListBranchesRequest = v.InferOutput<typeof ListBranchesRequestSchema>

export const ListDomainAssociationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the list domain associations request. '),
  ),
  v.metadata({ ref: 'ListDomainAssociationsRequest' }),
)

export type ListDomainAssociationsRequest = v.InferOutput<
  typeof ListDomainAssociationsRequestSchema
>

export const ListJobsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the list jobs request. '),
  ),
  v.metadata({ ref: 'ListJobsRequest' }),
)

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws:amplify:.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure to use to list tags for a resource. '),
  ),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWebhooksRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the list webhooks request. '),
  ),
  v.metadata({ ref: 'ListWebhooksRequest' }),
)

export type ListWebhooksRequest = v.InferOutput<typeof ListWebhooksRequestSchema>

export const SourceUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(3000)),
  v.metadata({ ref: 'SourceUrl' }),
)

export type SourceUrl = v.InferOutput<typeof SourceUrlSchema>

export const StartDeploymentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jobId: v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The job ID for this deployment, generated by the create deployment request. ',
            ),
          ),
        ]),
        sourceUrl: v.intersect([
          SourceUrlSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The request structure for the start a deployment request. '),
  ),
  v.metadata({ ref: 'StartDeploymentRequest' }),
)

export type StartDeploymentRequest = v.InferOutput<typeof StartDeploymentRequestSchema>

export const StartJobRequestSchema = v.pipe(
  v.pipe(
    v.object({
      jobId: v.optional(
        v.intersect([
          JobIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
            ),
          ),
        ]),
      ),
      jobType: v.intersect([
        JobTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
          ),
        ),
      ]),
      jobReason: v.optional(
        v.intersect([
          JobReasonSchema,
          v.pipe(v.any(), v.description(' A descriptive reason for starting this job. ')),
        ]),
      ),
      commitId: v.optional(
        v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(' The commit ID from a third-party repository provider for the job. '),
          ),
        ]),
      ),
      commitMessage: v.optional(
        v.intersect([
          CommitMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The commit message from a third-party repository provider for the job. ',
            ),
          ),
        ]),
      ),
      commitTime: v.optional(
        v.intersect([
          CommitTimeSchema,
          v.pipe(v.any(), v.description(' The commit date and time for the job. ')),
        ]),
      ),
    }),
    v.description(' The request structure for the start job request. '),
  ),
  v.metadata({ ref: 'StartJobRequest' }),
)

export type StartJobRequest = v.InferOutput<typeof StartJobRequestSchema>

export const StopJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the stop job request. '),
  ),
  v.metadata({ ref: 'StopJobRequest' }),
)

export type StopJobRequest = v.InferOutput<typeof StopJobRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description(' The tags used to tag the resource. ')),
      ]),
    }),
    v.description(' The request structure to tag a resource with a tag key and value. '),
  ),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const ThumbnailNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ThumbnailName' }),
)

export type ThumbnailName = v.InferOutput<typeof ThumbnailNameSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The request structure for the untag resource request. '),
  ),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAppRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description(' The name for an Amplify app. ')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description(' The description for an Amplify app. ')),
        ]),
        platform: v.intersect([
          PlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
            ),
          ),
        ]),
        iamServiceRoleArn: v.intersect([
          ServiceRoleArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
            ),
          ),
        ]),
        environmentVariables: v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(v.any(), v.description(' The environment variables for an Amplify app. ')),
        ]),
        enableBranchAutoBuild: v.intersect([
          EnableAutoBuildSchema,
          v.pipe(v.any(), v.description(' Enables branch auto-building for an Amplify app. ')),
        ]),
        enableBranchAutoDeletion: v.intersect([
          EnableBranchAutoDeletionSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
            ),
          ),
        ]),
        enableBasicAuth: v.intersect([
          EnableBasicAuthSchema,
          v.pipe(v.any(), v.description(' Enables basic authorization for an Amplify app. ')),
        ]),
        basicAuthCredentials: v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
        customRules: v.intersect([
          CustomRulesSchema,
          v.pipe(
            v.any(),
            v.description(' The custom redirect and rewrite rules for an Amplify app. '),
          ),
        ]),
        buildSpec: v.intersect([
          BuildSpecSchema,
          v.pipe(
            v.any(),
            v.description(' The build specification (build spec) for an Amplify app. '),
          ),
        ]),
        customHeaders: v.intersect([
          CustomHeadersSchema,
          v.pipe(v.any(), v.description('The custom HTTP headers for an Amplify app.')),
        ]),
        enableAutoBranchCreation: v.intersect([
          EnableAutoBranchCreationSchema,
          v.pipe(v.any(), v.description(' Enables automated branch creation for an Amplify app. ')),
        ]),
        autoBranchCreationPatterns: v.intersect([
          AutoBranchCreationPatternsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Describes the automated branch creation glob patterns for an Amplify app. ',
            ),
          ),
        ]),
        autoBranchCreationConfig: v.intersect([
          AutoBranchCreationConfigSchema,
          v.pipe(
            v.any(),
            v.description(' The automated branch creation configuration for an Amplify app. '),
          ),
        ]),
        repository: v.intersect([
          RepositorySchema,
          v.pipe(v.any(), v.description(' The name of the repository for an Amplify app ')),
        ]),
        oauthToken: v.intersect([
          OauthTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        ]),
        accessToken: v.intersect([
          AccessTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The request structure for the update app request. '),
  ),
  v.metadata({ ref: 'UpdateAppRequest' }),
)

export type UpdateAppRequest = v.InferOutput<typeof UpdateAppRequestSchema>

export const UpdateBranchRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description(' The description for the branch. ')),
        ]),
        framework: v.intersect([
          FrameworkSchema,
          v.pipe(v.any(), v.description(' The framework for the branch. ')),
        ]),
        stage: v.intersect([
          StageSchema,
          v.pipe(v.any(), v.description(' Describes the current stage for the branch. ')),
        ]),
        enableNotification: v.intersect([
          EnableNotificationSchema,
          v.pipe(v.any(), v.description(' Enables notifications for the branch. ')),
        ]),
        enableAutoBuild: v.intersect([
          EnableAutoBuildSchema,
          v.pipe(v.any(), v.description(' Enables auto building for the branch. ')),
        ]),
        environmentVariables: v.intersect([
          EnvironmentVariablesSchema,
          v.pipe(v.any(), v.description(' The environment variables for the branch. ')),
        ]),
        basicAuthCredentials: v.intersect([
          BasicAuthCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ]),
        enableBasicAuth: v.intersect([
          EnableBasicAuthSchema,
          v.pipe(v.any(), v.description(' Enables basic authorization for the branch. ')),
        ]),
        enablePerformanceMode: v.intersect([
          EnablePerformanceModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
            ),
          ),
        ]),
        buildSpec: v.intersect([
          BuildSpecSchema,
          v.pipe(v.any(), v.description(' The build specification (build spec) for the branch. ')),
        ]),
        ttl: v.intersect([
          TTLSchema,
          v.pipe(
            v.any(),
            v.description(' The content Time to Live (TTL) for the website in seconds. '),
          ),
        ]),
        displayName: v.intersect([
          DisplayNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The display name for a branch. This is used as the default domain prefix. ',
            ),
          ),
        ]),
        enablePullRequestPreview: v.intersect([
          EnablePullRequestPreviewSchema,
          v.pipe(v.any(), v.description(' Enables pull request previews for this branch. ')),
        ]),
        pullRequestEnvironmentName: v.intersect([
          PullRequestEnvironmentNameSchema,
          v.pipe(v.any(), v.description(' The Amplify environment name for the pull request. ')),
        ]),
        backendEnvironmentArn: v.intersect([
          BackendEnvironmentArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The request structure for the update branch request. '),
  ),
  v.metadata({ ref: 'UpdateBranchRequest' }),
)

export type UpdateBranchRequest = v.InferOutput<typeof UpdateBranchRequestSchema>

export const UpdateDomainAssociationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableAutoSubDomain: v.intersect([
          EnableAutoSubDomainSchema,
          v.pipe(
            v.any(),
            v.description(' Enables the automated creation of subdomains for branches. '),
          ),
        ]),
        subDomainSettings: v.intersect([
          SubDomainSettingsSchema,
          v.pipe(v.any(), v.description(' Describes the settings for the subdomain. ')),
        ]),
        autoSubDomainCreationPatterns: v.intersect([
          AutoSubDomainCreationPatternsSchema,
          v.pipe(
            v.any(),
            v.description(' Sets the branch patterns for automatic subdomain creation. '),
          ),
        ]),
        autoSubDomainIAMRole: v.intersect([
          AutoSubDomainIAMRoleSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' The request structure for the update domain association request. '),
  ),
  v.metadata({ ref: 'UpdateDomainAssociationRequest' }),
)

export type UpdateDomainAssociationRequest = v.InferOutput<
  typeof UpdateDomainAssociationRequestSchema
>

export const UpdateWebhookRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branchName: v.intersect([
          BranchNameSchema,
          v.pipe(v.any(), v.description(' The name for a branch that is part of an Amplify app. ')),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description(' The description for a webhook. ')),
        ]),
      }),
    ),
    v.description(' The request structure for the update webhook request. '),
  ),
  v.metadata({ ref: 'UpdateWebhookRequest' }),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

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
