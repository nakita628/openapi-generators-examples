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

export const AppIdSchema = Type.String({
  ref: 'AppId',
  pattern: 'd[a-z0-9]+',
  minLength: 1,
  maxLength: 20,
})

export type AppId = Static<typeof AppIdSchema>

export const AppArnSchema = Type.String({ ref: 'AppArn', maxLength: 1000 })

export type AppArn = Static<typeof AppArnSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export type Name = Static<typeof NameSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '\\(\\?s\\).*',
  maxLength: 1000,
})

export type Description = Static<typeof DescriptionSchema>

export const RepositorySchema = Type.String({
  ref: 'Repository',
  pattern: '\\(\\?s\\).*',
  maxLength: 1000,
})

export type Repository = Static<typeof RepositorySchema>

export const PlatformSchema = Type.Union(
  [Type.Literal('WEB'), Type.Literal('WEB_DYNAMIC'), Type.Literal('WEB_COMPUTE')],
  { ref: 'Platform' },
)

export type Platform = Static<typeof PlatformSchema>

export const CreateTimeSchema = Type.String({ ref: 'CreateTime', format: 'date-time' })

export type CreateTime = Static<typeof CreateTimeSchema>

export const UpdateTimeSchema = Type.String({ ref: 'UpdateTime', format: 'date-time' })

export type UpdateTime = Static<typeof UpdateTimeSchema>

export const ServiceRoleArnSchema = Type.String({
  ref: 'ServiceRoleArn',
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 1000,
})

export type ServiceRoleArn = Static<typeof ServiceRoleArnSchema>

export const EnvValueSchema = Type.String({
  ref: 'EnvValue',
  pattern: '\\(\\?s\\).*',
  maxLength: 5500,
})

export type EnvValue = Static<typeof EnvValueSchema>

export const EnvironmentVariablesSchema = Type.Record(Type.String(), EnvValueSchema, {
  ref: 'EnvironmentVariables',
})

export type EnvironmentVariables = Static<typeof EnvironmentVariablesSchema>

export const DefaultDomainSchema = Type.String({
  ref: 'DefaultDomain',
  minLength: 1,
  maxLength: 1000,
})

export type DefaultDomain = Static<typeof DefaultDomainSchema>

export const EnableBranchAutoBuildSchema = Type.Boolean({ ref: 'EnableBranchAutoBuild' })

export type EnableBranchAutoBuild = Static<typeof EnableBranchAutoBuildSchema>

export const EnableBranchAutoDeletionSchema = Type.Boolean({ ref: 'EnableBranchAutoDeletion' })

export type EnableBranchAutoDeletion = Static<typeof EnableBranchAutoDeletionSchema>

export const EnableBasicAuthSchema = Type.Boolean({ ref: 'EnableBasicAuth' })

export type EnableBasicAuth = Static<typeof EnableBasicAuthSchema>

export const BasicAuthCredentialsSchema = Type.String({
  ref: 'BasicAuthCredentials',
  pattern: '\\(\\?s\\).*',
  maxLength: 2000,
})

export type BasicAuthCredentials = Static<typeof BasicAuthCredentialsSchema>

export const SourceSchema = Type.String({
  ref: 'Source',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 2048,
})

export type Source = Static<typeof SourceSchema>

export const TargetSchema = Type.String({
  ref: 'Target',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 2048,
})

export type Target = Static<typeof TargetSchema>

export const StatusSchema = Type.String({
  ref: 'Status',
  pattern: '.{3,7}',
  minLength: 3,
  maxLength: 7,
})

export type Status = Static<typeof StatusSchema>

export const ConditionSchema = Type.String({
  ref: 'Condition',
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 2048,
})

export type Condition = Static<typeof ConditionSchema>

export const CustomRuleSchema = Type.Object(
  {
    source: Type.Intersect([
      SourceSchema,
      Type.Any({ description: ' The source pattern for a URL rewrite or redirect rule. ' }),
    ]),
    target: Type.Intersect([
      TargetSchema,
      Type.Any({ description: ' The target pattern for a URL rewrite or redirect rule. ' }),
    ]),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            '<p> The status code for a URL rewrite or redirect rule. </p> <dl> <dt>200</dt> <dd> <p>Represents a 200 rewrite rule.</p> </dd> <dt>301</dt> <dd> <p>Represents a 301 (moved pemanently) redirect rule. This and all future requests should be directed to the target URL. </p> </dd> <dt>302</dt> <dd> <p>Represents a 302 temporary redirect rule.</p> </dd> <dt>404</dt> <dd> <p>Represents a 404 redirect rule.</p> </dd> <dt>404-200</dt> <dd> <p>Represents a 404 rewrite rule.</p> </dd> </dl>',
        }),
      ]),
    ),
    condition: Type.Optional(
      Type.Intersect([
        ConditionSchema,
        Type.Any({
          description:
            ' The condition for a URL rewrite or redirect rule, such as a country code. ',
        }),
      ]),
    ),
  },
  { ref: 'CustomRule', description: ' Describes a custom rewrite or redirect rule. ' },
)

export type CustomRule = Static<typeof CustomRuleSchema>

export const CustomRulesSchema = Type.Array(CustomRuleSchema, { ref: 'CustomRules' })

export type CustomRules = Static<typeof CustomRulesSchema>

export const LastDeployTimeSchema = Type.String({ ref: 'LastDeployTime', format: 'date-time' })

export type LastDeployTime = Static<typeof LastDeployTimeSchema>

export const ThumbnailUrlSchema = Type.String({
  ref: 'ThumbnailUrl',
  minLength: 1,
  maxLength: 2000,
})

export type ThumbnailUrl = Static<typeof ThumbnailUrlSchema>

export const BranchNameSchema = Type.String({
  ref: 'BranchName',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export type BranchName = Static<typeof BranchNameSchema>

export const ProductionBranchSchema = Type.Object(
  {
    lastDeployTime: Type.Optional(
      Type.Intersect([
        LastDeployTimeSchema,
        Type.Any({ description: ' The last deploy time of the production branch. ' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: ' The status of the production branch. ' }),
      ]),
    ),
    thumbnailUrl: Type.Optional(
      Type.Intersect([
        ThumbnailUrlSchema,
        Type.Any({ description: ' The thumbnail URL for the production branch. ' }),
      ]),
    ),
    branchName: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: ' The branch name for the production branch. ' }),
      ]),
    ),
  },
  {
    ref: 'ProductionBranch',
    description: ' Describes the information about a production branch for an Amplify app. ',
  },
)

export type ProductionBranch = Static<typeof ProductionBranchSchema>

export const BuildSpecSchema = Type.String({
  ref: 'BuildSpec',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 25000,
  description: ' The build specification (build spec) file for an Amplify app build. ',
})

export type BuildSpec = Static<typeof BuildSpecSchema>

export const CustomHeadersSchema = Type.String({
  ref: 'CustomHeaders',
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 25000,
})

export type CustomHeaders = Static<typeof CustomHeadersSchema>

export const EnableAutoBranchCreationSchema = Type.Boolean({ ref: 'EnableAutoBranchCreation' })

export type EnableAutoBranchCreation = Static<typeof EnableAutoBranchCreationSchema>

export const AutoBranchCreationPatternSchema = Type.String({
  ref: 'AutoBranchCreationPattern',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 2048,
})

export type AutoBranchCreationPattern = Static<typeof AutoBranchCreationPatternSchema>

export const AutoBranchCreationPatternsSchema = Type.Array(AutoBranchCreationPatternSchema, {
  ref: 'AutoBranchCreationPatterns',
})

export type AutoBranchCreationPatterns = Static<typeof AutoBranchCreationPatternsSchema>

export const StageSchema = Type.Union(
  [
    Type.Literal('PRODUCTION'),
    Type.Literal('BETA'),
    Type.Literal('DEVELOPMENT'),
    Type.Literal('EXPERIMENTAL'),
    Type.Literal('PULL_REQUEST'),
  ],
  { ref: 'Stage' },
)

export type Stage = Static<typeof StageSchema>

export const FrameworkSchema = Type.String({
  ref: 'Framework',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type Framework = Static<typeof FrameworkSchema>

export const EnableAutoBuildSchema = Type.Boolean({ ref: 'EnableAutoBuild' })

export type EnableAutoBuild = Static<typeof EnableAutoBuildSchema>

export const EnablePerformanceModeSchema = Type.Boolean({ ref: 'EnablePerformanceMode' })

export type EnablePerformanceMode = Static<typeof EnablePerformanceModeSchema>

export const EnablePullRequestPreviewSchema = Type.Boolean({ ref: 'EnablePullRequestPreview' })

export type EnablePullRequestPreview = Static<typeof EnablePullRequestPreviewSchema>

export const PullRequestEnvironmentNameSchema = Type.String({
  ref: 'PullRequestEnvironmentName',
  pattern: '\\(\\?s\\).*',
  maxLength: 20,
})

export type PullRequestEnvironmentName = Static<typeof PullRequestEnvironmentNameSchema>

export const AutoBranchCreationConfigSchema = Type.Object(
  {
    stage: Type.Optional(
      Type.Intersect([
        StageSchema,
        Type.Any({ description: ' Describes the current stage for the autocreated branch. ' }),
      ]),
    ),
    framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({ description: ' The framework for the autocreated branch. ' }),
      ]),
    ),
    enableAutoBuild: Type.Optional(
      Type.Intersect([
        EnableAutoBuildSchema,
        Type.Any({ description: ' Enables auto building for the autocreated branch. ' }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({ description: ' The environment variables for the autocreated branch. ' }),
      ]),
    ),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The basic authorization credentials for the autocreated branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    enableBasicAuth: Type.Optional(
      Type.Intersect([
        EnableBasicAuthSchema,
        Type.Any({ description: ' Enables basic authorization for the autocreated branch. ' }),
      ]),
    ),
    enablePerformanceMode: Type.Optional(
      Type.Intersect([
        EnablePerformanceModeSchema,
        Type.Any({
          description:
            '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
        }),
      ]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({
          description: ' The build specification (build spec) for the autocreated branch. ',
        }),
      ]),
    ),
    enablePullRequestPreview: Type.Optional(
      Type.Intersect([
        EnablePullRequestPreviewSchema,
        Type.Any({ description: ' Enables pull request previews for the autocreated branch. ' }),
      ]),
    ),
    pullRequestEnvironmentName: Type.Optional(
      Type.Intersect([
        PullRequestEnvironmentNameSchema,
        Type.Any({ description: ' The Amplify environment name for the pull request. ' }),
      ]),
    ),
  },
  {
    ref: 'AutoBranchCreationConfig',
    description: ' Describes the automated branch creation configuration. ',
  },
)

export type AutoBranchCreationConfig = Static<typeof AutoBranchCreationConfigSchema>

export const RepositoryCloneMethodSchema = Type.Union(
  [Type.Literal('SSH'), Type.Literal('TOKEN'), Type.Literal('SIGV4')],
  { ref: 'RepositoryCloneMethod' },
)

export type RepositoryCloneMethod = Static<typeof RepositoryCloneMethodSchema>

export const AppSchema = Type.Object(
  {
    appId: Type.Intersect([
      AppIdSchema,
      Type.Any({ description: ' The unique ID of the Amplify app. ' }),
    ]),
    appArn: Type.Intersect([
      AppArnSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) of the Amplify app. ' }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({ description: ' The name for the Amplify app. ' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: ' The tag for the Amplify app. ' })]),
    ),
    description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: ' The description for the Amplify app. ' }),
    ]),
    repository: Type.Intersect([
      RepositorySchema,
      Type.Any({ description: ' The Git repository for the Amplify app. ' }),
    ]),
    platform: Type.Intersect([
      PlatformSchema,
      Type.Any({
        description:
          " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
      }),
    ]),
    createTime: Type.Intersect([
      CreateTimeSchema,
      Type.Any({ description: ' Creates a date and time for the Amplify app. ' }),
    ]),
    updateTime: Type.Intersect([
      UpdateTimeSchema,
      Type.Any({ description: ' Updates the date and time for the Amplify app. ' }),
    ]),
    iamServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleArnSchema,
        Type.Any({
          description:
            ' The AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) of the Amplify app. ',
        }),
      ]),
    ),
    environmentVariables: Type.Intersect([
      EnvironmentVariablesSchema,
      Type.Any({ description: ' The environment variables for the Amplify app. ' }),
    ]),
    defaultDomain: Type.Intersect([
      DefaultDomainSchema,
      Type.Any({ description: ' The default domain for the Amplify app. ' }),
    ]),
    enableBranchAutoBuild: Type.Intersect([
      EnableBranchAutoBuildSchema,
      Type.Any({ description: ' Enables the auto-building of branches for the Amplify app. ' }),
    ]),
    enableBranchAutoDeletion: Type.Optional(
      Type.Intersect([
        EnableBranchAutoDeletionSchema,
        Type.Any({
          description:
            ' Automatically disconnect a branch in the Amplify Console when you delete a branch from your Git repository. ',
        }),
      ]),
    ),
    enableBasicAuth: Type.Intersect([
      EnableBasicAuthSchema,
      Type.Any({ description: " Enables basic authorization for the Amplify app's branches. " }),
    ]),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The basic authorization credentials for branches for the Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    customRules: Type.Optional(
      Type.Intersect([
        CustomRulesSchema,
        Type.Any({
          description: ' Describes the custom redirect and rewrite rules for the Amplify app. ',
        }),
      ]),
    ),
    productionBranch: Type.Optional(
      Type.Intersect([
        ProductionBranchSchema,
        Type.Any({
          description: ' Describes the information about a production branch of the Amplify app. ',
        }),
      ]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({
          description:
            ' Describes the content of the build specification (build spec) for the Amplify app. ',
        }),
      ]),
    ),
    customHeaders: Type.Optional(
      Type.Intersect([
        CustomHeadersSchema,
        Type.Any({ description: 'Describes the custom HTTP headers for the Amplify app.' }),
      ]),
    ),
    enableAutoBranchCreation: Type.Optional(
      Type.Intersect([
        EnableAutoBranchCreationSchema,
        Type.Any({ description: ' Enables automated branch creation for the Amplify app. ' }),
      ]),
    ),
    autoBranchCreationPatterns: Type.Optional(
      Type.Intersect([
        AutoBranchCreationPatternsSchema,
        Type.Any({
          description:
            ' Describes the automated branch creation glob patterns for the Amplify app. ',
        }),
      ]),
    ),
    autoBranchCreationConfig: Type.Optional(
      Type.Intersect([
        AutoBranchCreationConfigSchema,
        Type.Any({
          description:
            ' Describes the automated branch creation configuration for the Amplify app. ',
        }),
      ]),
    ),
    repositoryCloneMethod: Type.Optional(
      Type.Intersect([
        RepositoryCloneMethodSchema,
        Type.Any({
          description:
            '<note> <p>This is for internal use.</p> </note> <p>The Amplify service uses this parameter to specify the authentication protocol to use to access the Git repository for an Amplify app. Amplify specifies <code>TOKEN</code> for a GitHub repository, <code>SIGV4</code> for an Amazon Web Services CodeCommit repository, and <code>SSH</code> for GitLab and Bitbucket repositories.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'App',
    description:
      ' Represents the different branches of a repository for building, deploying, and hosting an Amplify app. ',
  },
)

export type App = Static<typeof AppSchema>

export const CreateAppResultSchema = Type.Object({ app: AppSchema }, { ref: 'CreateAppResult' })

export type CreateAppResult = Static<typeof CreateAppResultSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DependentServiceFailureExceptionSchema = Type.Any({
  ref: 'DependentServiceFailureException',
})

export type DependentServiceFailureException = Static<typeof DependentServiceFailureExceptionSchema>

export const BackendEnvironmentArnSchema = Type.String({
  ref: 'BackendEnvironmentArn',
  pattern: '\\(\\?s\\).*',
  minLength: 0,
  maxLength: 1000,
})

export type BackendEnvironmentArn = Static<typeof BackendEnvironmentArnSchema>

export const EnvironmentNameSchema = Type.String({
  ref: 'EnvironmentName',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const StackNameSchema = Type.String({
  ref: 'StackName',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export type StackName = Static<typeof StackNameSchema>

export const DeploymentArtifactsSchema = Type.String({
  ref: 'DeploymentArtifacts',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 1000,
})

export type DeploymentArtifacts = Static<typeof DeploymentArtifactsSchema>

export const BackendEnvironmentSchema = Type.Object(
  {
    backendEnvironmentArn: Type.Intersect([
      BackendEnvironmentArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
      }),
    ]),
    environmentName: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({
        description: ' The name for a backend environment that is part of an Amplify app. ',
      }),
    ]),
    stackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: ' The AWS CloudFormation stack name of a backend environment. ' }),
      ]),
    ),
    deploymentArtifacts: Type.Optional(
      Type.Intersect([
        DeploymentArtifactsSchema,
        Type.Any({ description: ' The name of deployment artifacts. ' }),
      ]),
    ),
    createTime: Type.Intersect([
      CreateTimeSchema,
      Type.Any({
        description:
          ' The creation date and time for a backend environment that is part of an Amplify app. ',
      }),
    ]),
    updateTime: Type.Intersect([
      UpdateTimeSchema,
      Type.Any({
        description:
          ' The last updated date and time for a backend environment that is part of an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'BackendEnvironment',
    description: ' Describes the backend environment for an Amplify app. ',
  },
)

export type BackendEnvironment = Static<typeof BackendEnvironmentSchema>

export const CreateBackendEnvironmentResultSchema = Type.Object(
  {
    backendEnvironment: Type.Intersect([
      BackendEnvironmentSchema,
      Type.Any({ description: ' Describes the backend environment for an Amplify app. ' }),
    ]),
  },
  {
    ref: 'CreateBackendEnvironmentResult',
    description: ' The result structure for the create backend environment request. ',
  },
)

export type CreateBackendEnvironmentResult = Static<typeof CreateBackendEnvironmentResultSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const BranchArnSchema = Type.String({
  ref: 'BranchArn',
  pattern: '\\(\\?s\\).*',
  maxLength: 1000,
})

export type BranchArn = Static<typeof BranchArnSchema>

export const DisplayNameSchema = Type.String({
  ref: 'DisplayName',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type DisplayName = Static<typeof DisplayNameSchema>

export const EnableNotificationSchema = Type.Boolean({ ref: 'EnableNotification' })

export type EnableNotification = Static<typeof EnableNotificationSchema>

export const CustomDomainSchema = Type.String({ ref: 'CustomDomain', maxLength: 255 })

export type CustomDomain = Static<typeof CustomDomainSchema>

export const CustomDomainsSchema = Type.Array(CustomDomainSchema, {
  ref: 'CustomDomains',
  maxItems: 255,
})

export type CustomDomains = Static<typeof CustomDomainsSchema>

export const ActiveJobIdSchema = Type.String({ ref: 'ActiveJobId', maxLength: 1000 })

export type ActiveJobId = Static<typeof ActiveJobIdSchema>

export const TotalNumberOfJobsSchema = Type.String({ ref: 'TotalNumberOfJobs', maxLength: 1000 })

export type TotalNumberOfJobs = Static<typeof TotalNumberOfJobsSchema>

export const TTLSchema = Type.String({
  ref: 'TTL',
  pattern: '\\d*',
  minLength: 0,
  maxLength: 32,
  description: ' The content Time to Live (TTL) for the website in seconds. ',
})

export type TTL = Static<typeof TTLSchema>

export const AssociatedResourceSchema = Type.String({
  ref: 'AssociatedResource',
  minLength: 1,
  maxLength: 2048,
})

export type AssociatedResource = Static<typeof AssociatedResourceSchema>

export const AssociatedResourcesSchema = Type.Array(AssociatedResourceSchema, {
  ref: 'AssociatedResources',
})

export type AssociatedResources = Static<typeof AssociatedResourcesSchema>

export const BranchSchema = Type.Object(
  {
    branchArn: Type.Intersect([
      BranchArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) for a branch that is part of an Amplify app. ',
      }),
    ]),
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: ' The name for the branch that is part of an Amplify app. ' }),
    ]),
    description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: ' The description for the branch that is part of an Amplify app. ' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tag for the branch of an Amplify app. ' }),
      ]),
    ),
    stage: Type.Intersect([
      StageSchema,
      Type.Any({
        description: ' The current stage for the branch that is part of an Amplify app. ',
      }),
    ]),
    displayName: Type.Intersect([
      DisplayNameSchema,
      Type.Any({
        description:
          ' The display name for the branch. This is used as the default domain prefix. ',
      }),
    ]),
    enableNotification: Type.Intersect([
      EnableNotificationSchema,
      Type.Any({
        description: ' Enables notifications for a branch that is part of an Amplify app. ',
      }),
    ]),
    createTime: Type.Intersect([
      CreateTimeSchema,
      Type.Any({
        description: ' The creation date and time for a branch that is part of an Amplify app. ',
      }),
    ]),
    updateTime: Type.Intersect([
      UpdateTimeSchema,
      Type.Any({
        description:
          ' The last updated date and time for a branch that is part of an Amplify app. ',
      }),
    ]),
    environmentVariables: Type.Intersect([
      EnvironmentVariablesSchema,
      Type.Any({
        description: ' The environment variables specific to a branch of an Amplify app. ',
      }),
    ]),
    enableAutoBuild: Type.Intersect([
      EnableAutoBuildSchema,
      Type.Any({ description: ' Enables auto-building on push for a branch of an Amplify app. ' }),
    ]),
    customDomains: Type.Intersect([
      CustomDomainsSchema,
      Type.Any({ description: ' The custom domains for a branch of an Amplify app. ' }),
    ]),
    framework: Type.Intersect([
      FrameworkSchema,
      Type.Any({ description: ' The framework for a branch of an Amplify app. ' }),
    ]),
    activeJobId: Type.Intersect([
      ActiveJobIdSchema,
      Type.Any({ description: ' The ID of the active job for a branch of an Amplify app. ' }),
    ]),
    totalNumberOfJobs: Type.Intersect([
      TotalNumberOfJobsSchema,
      Type.Any({ description: ' The total number of jobs that are part of an Amplify app. ' }),
    ]),
    enableBasicAuth: Type.Intersect([
      EnableBasicAuthSchema,
      Type.Any({ description: ' Enables basic authorization for a branch of an Amplify app. ' }),
    ]),
    enablePerformanceMode: Type.Optional(
      Type.Intersect([
        EnablePerformanceModeSchema,
        Type.Any({
          description:
            '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
        }),
      ]),
    ),
    thumbnailUrl: Type.Optional(
      Type.Intersect([
        ThumbnailUrlSchema,
        Type.Any({ description: ' The thumbnail URL for the branch of an Amplify app. ' }),
      ]),
    ),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The basic authorization credentials for a branch of an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({
          description:
            ' The build specification (build spec) content for the branch of an Amplify app. ',
        }),
      ]),
    ),
    ttl: Type.Intersect([
      TTLSchema,
      Type.Any({ description: ' The content Time to Live (TTL) for the website in seconds. ' }),
    ]),
    associatedResources: Type.Optional(
      Type.Intersect([
        AssociatedResourcesSchema,
        Type.Any({ description: ' A list of custom resources that are linked to this branch. ' }),
      ]),
    ),
    enablePullRequestPreview: Type.Intersect([
      EnablePullRequestPreviewSchema,
      Type.Any({ description: ' Enables pull request previews for the branch. ' }),
    ]),
    pullRequestEnvironmentName: Type.Optional(
      Type.Intersect([
        PullRequestEnvironmentNameSchema,
        Type.Any({ description: ' The Amplify environment name for the pull request. ' }),
      ]),
    ),
    destinationBranch: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({
          description: ' The destination branch if the branch is a pull request branch. ',
        }),
      ]),
    ),
    sourceBranch: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: ' The source branch if the branch is a pull request branch. ' }),
      ]),
    ),
    backendEnvironmentArn: Type.Optional(
      Type.Intersect([
        BackendEnvironmentArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Branch',
    description: ' The branch for an Amplify app, which maps to a third-party repository branch. ',
  },
)

export type Branch = Static<typeof BranchSchema>

export const CreateBranchResultSchema = Type.Object(
  {
    branch: Type.Intersect([
      BranchSchema,
      Type.Any({
        description:
          ' Describes the branch for an Amplify app, which maps to a third-party repository branch. ',
      }),
    ]),
  },
  { ref: 'CreateBranchResult', description: ' The result structure for create branch request. ' },
)

export type CreateBranchResult = Static<typeof CreateBranchResultSchema>

export const JobIdSchema = Type.String({ ref: 'JobId', pattern: '[0-9]+', maxLength: 255 })

export type JobId = Static<typeof JobIdSchema>

export const UploadUrlSchema = Type.String({ ref: 'UploadUrl', maxLength: 1000 })

export type UploadUrl = Static<typeof UploadUrlSchema>

export const FileUploadUrlsSchema = Type.Record(Type.String(), UploadUrlSchema, {
  ref: 'FileUploadUrls',
})

export type FileUploadUrls = Static<typeof FileUploadUrlsSchema>

export const CreateDeploymentResultSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description: ' The job ID for this deployment. will supply to start deployment api. ',
        }),
      ]),
    ),
    fileUploadUrls: Type.Intersect([
      FileUploadUrlsSchema,
      Type.Any({
        description:
          ' When the <code>fileMap</code> argument is provided in the request, <code>fileUploadUrls</code> will contain a map of file names to upload URLs. ',
      }),
    ]),
    zipUploadUrl: Type.Intersect([
      UploadUrlSchema,
      Type.Any({
        description:
          ' When the <code>fileMap</code> argument is not provided in the request, this <code>zipUploadUrl</code> is returned. ',
      }),
    ]),
  },
  {
    ref: 'CreateDeploymentResult',
    description: ' The result structure for the create a new deployment request. ',
  },
)

export type CreateDeploymentResult = Static<typeof CreateDeploymentResultSchema>

export const MD5HashSchema = Type.String({ ref: 'MD5Hash', pattern: '\\(\\?s\\).*', maxLength: 32 })

export type MD5Hash = Static<typeof MD5HashSchema>

export const DomainAssociationArnSchema = Type.String({
  ref: 'DomainAssociationArn',
  maxLength: 1000,
})

export type DomainAssociationArn = Static<typeof DomainAssociationArnSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
  maxLength: 64,
})

export type DomainName = Static<typeof DomainNameSchema>

export const EnableAutoSubDomainSchema = Type.Boolean({ ref: 'EnableAutoSubDomain' })

export type EnableAutoSubDomain = Static<typeof EnableAutoSubDomainSchema>

export const AutoSubDomainCreationPatternSchema = Type.String({
  ref: 'AutoSubDomainCreationPattern',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 2048,
})

export type AutoSubDomainCreationPattern = Static<typeof AutoSubDomainCreationPatternSchema>

export const AutoSubDomainCreationPatternsSchema = Type.Array(AutoSubDomainCreationPatternSchema, {
  ref: 'AutoSubDomainCreationPatterns',
})

export type AutoSubDomainCreationPatterns = Static<typeof AutoSubDomainCreationPatternsSchema>

export const AutoSubDomainIAMRoleSchema = Type.String({
  ref: 'AutoSubDomainIAMRole',
  pattern: '^$|^arn:aws:iam::\\d{12}:role.+',
  maxLength: 1000,
})

export type AutoSubDomainIAMRole = Static<typeof AutoSubDomainIAMRoleSchema>

export const DomainStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_VERIFICATION'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('AVAILABLE'),
    Type.Literal('PENDING_DEPLOYMENT'),
    Type.Literal('FAILED'),
    Type.Literal('CREATING'),
    Type.Literal('REQUESTING_CERTIFICATE'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'DomainStatus' },
)

export type DomainStatus = Static<typeof DomainStatusSchema>

export const StatusReasonSchema = Type.String({ ref: 'StatusReason', maxLength: 1000 })

export type StatusReason = Static<typeof StatusReasonSchema>

export const CertificateVerificationDNSRecordSchema = Type.String({
  ref: 'CertificateVerificationDNSRecord',
  maxLength: 1000,
})

export type CertificateVerificationDNSRecord = Static<typeof CertificateVerificationDNSRecordSchema>

export const DomainPrefixSchema = Type.String({
  ref: 'DomainPrefix',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type DomainPrefix = Static<typeof DomainPrefixSchema>

export const SubDomainSettingSchema = Type.Object(
  {
    prefix: Type.Intersect([
      DomainPrefixSchema,
      Type.Any({ description: ' The prefix setting for the subdomain. ' }),
    ]),
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: ' The branch name setting for the subdomain. ' }),
    ]),
  },
  { ref: 'SubDomainSetting', description: ' Describes the settings for the subdomain. ' },
)

export type SubDomainSetting = Static<typeof SubDomainSettingSchema>

export const VerifiedSchema = Type.Boolean({ ref: 'Verified' })

export type Verified = Static<typeof VerifiedSchema>

export const DNSRecordSchema = Type.String({ ref: 'DNSRecord', maxLength: 1000 })

export type DNSRecord = Static<typeof DNSRecordSchema>

export const SubDomainSchema = Type.Object(
  {
    subDomainSetting: Type.Intersect([
      SubDomainSettingSchema,
      Type.Any({ description: ' Describes the settings for the subdomain. ' }),
    ]),
    verified: Type.Intersect([
      VerifiedSchema,
      Type.Any({ description: ' The verified status of the subdomain ' }),
    ]),
    dnsRecord: Type.Intersect([
      DNSRecordSchema,
      Type.Any({ description: ' The DNS record for the subdomain. ' }),
    ]),
  },
  { ref: 'SubDomain', description: ' The subdomain for the domain association. ' },
)

export type SubDomain = Static<typeof SubDomainSchema>

export const SubDomainsSchema = Type.Array(SubDomainSchema, { ref: 'SubDomains', maxItems: 500 })

export type SubDomains = Static<typeof SubDomainsSchema>

export const DomainAssociationSchema = Type.Object(
  {
    domainAssociationArn: Type.Intersect([
      DomainAssociationArnSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) for the domain association. ' }),
    ]),
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: ' The name of the domain. ' }),
    ]),
    enableAutoSubDomain: Type.Intersect([
      EnableAutoSubDomainSchema,
      Type.Any({ description: ' Enables the automated creation of subdomains for branches. ' }),
    ]),
    autoSubDomainCreationPatterns: Type.Optional(
      Type.Intersect([
        AutoSubDomainCreationPatternsSchema,
        Type.Any({ description: ' Sets branch patterns for automatic subdomain creation. ' }),
      ]),
    ),
    autoSubDomainIAMRole: Type.Optional(
      Type.Intersect([
        AutoSubDomainIAMRoleSchema,
        Type.Any({
          description:
            ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
        }),
      ]),
    ),
    domainStatus: Type.Intersect([
      DomainStatusSchema,
      Type.Any({ description: ' The current status of the domain association. ' }),
    ]),
    statusReason: Type.Intersect([
      StatusReasonSchema,
      Type.Any({ description: ' The reason for the current status of the domain association. ' }),
    ]),
    certificateVerificationDNSRecord: Type.Optional(
      Type.Intersect([
        CertificateVerificationDNSRecordSchema,
        Type.Any({ description: ' The DNS record for certificate verification. ' }),
      ]),
    ),
    subDomains: Type.Intersect([
      SubDomainsSchema,
      Type.Any({ description: ' The subdomains for the domain association. ' }),
    ]),
  },
  {
    ref: 'DomainAssociation',
    description:
      ' Describes a domain association that associates a custom domain with an Amplify app. ',
  },
)

export type DomainAssociation = Static<typeof DomainAssociationSchema>

export const CreateDomainAssociationResultSchema = Type.Object(
  {
    domainAssociation: Type.Intersect([
      DomainAssociationSchema,
      Type.Any({
        description:
          ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'CreateDomainAssociationResult',
    description: ' The result structure for the create domain association request. ',
  },
)

export type CreateDomainAssociationResult = Static<typeof CreateDomainAssociationResultSchema>

export const WebhookArnSchema = Type.String({ ref: 'WebhookArn', maxLength: 1000 })

export type WebhookArn = Static<typeof WebhookArnSchema>

export const WebhookIdSchema = Type.String({
  ref: 'WebhookId',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type WebhookId = Static<typeof WebhookIdSchema>

export const WebhookUrlSchema = Type.String({ ref: 'WebhookUrl', maxLength: 1000 })

export type WebhookUrl = Static<typeof WebhookUrlSchema>

export const WebhookSchema = Type.Object(
  {
    webhookArn: Type.Intersect([
      WebhookArnSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) for the webhook. ' }),
    ]),
    webhookId: Type.Intersect([
      WebhookIdSchema,
      Type.Any({ description: ' The ID of the webhook. ' }),
    ]),
    webhookUrl: Type.Intersect([
      WebhookUrlSchema,
      Type.Any({ description: ' The URL of the webhook. ' }),
    ]),
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: ' The name for a branch that is part of an Amplify app. ' }),
    ]),
    description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: ' The description for a webhook. ' }),
    ]),
    createTime: Type.Intersect([
      CreateTimeSchema,
      Type.Any({ description: ' The create date and time for a webhook. ' }),
    ]),
    updateTime: Type.Intersect([
      UpdateTimeSchema,
      Type.Any({ description: ' Updates the date and time for a webhook. ' }),
    ]),
  },
  {
    ref: 'Webhook',
    description: ' Describes a webhook that connects repository events to an Amplify app. ',
  },
)

export type Webhook = Static<typeof WebhookSchema>

export const CreateWebhookResultSchema = Type.Object(
  {
    webhook: Type.Intersect([
      WebhookSchema,
      Type.Any({
        description: ' Describes a webhook that connects repository events to an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'CreateWebhookResult',
    description: ' The result structure for the create webhook request. ',
  },
)

export type CreateWebhookResult = Static<typeof CreateWebhookResultSchema>

export const DeleteAppResultSchema = Type.Object(
  { app: AppSchema },
  { ref: 'DeleteAppResult', description: ' The result structure for the delete app request. ' },
)

export type DeleteAppResult = Static<typeof DeleteAppResultSchema>

export const DeleteBackendEnvironmentResultSchema = Type.Object(
  {
    backendEnvironment: Type.Intersect([
      BackendEnvironmentSchema,
      Type.Any({ description: ' Describes the backend environment for an Amplify app. ' }),
    ]),
  },
  {
    ref: 'DeleteBackendEnvironmentResult',
    description: ' The result structure of the delete backend environment result. ',
  },
)

export type DeleteBackendEnvironmentResult = Static<typeof DeleteBackendEnvironmentResultSchema>

export const DeleteBranchResultSchema = Type.Object(
  {
    branch: Type.Intersect([
      BranchSchema,
      Type.Any({
        description:
          ' The branch for an Amplify app, which maps to a third-party repository branch. ',
      }),
    ]),
  },
  {
    ref: 'DeleteBranchResult',
    description: ' The result structure for the delete branch request. ',
  },
)

export type DeleteBranchResult = Static<typeof DeleteBranchResultSchema>

export const DeleteDomainAssociationResultSchema = Type.Object(
  { domainAssociation: DomainAssociationSchema },
  { ref: 'DeleteDomainAssociationResult' },
)

export type DeleteDomainAssociationResult = Static<typeof DeleteDomainAssociationResultSchema>

export const JobArnSchema = Type.String({ ref: 'JobArn', maxLength: 1000 })

export type JobArn = Static<typeof JobArnSchema>

export const CommitIdSchema = Type.String({
  ref: 'CommitId',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type CommitId = Static<typeof CommitIdSchema>

export const CommitMessageSchema = Type.String({
  ref: 'CommitMessage',
  pattern: '\\(\\?s\\).*',
  maxLength: 10000,
})

export type CommitMessage = Static<typeof CommitMessageSchema>

export const CommitTimeSchema = Type.String({ ref: 'CommitTime', format: 'date-time' })

export type CommitTime = Static<typeof CommitTimeSchema>

export const StartTimeSchema = Type.String({ ref: 'StartTime', format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PROVISIONING'),
    Type.Literal('RUNNING'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEED'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const EndTimeSchema = Type.String({ ref: 'EndTime', format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const JobTypeSchema = Type.Union(
  [
    Type.Literal('RELEASE'),
    Type.Literal('RETRY'),
    Type.Literal('MANUAL'),
    Type.Literal('WEB_HOOK'),
  ],
  { ref: 'JobType' },
)

export type JobType = Static<typeof JobTypeSchema>

export const JobSummarySchema = Type.Object(
  {
    jobArn: Type.Intersect([
      JobArnSchema,
      Type.Any({ description: ' The Amazon Resource Name (ARN) for the job. ' }),
    ]),
    jobId: Type.Intersect([JobIdSchema, Type.Any({ description: ' The unique ID for the job. ' })]),
    commitId: Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description: ' The commit ID from a third-party repository provider for the job. ',
      }),
    ]),
    commitMessage: Type.Intersect([
      CommitMessageSchema,
      Type.Any({
        description: ' The commit message from a third-party repository provider for the job. ',
      }),
    ]),
    commitTime: Type.Intersect([
      CommitTimeSchema,
      Type.Any({ description: ' The commit date and time for the job. ' }),
    ]),
    startTime: Type.Intersect([
      StartTimeSchema,
      Type.Any({ description: ' The start date and time for the job. ' }),
    ]),
    status: Type.Intersect([
      JobStatusSchema,
      Type.Any({ description: ' The current status for the job. ' }),
    ]),
    endTime: Type.Optional(
      Type.Intersect([
        EndTimeSchema,
        Type.Any({ description: ' The end date and time for the job. ' }),
      ]),
    ),
    jobType: Type.Intersect([
      JobTypeSchema,
      Type.Any({
        description:
          ' The type for the job. If the value is <code>RELEASE</code>, the job was manually released from its source by using the <code>StartJob</code> API. If the value is <code>RETRY</code>, the job was manually retried using the <code>StartJob</code> API. If the value is <code>WEB_HOOK</code>, the job was automatically triggered by webhooks. ',
      }),
    ]),
  },
  {
    ref: 'JobSummary',
    description: ' Describes the summary for an execution job for an Amplify app. ',
  },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const DeleteJobResultSchema = Type.Object(
  { jobSummary: JobSummarySchema },
  { ref: 'DeleteJobResult', description: ' The result structure for the delete job request. ' },
)

export type DeleteJobResult = Static<typeof DeleteJobResultSchema>

export const DeleteWebhookResultSchema = Type.Object(
  {
    webhook: Type.Intersect([
      WebhookSchema,
      Type.Any({
        description: ' Describes a webhook that connects repository events to an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'DeleteWebhookResult',
    description: ' The result structure for the delete webhook request. ',
  },
)

export type DeleteWebhookResult = Static<typeof DeleteWebhookResultSchema>

export const LogUrlSchema = Type.String({ ref: 'LogUrl', maxLength: 1000 })

export type LogUrl = Static<typeof LogUrlSchema>

export const GenerateAccessLogsResultSchema = Type.Object(
  {
    logUrl: Type.Optional(
      Type.Intersect([
        LogUrlSchema,
        Type.Any({ description: ' The pre-signed URL for the requested access logs. ' }),
      ]),
    ),
  },
  {
    ref: 'GenerateAccessLogsResult',
    description: ' The result structure for the generate access logs request. ',
  },
)

export type GenerateAccessLogsResult = Static<typeof GenerateAccessLogsResultSchema>

export const GetAppResultSchema = Type.Object({ app: AppSchema }, { ref: 'GetAppResult' })

export type GetAppResult = Static<typeof GetAppResultSchema>

export const ArtifactIdSchema = Type.String({
  ref: 'ArtifactId',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type ArtifactId = Static<typeof ArtifactIdSchema>

export const ArtifactUrlSchema = Type.String({ ref: 'ArtifactUrl', maxLength: 1000 })

export type ArtifactUrl = Static<typeof ArtifactUrlSchema>

export const GetArtifactUrlResultSchema = Type.Object(
  {
    artifactId: Type.Intersect([
      ArtifactIdSchema,
      Type.Any({ description: ' The unique ID for an artifact. ' }),
    ]),
    artifactUrl: Type.Intersect([
      ArtifactUrlSchema,
      Type.Any({ description: ' The presigned URL for the artifact. ' }),
    ]),
  },
  {
    ref: 'GetArtifactUrlResult',
    description: ' Returns the result structure for the get artifact request. ',
  },
)

export type GetArtifactUrlResult = Static<typeof GetArtifactUrlResultSchema>

export const GetBackendEnvironmentResultSchema = Type.Object(
  {
    backendEnvironment: Type.Intersect([
      BackendEnvironmentSchema,
      Type.Any({ description: ' Describes the backend environment for an Amplify app. ' }),
    ]),
  },
  {
    ref: 'GetBackendEnvironmentResult',
    description: ' The result structure for the get backend environment result. ',
  },
)

export type GetBackendEnvironmentResult = Static<typeof GetBackendEnvironmentResultSchema>

export const GetBranchResultSchema = Type.Object(
  { branch: BranchSchema },
  { ref: 'GetBranchResult' },
)

export type GetBranchResult = Static<typeof GetBranchResultSchema>

export const GetDomainAssociationResultSchema = Type.Object(
  {
    domainAssociation: Type.Intersect([
      DomainAssociationSchema,
      Type.Any({
        description:
          ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'GetDomainAssociationResult',
    description: ' The result structure for the get domain association request. ',
  },
)

export type GetDomainAssociationResult = Static<typeof GetDomainAssociationResultSchema>

export const StepNameSchema = Type.String({ ref: 'StepName', maxLength: 255 })

export type StepName = Static<typeof StepNameSchema>

export const ArtifactsUrlSchema = Type.String({ ref: 'ArtifactsUrl', maxLength: 1000 })

export type ArtifactsUrl = Static<typeof ArtifactsUrlSchema>

export const TestArtifactsUrlSchema = Type.String({ ref: 'TestArtifactsUrl', maxLength: 1000 })

export type TestArtifactsUrl = Static<typeof TestArtifactsUrlSchema>

export const TestConfigUrlSchema = Type.String({ ref: 'TestConfigUrl', maxLength: 1000 })

export type TestConfigUrl = Static<typeof TestConfigUrlSchema>

export const ScreenshotsSchema = Type.Record(Type.String(), ThumbnailUrlSchema, {
  ref: 'Screenshots',
})

export type Screenshots = Static<typeof ScreenshotsSchema>

export const ContextSchema = Type.String({ ref: 'Context' })

export type Context = Static<typeof ContextSchema>

export const StepSchema = Type.Object(
  {
    stepName: Type.Intersect([
      StepNameSchema,
      Type.Any({ description: ' The name of the execution step. ' }),
    ]),
    startTime: Type.Intersect([
      StartTimeSchema,
      Type.Any({ description: ' The start date and time of the execution step. ' }),
    ]),
    status: Type.Intersect([
      JobStatusSchema,
      Type.Any({ description: ' The status of the execution step. ' }),
    ]),
    endTime: Type.Intersect([
      EndTimeSchema,
      Type.Any({ description: ' The end date and time of the execution step. ' }),
    ]),
    logUrl: Type.Optional(
      Type.Intersect([
        LogUrlSchema,
        Type.Any({ description: ' The URL to the logs for the execution step. ' }),
      ]),
    ),
    artifactsUrl: Type.Optional(
      Type.Intersect([
        ArtifactsUrlSchema,
        Type.Any({ description: ' The URL to the artifact for the execution step. ' }),
      ]),
    ),
    testArtifactsUrl: Type.Optional(
      Type.Intersect([
        TestArtifactsUrlSchema,
        Type.Any({ description: ' The URL to the test artifact for the execution step. ' }),
      ]),
    ),
    testConfigUrl: Type.Optional(
      Type.Intersect([
        TestConfigUrlSchema,
        Type.Any({ description: ' The URL to the test configuration for the execution step. ' }),
      ]),
    ),
    screenshots: Type.Optional(
      Type.Intersect([
        ScreenshotsSchema,
        Type.Any({
          description: ' The list of screenshot URLs for the execution step, if relevant. ',
        }),
      ]),
    ),
    statusReason: Type.Optional(
      Type.Intersect([
        StatusReasonSchema,
        Type.Any({ description: ' The reason for the current step status. ' }),
      ]),
    ),
    context: Type.Optional(
      Type.Intersect([
        ContextSchema,
        Type.Any({
          description:
            ' The context for the current step. Includes a build image if the step is build. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Step',
    description: ' Describes an execution step, for an execution job, for an Amplify app. ',
  },
)

export type Step = Static<typeof StepSchema>

export const StepsSchema = Type.Array(StepSchema, { ref: 'Steps' })

export type Steps = Static<typeof StepsSchema>

export const JobSchema = Type.Object(
  {
    summary: Type.Intersect([
      JobSummarySchema,
      Type.Any({ description: ' Describes the summary for an execution job for an Amplify app. ' }),
    ]),
    steps: Type.Intersect([
      StepsSchema,
      Type.Any({ description: ' The execution steps for an execution job, for an Amplify app. ' }),
    ]),
  },
  { ref: 'Job', description: ' Describes an execution job for an Amplify app. ' },
)

export type Job = Static<typeof JobSchema>

export const GetJobResultSchema = Type.Object({ job: JobSchema }, { ref: 'GetJobResult' })

export type GetJobResult = Static<typeof GetJobResultSchema>

export const GetWebhookResultSchema = Type.Object(
  {
    webhook: Type.Intersect([
      WebhookSchema,
      Type.Any({ description: ' Describes the structure of a webhook. ' }),
    ]),
  },
  { ref: 'GetWebhookResult', description: ' The result structure for the get webhook request. ' },
)

export type GetWebhookResult = Static<typeof GetWebhookResultSchema>

export const AppsSchema = Type.Array(AppSchema, { ref: 'Apps' })

export type Apps = Static<typeof AppsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '\\(\\?s\\).*',
  maxLength: 2000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListAppsResultSchema = Type.Object(
  {
    apps: Type.Intersect([AppsSchema, Type.Any({ description: ' A list of Amplify apps. ' })]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. Set to null to start listing apps from start. If non-null, the pagination token is returned in a result. Pass its value in here to list more projects. ',
        }),
      ]),
    ),
  },
  { ref: 'ListAppsResult', description: ' The result structure for an Amplify app list request. ' },
)

export type ListAppsResult = Static<typeof ListAppsResultSchema>

export const ArtifactFileNameSchema = Type.String({ ref: 'ArtifactFileName', maxLength: 1000 })

export type ArtifactFileName = Static<typeof ArtifactFileNameSchema>

export const ArtifactSchema = Type.Object(
  {
    artifactFileName: Type.Intersect([
      ArtifactFileNameSchema,
      Type.Any({ description: ' The file name for the artifact. ' }),
    ]),
    artifactId: Type.Intersect([
      ArtifactIdSchema,
      Type.Any({ description: ' The unique ID for the artifact. ' }),
    ]),
  },
  { ref: 'Artifact', description: ' Describes an artifact. ' },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ArtifactsSchema = Type.Array(ArtifactSchema, { ref: 'Artifacts' })

export type Artifacts = Static<typeof ArtifactsSchema>

export const ListArtifactsResultSchema = Type.Object(
  {
    artifacts: Type.Intersect([
      ArtifactsSchema,
      Type.Any({ description: ' A list of artifacts. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListArtifactsResult',
    description: ' The result structure for the list artifacts request. ',
  },
)

export type ListArtifactsResult = Static<typeof ListArtifactsResultSchema>

export const BackendEnvironmentsSchema = Type.Array(BackendEnvironmentSchema, {
  ref: 'BackendEnvironments',
})

export type BackendEnvironments = Static<typeof BackendEnvironmentsSchema>

export const ListBackendEnvironmentsResultSchema = Type.Object(
  {
    backendEnvironments: Type.Intersect([
      BackendEnvironmentsSchema,
      Type.Any({ description: ' The list of backend environments for an Amplify app. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListBackendEnvironmentsResult',
    description: ' The result structure for the list backend environments result. ',
  },
)

export type ListBackendEnvironmentsResult = Static<typeof ListBackendEnvironmentsResultSchema>

export const BranchesSchema = Type.Array(BranchSchema, { ref: 'Branches', maxItems: 255 })

export type Branches = Static<typeof BranchesSchema>

export const ListBranchesResultSchema = Type.Object(
  {
    branches: Type.Intersect([
      BranchesSchema,
      Type.Any({ description: ' A list of branches for an Amplify app. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListBranchesResult',
    description: ' The result structure for the list branches request. ',
  },
)

export type ListBranchesResult = Static<typeof ListBranchesResultSchema>

export const DomainAssociationsSchema = Type.Array(DomainAssociationSchema, {
  ref: 'DomainAssociations',
  maxItems: 255,
})

export type DomainAssociations = Static<typeof DomainAssociationsSchema>

export const ListDomainAssociationsResultSchema = Type.Object(
  {
    domainAssociations: Type.Intersect([
      DomainAssociationsSchema,
      Type.Any({ description: ' A list of domain associations. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. If non-null, a pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDomainAssociationsResult',
    description: ' The result structure for the list domain association request. ',
  },
)

export type ListDomainAssociationsResult = Static<typeof ListDomainAssociationsResultSchema>

export const JobSummariesSchema = Type.Array(JobSummarySchema, { ref: 'JobSummaries' })

export type JobSummaries = Static<typeof JobSummariesSchema>

export const ListJobsResultSchema = Type.Object(
  {
    jobSummaries: Type.Intersect([
      JobSummariesSchema,
      Type.Any({ description: ' The result structure for the list job result request. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. If non-null the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListJobsResult',
    description: ' The maximum number of records to list in a single response. ',
  },
)

export type ListJobsResult = Static<typeof ListJobsResultSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description: ' A list of tags for the specified The Amazon Resource Name (ARN). ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceResponse',
    description: ' The response for the list tags for resource request. ',
  },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const WebhooksSchema = Type.Array(WebhookSchema, { ref: 'Webhooks' })

export type Webhooks = Static<typeof WebhooksSchema>

export const ListWebhooksResultSchema = Type.Object(
  {
    webhooks: Type.Intersect([WebhooksSchema, Type.Any({ description: ' A list of webhooks. ' })]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' A pagination token. If non-null, the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListWebhooksResult',
    description: ' The result structure for the list webhooks request. ',
  },
)

export type ListWebhooksResult = Static<typeof ListWebhooksResultSchema>

export const StartDeploymentResultSchema = Type.Object(
  {
    jobSummary: Type.Intersect([
      JobSummarySchema,
      Type.Any({ description: ' The summary for the job. ' }),
    ]),
  },
  {
    ref: 'StartDeploymentResult',
    description: ' The result structure for the start a deployment request. ',
  },
)

export type StartDeploymentResult = Static<typeof StartDeploymentResultSchema>

export const StartJobResultSchema = Type.Object(
  {
    jobSummary: Type.Intersect([
      JobSummarySchema,
      Type.Any({ description: ' The summary for the job. ' }),
    ]),
  },
  { ref: 'StartJobResult', description: ' The result structure for the run job request. ' },
)

export type StartJobResult = Static<typeof StartJobResultSchema>

export const StopJobResultSchema = Type.Object(
  {
    jobSummary: Type.Intersect([
      JobSummarySchema,
      Type.Any({ description: ' The summary for the job. ' }),
    ]),
  },
  { ref: 'StopJobResult', description: ' The result structure for the stop job request. ' },
)

export type StopJobResult = Static<typeof StopJobResultSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  { ref: 'TagResourceResponse', description: ' The response for the tag resource request. ' },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  { ref: 'UntagResourceResponse', description: ' The response for the untag resource request. ' },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAppResultSchema = Type.Object(
  {
    app: Type.Intersect([
      AppSchema,
      Type.Any({ description: ' Represents the updated Amplify app. ' }),
    ]),
  },
  {
    ref: 'UpdateAppResult',
    description: ' The result structure for an Amplify app update request. ',
  },
)

export type UpdateAppResult = Static<typeof UpdateAppResultSchema>

export const UpdateBranchResultSchema = Type.Object(
  {
    branch: Type.Intersect([
      BranchSchema,
      Type.Any({
        description:
          ' The branch for an Amplify app, which maps to a third-party repository branch. ',
      }),
    ]),
  },
  {
    ref: 'UpdateBranchResult',
    description: ' The result structure for the update branch request. ',
  },
)

export type UpdateBranchResult = Static<typeof UpdateBranchResultSchema>

export const UpdateDomainAssociationResultSchema = Type.Object(
  {
    domainAssociation: Type.Intersect([
      DomainAssociationSchema,
      Type.Any({
        description:
          ' Describes a domain association, which associates a custom domain with an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'UpdateDomainAssociationResult',
    description: ' The result structure for the update domain association request. ',
  },
)

export type UpdateDomainAssociationResult = Static<typeof UpdateDomainAssociationResultSchema>

export const UpdateWebhookResultSchema = Type.Object(
  {
    webhook: Type.Intersect([
      WebhookSchema,
      Type.Any({
        description: ' Describes a webhook that connects repository events to an Amplify app. ',
      }),
    ]),
  },
  {
    ref: 'UpdateWebhookResult',
    description: ' The result structure for the update webhook request. ',
  },
)

export type UpdateWebhookResult = Static<typeof UpdateWebhookResultSchema>

export const AccessTokenSchema = Type.String({
  ref: 'AccessToken',
  pattern: '\\(\\?s\\).\\+',
  minLength: 1,
  maxLength: 255,
})

export type AccessToken = Static<typeof AccessTokenSchema>

export const OauthTokenSchema = Type.String({
  ref: 'OauthToken',
  pattern: '\\(\\?s\\).*',
  maxLength: 1000,
})

export type OauthToken = Static<typeof OauthTokenSchema>

export const CreateAppRequestSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: ' The name for an Amplify app. ' })]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description for an Amplify app. ' }),
      ]),
    ),
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({ description: ' The repository for an Amplify app. ' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({
          description:
            " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
        }),
      ]),
    ),
    iamServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleArnSchema,
        Type.Any({
          description:
            ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
        }),
      ]),
    ),
    oauthToken: Type.Optional(
      Type.Intersect([
        OauthTokenSchema,
        Type.Any({
          description:
            '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        }),
      ]),
    ),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description:
            '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({ description: ' The environment variables map for an Amplify app. ' }),
      ]),
    ),
    enableBranchAutoBuild: Type.Optional(
      Type.Intersect([
        EnableBranchAutoBuildSchema,
        Type.Any({ description: ' Enables the auto building of branches for an Amplify app. ' }),
      ]),
    ),
    enableBranchAutoDeletion: Type.Optional(
      Type.Intersect([
        EnableBranchAutoDeletionSchema,
        Type.Any({
          description:
            ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
        }),
      ]),
    ),
    enableBasicAuth: Type.Optional(
      Type.Intersect([
        EnableBasicAuthSchema,
        Type.Any({
          description:
            ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
        }),
      ]),
    ),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    customRules: Type.Optional(
      Type.Intersect([
        CustomRulesSchema,
        Type.Any({ description: ' The custom rewrite and redirect rules for an Amplify app. ' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: ' The tag for an Amplify app. ' })]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({ description: ' The build specification (build spec) for an Amplify app. ' }),
      ]),
    ),
    customHeaders: Type.Optional(
      Type.Intersect([
        CustomHeadersSchema,
        Type.Any({ description: 'The custom HTTP headers for an Amplify app.' }),
      ]),
    ),
    enableAutoBranchCreation: Type.Optional(
      Type.Intersect([
        EnableAutoBranchCreationSchema,
        Type.Any({ description: ' Enables automated branch creation for an Amplify app. ' }),
      ]),
    ),
    autoBranchCreationPatterns: Type.Optional(
      Type.Intersect([
        AutoBranchCreationPatternsSchema,
        Type.Any({
          description: ' The automated branch creation glob patterns for an Amplify app. ',
        }),
      ]),
    ),
    autoBranchCreationConfig: Type.Optional(
      Type.Intersect([
        AutoBranchCreationConfigSchema,
        Type.Any({
          description: ' The automated branch creation configuration for an Amplify app. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateAppRequest',
    description: ' The request structure used to create apps in Amplify. ',
  },
)

export type CreateAppRequest = Static<typeof CreateAppRequestSchema>

export const CreateBackendEnvironmentRequestSchema = Type.Object(
  {
    environmentName: Type.Intersect([
      EnvironmentNameSchema,
      Type.Any({ description: ' The name for the backend environment. ' }),
    ]),
    stackName: Type.Optional(
      Type.Intersect([
        StackNameSchema,
        Type.Any({ description: ' The AWS CloudFormation stack name of a backend environment. ' }),
      ]),
    ),
    deploymentArtifacts: Type.Optional(
      Type.Intersect([
        DeploymentArtifactsSchema,
        Type.Any({ description: ' The name of deployment artifacts. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateBackendEnvironmentRequest',
    description: ' The request structure for the backend environment create request. ',
  },
)

export type CreateBackendEnvironmentRequest = Static<typeof CreateBackendEnvironmentRequestSchema>

export const CreateBranchRequestSchema = Type.Object(
  {
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: ' The name for the branch. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description for the branch. ' }),
      ]),
    ),
    stage: Type.Optional(
      Type.Intersect([
        StageSchema,
        Type.Any({ description: ' Describes the current stage for the branch. ' }),
      ]),
    ),
    framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({ description: ' The framework for the branch. ' }),
      ]),
    ),
    enableNotification: Type.Optional(
      Type.Intersect([
        EnableNotificationSchema,
        Type.Any({ description: ' Enables notifications for the branch. ' }),
      ]),
    ),
    enableAutoBuild: Type.Optional(
      Type.Intersect([
        EnableAutoBuildSchema,
        Type.Any({ description: ' Enables auto building for the branch. ' }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({ description: ' The environment variables for the branch. ' }),
      ]),
    ),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    enableBasicAuth: Type.Optional(
      Type.Intersect([
        EnableBasicAuthSchema,
        Type.Any({ description: ' Enables basic authorization for the branch. ' }),
      ]),
    ),
    enablePerformanceMode: Type.Optional(
      Type.Intersect([
        EnablePerformanceModeSchema,
        Type.Any({
          description:
            '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: ' The tag for the branch. ' })]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({ description: ' The build specification (build spec) for the branch. ' }),
      ]),
    ),
    ttl: Type.Optional(
      Type.Intersect([
        TTLSchema,
        Type.Any({ description: ' The content Time To Live (TTL) for the website in seconds. ' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            ' The display name for a branch. This is used as the default domain prefix. ',
        }),
      ]),
    ),
    enablePullRequestPreview: Type.Optional(
      Type.Intersect([
        EnablePullRequestPreviewSchema,
        Type.Any({ description: ' Enables pull request previews for this branch. ' }),
      ]),
    ),
    pullRequestEnvironmentName: Type.Optional(
      Type.Intersect([
        PullRequestEnvironmentNameSchema,
        Type.Any({ description: ' The Amplify environment name for the pull request. ' }),
      ]),
    ),
    backendEnvironmentArn: Type.Optional(
      Type.Intersect([
        BackendEnvironmentArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBranchRequest',
    description: ' The request structure for the create branch request. ',
  },
)

export type CreateBranchRequest = Static<typeof CreateBranchRequestSchema>

export const FileMapSchema = Type.Record(Type.String(), MD5HashSchema, { ref: 'FileMap' })

export type FileMap = Static<typeof FileMapSchema>

export const CreateDeploymentRequestSchema = Type.Object(
  {
    fileMap: Type.Optional(
      Type.Intersect([
        FileMapSchema,
        Type.Any({
          description:
            ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDeploymentRequest',
    description: ' The request structure for the create a new deployment request. ',
  },
)

export type CreateDeploymentRequest = Static<typeof CreateDeploymentRequestSchema>

export const SubDomainSettingsSchema = Type.Array(SubDomainSettingSchema, {
  ref: 'SubDomainSettings',
  maxItems: 500,
})

export type SubDomainSettings = Static<typeof SubDomainSettingsSchema>

export const CreateDomainAssociationRequestSchema = Type.Object(
  {
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: ' The domain name for the domain association. ' }),
    ]),
    enableAutoSubDomain: Type.Optional(
      Type.Intersect([
        EnableAutoSubDomainSchema,
        Type.Any({ description: ' Enables the automated creation of subdomains for branches. ' }),
      ]),
    ),
    subDomainSettings: Type.Intersect([
      SubDomainSettingsSchema,
      Type.Any({ description: ' The setting for the subdomain. ' }),
    ]),
    autoSubDomainCreationPatterns: Type.Optional(
      Type.Intersect([
        AutoSubDomainCreationPatternsSchema,
        Type.Any({ description: ' Sets the branch patterns for automatic subdomain creation. ' }),
      ]),
    ),
    autoSubDomainIAMRole: Type.Optional(
      Type.Intersect([
        AutoSubDomainIAMRoleSchema,
        Type.Any({
          description:
            ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateDomainAssociationRequest',
    description: ' The request structure for the create domain association request. ',
  },
)

export type CreateDomainAssociationRequest = Static<typeof CreateDomainAssociationRequestSchema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: ' The name for a branch that is part of an Amplify app. ' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description for a webhook. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateWebhookRequest',
    description: ' The request structure for the create webhook request. ',
  },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const DeleteAppRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteAppRequest',
    description: ' Describes the request structure for the delete app request. ',
  },
)

export type DeleteAppRequest = Static<typeof DeleteAppRequestSchema>

export const DeleteBackendEnvironmentRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteBackendEnvironmentRequest',
    description: ' The request structure for the delete backend environment request. ',
  },
)

export type DeleteBackendEnvironmentRequest = Static<typeof DeleteBackendEnvironmentRequestSchema>

export const DeleteBranchRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteBranchRequest',
    description: ' The request structure for the delete branch request. ',
  },
)

export type DeleteBranchRequest = Static<typeof DeleteBranchRequestSchema>

export const DeleteDomainAssociationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteDomainAssociationRequest',
    description: ' The request structure for the delete domain association request. ',
  },
)

export type DeleteDomainAssociationRequest = Static<typeof DeleteDomainAssociationRequestSchema>

export const DeleteJobRequestSchema = Type.Object(
  {},
  { ref: 'DeleteJobRequest', description: ' The request structure for the delete job request. ' },
)

export type DeleteJobRequest = Static<typeof DeleteJobRequestSchema>

export const DeleteWebhookRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteWebhookRequest',
    description: ' The request structure for the delete webhook request. ',
  },
)

export type DeleteWebhookRequest = Static<typeof DeleteWebhookRequestSchema>

export const EnvKeySchema = Type.String({ ref: 'EnvKey', pattern: '\\(\\?s\\).*', maxLength: 255 })

export type EnvKey = Static<typeof EnvKeySchema>

export const FileNameSchema = Type.String({
  ref: 'FileName',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type FileName = Static<typeof FileNameSchema>

export const GenerateAccessLogsRequestSchema = Type.Object(
  {
    startTime: Type.Optional(
      Type.Intersect([
        StartTimeSchema,
        Type.Any({
          description:
            ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
        }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        EndTimeSchema,
        Type.Any({
          description:
            ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
        }),
      ]),
    ),
    domainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: ' The name of the domain. ' }),
    ]),
  },
  {
    ref: 'GenerateAccessLogsRequest',
    description: ' The request structure for the generate access logs request. ',
  },
)

export type GenerateAccessLogsRequest = Static<typeof GenerateAccessLogsRequestSchema>

export const GetAppRequestSchema = Type.Object(
  {},
  { ref: 'GetAppRequest', description: ' The request structure for the get app request. ' },
)

export type GetAppRequest = Static<typeof GetAppRequestSchema>

export const GetArtifactUrlRequestSchema = Type.Object(
  {},
  {
    ref: 'GetArtifactUrlRequest',
    description: ' Returns the request structure for the get artifact request. ',
  },
)

export type GetArtifactUrlRequest = Static<typeof GetArtifactUrlRequestSchema>

export const GetBackendEnvironmentRequestSchema = Type.Object(
  {},
  {
    ref: 'GetBackendEnvironmentRequest',
    description: ' The request structure for the get backend environment request. ',
  },
)

export type GetBackendEnvironmentRequest = Static<typeof GetBackendEnvironmentRequestSchema>

export const GetBranchRequestSchema = Type.Object(
  {},
  { ref: 'GetBranchRequest', description: ' The request structure for the get branch request. ' },
)

export type GetBranchRequest = Static<typeof GetBranchRequestSchema>

export const GetDomainAssociationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDomainAssociationRequest',
    description: ' The request structure for the get domain association request. ',
  },
)

export type GetDomainAssociationRequest = Static<typeof GetDomainAssociationRequestSchema>

export const GetJobRequestSchema = Type.Object(
  {},
  { ref: 'GetJobRequest', description: ' The request structure for the get job request. ' },
)

export type GetJobRequest = Static<typeof GetJobRequestSchema>

export const GetWebhookRequestSchema = Type.Object(
  {},
  { ref: 'GetWebhookRequest', description: ' The request structure for the get webhook request. ' },
)

export type GetWebhookRequest = Static<typeof GetWebhookRequestSchema>

export const JobReasonSchema = Type.String({
  ref: 'JobReason',
  pattern: '\\(\\?s\\).*',
  maxLength: 255,
})

export type JobReason = Static<typeof JobReasonSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAppsRequestSchema = Type.Object(
  {},
  { ref: 'ListAppsRequest', description: ' The request structure for the list apps request. ' },
)

export type ListAppsRequest = Static<typeof ListAppsRequestSchema>

export const ListArtifactsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListArtifactsRequest',
    description: ' Describes the request structure for the list artifacts request. ',
  },
)

export type ListArtifactsRequest = Static<typeof ListArtifactsRequestSchema>

export const ListBackendEnvironmentsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListBackendEnvironmentsRequest',
    description: ' The request structure for the list backend environments request. ',
  },
)

export type ListBackendEnvironmentsRequest = Static<typeof ListBackendEnvironmentsRequestSchema>

export const ListBranchesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListBranchesRequest',
    description: ' The request structure for the list branches request. ',
  },
)

export type ListBranchesRequest = Static<typeof ListBranchesRequestSchema>

export const ListDomainAssociationsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDomainAssociationsRequest',
    description: ' The request structure for the list domain associations request. ',
  },
)

export type ListDomainAssociationsRequest = Static<typeof ListDomainAssociationsRequestSchema>

export const ListJobsRequestSchema = Type.Object(
  {},
  { ref: 'ListJobsRequest', description: ' The request structure for the list jobs request. ' },
)

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:aws:amplify:.*',
  minLength: 0,
  maxLength: 2048,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForResourceRequest',
    description: ' The request structure to use to list tags for a resource. ',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWebhooksRequestSchema = Type.Object(
  {},
  {
    ref: 'ListWebhooksRequest',
    description: ' The request structure for the list webhooks request. ',
  },
)

export type ListWebhooksRequest = Static<typeof ListWebhooksRequestSchema>

export const SourceUrlSchema = Type.String({
  ref: 'SourceUrl',
  pattern: '\\(\\?s\\).*',
  maxLength: 3000,
})

export type SourceUrl = Static<typeof SourceUrlSchema>

export const StartDeploymentRequestSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            ' The job ID for this deployment, generated by the create deployment request. ',
        }),
      ]),
    ),
    sourceUrl: Type.Optional(
      Type.Intersect([
        SourceUrlSchema,
        Type.Any({
          description:
            ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
        }),
      ]),
    ),
  },
  {
    ref: 'StartDeploymentRequest',
    description: ' The request structure for the start a deployment request. ',
  },
)

export type StartDeploymentRequest = Static<typeof StartDeploymentRequestSchema>

export const StartJobRequestSchema = Type.Object(
  {
    jobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
        }),
      ]),
    ),
    jobType: Type.Intersect([
      JobTypeSchema,
      Type.Any({
        description:
          ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
      }),
    ]),
    jobReason: Type.Optional(
      Type.Intersect([
        JobReasonSchema,
        Type.Any({ description: ' A descriptive reason for starting this job. ' }),
      ]),
    ),
    commitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description: ' The commit ID from a third-party repository provider for the job. ',
        }),
      ]),
    ),
    commitMessage: Type.Optional(
      Type.Intersect([
        CommitMessageSchema,
        Type.Any({
          description: ' The commit message from a third-party repository provider for the job. ',
        }),
      ]),
    ),
    commitTime: Type.Optional(
      Type.Intersect([
        CommitTimeSchema,
        Type.Any({ description: ' The commit date and time for the job. ' }),
      ]),
    ),
  },
  { ref: 'StartJobRequest', description: ' The request structure for the start job request. ' },
)

export type StartJobRequest = Static<typeof StartJobRequestSchema>

export const StopJobRequestSchema = Type.Object(
  {},
  { ref: 'StopJobRequest', description: ' The request structure for the stop job request. ' },
)

export type StopJobRequest = Static<typeof StopJobRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: ' The tags used to tag the resource. ' }),
    ]),
  },
  {
    ref: 'TagResourceRequest',
    description: ' The request structure to tag a resource with a tag key and value. ',
  },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const ThumbnailNameSchema = Type.String({ ref: 'ThumbnailName', maxLength: 256 })

export type ThumbnailName = Static<typeof ThumbnailNameSchema>

export const UntagResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'UntagResourceRequest',
    description: ' The request structure for the untag resource request. ',
  },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAppRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: ' The name for an Amplify app. ' })]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description for an Amplify app. ' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        PlatformSchema,
        Type.Any({
          description:
            " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
        }),
      ]),
    ),
    iamServiceRoleArn: Type.Optional(
      Type.Intersect([
        ServiceRoleArnSchema,
        Type.Any({
          description:
            ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
        }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({ description: ' The environment variables for an Amplify app. ' }),
      ]),
    ),
    enableBranchAutoBuild: Type.Optional(
      Type.Intersect([
        EnableAutoBuildSchema,
        Type.Any({ description: ' Enables branch auto-building for an Amplify app. ' }),
      ]),
    ),
    enableBranchAutoDeletion: Type.Optional(
      Type.Intersect([
        EnableBranchAutoDeletionSchema,
        Type.Any({
          description:
            ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
        }),
      ]),
    ),
    enableBasicAuth: Type.Optional(
      Type.Intersect([
        EnableBasicAuthSchema,
        Type.Any({ description: ' Enables basic authorization for an Amplify app. ' }),
      ]),
    ),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    customRules: Type.Optional(
      Type.Intersect([
        CustomRulesSchema,
        Type.Any({ description: ' The custom redirect and rewrite rules for an Amplify app. ' }),
      ]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({ description: ' The build specification (build spec) for an Amplify app. ' }),
      ]),
    ),
    customHeaders: Type.Optional(
      Type.Intersect([
        CustomHeadersSchema,
        Type.Any({ description: 'The custom HTTP headers for an Amplify app.' }),
      ]),
    ),
    enableAutoBranchCreation: Type.Optional(
      Type.Intersect([
        EnableAutoBranchCreationSchema,
        Type.Any({ description: ' Enables automated branch creation for an Amplify app. ' }),
      ]),
    ),
    autoBranchCreationPatterns: Type.Optional(
      Type.Intersect([
        AutoBranchCreationPatternsSchema,
        Type.Any({
          description:
            ' Describes the automated branch creation glob patterns for an Amplify app. ',
        }),
      ]),
    ),
    autoBranchCreationConfig: Type.Optional(
      Type.Intersect([
        AutoBranchCreationConfigSchema,
        Type.Any({
          description: ' The automated branch creation configuration for an Amplify app. ',
        }),
      ]),
    ),
    repository: Type.Optional(
      Type.Intersect([
        RepositorySchema,
        Type.Any({ description: ' The name of the repository for an Amplify app ' }),
      ]),
    ),
    oauthToken: Type.Optional(
      Type.Intersect([
        OauthTokenSchema,
        Type.Any({
          description:
            '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        }),
      ]),
    ),
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description:
            '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAppRequest', description: ' The request structure for the update app request. ' },
)

export type UpdateAppRequest = Static<typeof UpdateAppRequestSchema>

export const UpdateBranchRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description for the branch. ' }),
      ]),
    ),
    framework: Type.Optional(
      Type.Intersect([
        FrameworkSchema,
        Type.Any({ description: ' The framework for the branch. ' }),
      ]),
    ),
    stage: Type.Optional(
      Type.Intersect([
        StageSchema,
        Type.Any({ description: ' Describes the current stage for the branch. ' }),
      ]),
    ),
    enableNotification: Type.Optional(
      Type.Intersect([
        EnableNotificationSchema,
        Type.Any({ description: ' Enables notifications for the branch. ' }),
      ]),
    ),
    enableAutoBuild: Type.Optional(
      Type.Intersect([
        EnableAutoBuildSchema,
        Type.Any({ description: ' Enables auto building for the branch. ' }),
      ]),
    ),
    environmentVariables: Type.Optional(
      Type.Intersect([
        EnvironmentVariablesSchema,
        Type.Any({ description: ' The environment variables for the branch. ' }),
      ]),
    ),
    basicAuthCredentials: Type.Optional(
      Type.Intersect([
        BasicAuthCredentialsSchema,
        Type.Any({
          description:
            ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
        }),
      ]),
    ),
    enableBasicAuth: Type.Optional(
      Type.Intersect([
        EnableBasicAuthSchema,
        Type.Any({ description: ' Enables basic authorization for the branch. ' }),
      ]),
    ),
    enablePerformanceMode: Type.Optional(
      Type.Intersect([
        EnablePerformanceModeSchema,
        Type.Any({
          description:
            '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
        }),
      ]),
    ),
    buildSpec: Type.Optional(
      Type.Intersect([
        BuildSpecSchema,
        Type.Any({ description: ' The build specification (build spec) for the branch. ' }),
      ]),
    ),
    ttl: Type.Optional(
      Type.Intersect([
        TTLSchema,
        Type.Any({ description: ' The content Time to Live (TTL) for the website in seconds. ' }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            ' The display name for a branch. This is used as the default domain prefix. ',
        }),
      ]),
    ),
    enablePullRequestPreview: Type.Optional(
      Type.Intersect([
        EnablePullRequestPreviewSchema,
        Type.Any({ description: ' Enables pull request previews for this branch. ' }),
      ]),
    ),
    pullRequestEnvironmentName: Type.Optional(
      Type.Intersect([
        PullRequestEnvironmentNameSchema,
        Type.Any({ description: ' The Amplify environment name for the pull request. ' }),
      ]),
    ),
    backendEnvironmentArn: Type.Optional(
      Type.Intersect([
        BackendEnvironmentArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBranchRequest',
    description: ' The request structure for the update branch request. ',
  },
)

export type UpdateBranchRequest = Static<typeof UpdateBranchRequestSchema>

export const UpdateDomainAssociationRequestSchema = Type.Object(
  {
    enableAutoSubDomain: Type.Optional(
      Type.Intersect([
        EnableAutoSubDomainSchema,
        Type.Any({ description: ' Enables the automated creation of subdomains for branches. ' }),
      ]),
    ),
    subDomainSettings: Type.Optional(
      Type.Intersect([
        SubDomainSettingsSchema,
        Type.Any({ description: ' Describes the settings for the subdomain. ' }),
      ]),
    ),
    autoSubDomainCreationPatterns: Type.Optional(
      Type.Intersect([
        AutoSubDomainCreationPatternsSchema,
        Type.Any({ description: ' Sets the branch patterns for automatic subdomain creation. ' }),
      ]),
    ),
    autoSubDomainIAMRole: Type.Optional(
      Type.Intersect([
        AutoSubDomainIAMRoleSchema,
        Type.Any({
          description:
            ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainAssociationRequest',
    description: ' The request structure for the update domain association request. ',
  },
)

export type UpdateDomainAssociationRequest = Static<typeof UpdateDomainAssociationRequestSchema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: ' The name for a branch that is part of an Amplify app. ' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: ' The description for a webhook. ' }),
      ]),
    ),
  },
  {
    ref: 'UpdateWebhookRequest',
    description: ' The request structure for the update webhook request. ',
  },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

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
