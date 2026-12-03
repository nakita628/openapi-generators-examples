import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AppIdSchema = z
  .string()
  .regex(/d[a-z0-9]+/)
  .min(1)
  .max(20)
  .meta({ ref: 'AppId' })

export type AppId = z.infer<typeof AppIdSchema>

export const AppArnSchema = z.string().max(1000).meta({ ref: 'AppArn' })

export type AppArn = z.infer<typeof AppArnSchema>

export const NameSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(255)
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const DescriptionSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(1000)
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const RepositorySchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(1000)
  .meta({ ref: 'Repository' })

export type Repository = z.infer<typeof RepositorySchema>

export const PlatformSchema = z
  .enum(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE'])
  .meta({ ref: 'Platform' })

export type Platform = z.infer<typeof PlatformSchema>

export const CreateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CreateTime' })

export type CreateTime = z.infer<typeof CreateTimeSchema>

export const UpdateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'UpdateTime' })

export type UpdateTime = z.infer<typeof UpdateTimeSchema>

export const ServiceRoleArnSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .min(0)
  .max(1000)
  .meta({ ref: 'ServiceRoleArn' })

export type ServiceRoleArn = z.infer<typeof ServiceRoleArnSchema>

export const EnvValueSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(5500)
  .meta({ ref: 'EnvValue' })

export type EnvValue = z.infer<typeof EnvValueSchema>

export const EnvironmentVariablesSchema = z
  .record(z.string(), EnvValueSchema)
  .meta({ ref: 'EnvironmentVariables' })

export type EnvironmentVariables = z.infer<typeof EnvironmentVariablesSchema>

export const DefaultDomainSchema = z.string().min(1).max(1000).meta({ ref: 'DefaultDomain' })

export type DefaultDomain = z.infer<typeof DefaultDomainSchema>

export const EnableBranchAutoBuildSchema = z.boolean().meta({ ref: 'EnableBranchAutoBuild' })

export type EnableBranchAutoBuild = z.infer<typeof EnableBranchAutoBuildSchema>

export const EnableBranchAutoDeletionSchema = z.boolean().meta({ ref: 'EnableBranchAutoDeletion' })

export type EnableBranchAutoDeletion = z.infer<typeof EnableBranchAutoDeletionSchema>

export const EnableBasicAuthSchema = z.boolean().meta({ ref: 'EnableBasicAuth' })

export type EnableBasicAuth = z.infer<typeof EnableBasicAuthSchema>

export const BasicAuthCredentialsSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(2000)
  .meta({ ref: 'BasicAuthCredentials' })

export type BasicAuthCredentials = z.infer<typeof BasicAuthCredentialsSchema>

export const SourceSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(2048)
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const TargetSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(2048)
  .meta({ ref: 'Target' })

export type Target = z.infer<typeof TargetSchema>

export const StatusSchema = z
  .string()
  .regex(/.{3,7}/)
  .min(3)
  .max(7)
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const ConditionSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .min(0)
  .max(2048)
  .meta({ ref: 'Condition' })

export type Condition = z.infer<typeof ConditionSchema>

export const CustomRuleSchema = z
  .object({
    source: z.intersection(
      SourceSchema,
      z.any().meta({ description: ' The source pattern for a URL rewrite or redirect rule. ' }),
    ),
    target: z.intersection(
      TargetSchema,
      z.any().meta({ description: ' The target pattern for a URL rewrite or redirect rule. ' }),
    ),
    status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p> The status code for a URL rewrite or redirect rule. </p> <dl> <dt>200</dt> <dd> <p>Represents a 200 rewrite rule.</p> </dd> <dt>301</dt> <dd> <p>Represents a 301 (moved pemanently) redirect rule. This and all future requests should be directed to the target URL. </p> </dd> <dt>302</dt> <dd> <p>Represents a 302 temporary redirect rule.</p> </dd> <dt>404</dt> <dd> <p>Represents a 404 redirect rule.</p> </dd> <dt>404-200</dt> <dd> <p>Represents a 404 rewrite rule.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    condition: z
      .intersection(
        ConditionSchema,
        z
          .any()
          .meta({
            description:
              ' The condition for a URL rewrite or redirect rule, such as a country code. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes a custom rewrite or redirect rule. ' })
  .meta({ ref: 'CustomRule' })

export type CustomRule = z.infer<typeof CustomRuleSchema>

export const CustomRulesSchema = z.array(CustomRuleSchema).meta({ ref: 'CustomRules' })

export type CustomRules = z.infer<typeof CustomRulesSchema>

export const LastDeployTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'LastDeployTime' })

export type LastDeployTime = z.infer<typeof LastDeployTimeSchema>

export const ThumbnailUrlSchema = z.string().min(1).max(2000).meta({ ref: 'ThumbnailUrl' })

export type ThumbnailUrl = z.infer<typeof ThumbnailUrlSchema>

export const BranchNameSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(255)
  .meta({ ref: 'BranchName' })

export type BranchName = z.infer<typeof BranchNameSchema>

export const ProductionBranchSchema = z
  .object({
    lastDeployTime: z
      .intersection(
        LastDeployTimeSchema,
        z.any().meta({ description: ' The last deploy time of the production branch. ' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: ' The status of the production branch. ' }),
      )
      .exactOptional(),
    thumbnailUrl: z
      .intersection(
        ThumbnailUrlSchema,
        z.any().meta({ description: ' The thumbnail URL for the production branch. ' }),
      )
      .exactOptional(),
    branchName: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: ' The branch name for the production branch. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Describes the information about a production branch for an Amplify app. ',
  })
  .meta({ ref: 'ProductionBranch' })

export type ProductionBranch = z.infer<typeof ProductionBranchSchema>

export const BuildSpecSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(25000)
  .meta({ description: ' The build specification (build spec) file for an Amplify app build. ' })
  .meta({ ref: 'BuildSpec' })

export type BuildSpec = z.infer<typeof BuildSpecSchema>

export const CustomHeadersSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .min(0)
  .max(25000)
  .meta({ ref: 'CustomHeaders' })

export type CustomHeaders = z.infer<typeof CustomHeadersSchema>

export const EnableAutoBranchCreationSchema = z.boolean().meta({ ref: 'EnableAutoBranchCreation' })

export type EnableAutoBranchCreation = z.infer<typeof EnableAutoBranchCreationSchema>

export const AutoBranchCreationPatternSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(2048)
  .meta({ ref: 'AutoBranchCreationPattern' })

export type AutoBranchCreationPattern = z.infer<typeof AutoBranchCreationPatternSchema>

export const AutoBranchCreationPatternsSchema = z
  .array(AutoBranchCreationPatternSchema)
  .meta({ ref: 'AutoBranchCreationPatterns' })

export type AutoBranchCreationPatterns = z.infer<typeof AutoBranchCreationPatternsSchema>

export const StageSchema = z
  .enum(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST'])
  .meta({ ref: 'Stage' })

export type Stage = z.infer<typeof StageSchema>

export const FrameworkSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'Framework' })

export type Framework = z.infer<typeof FrameworkSchema>

export const EnableAutoBuildSchema = z.boolean().meta({ ref: 'EnableAutoBuild' })

export type EnableAutoBuild = z.infer<typeof EnableAutoBuildSchema>

export const EnablePerformanceModeSchema = z.boolean().meta({ ref: 'EnablePerformanceMode' })

export type EnablePerformanceMode = z.infer<typeof EnablePerformanceModeSchema>

export const EnablePullRequestPreviewSchema = z.boolean().meta({ ref: 'EnablePullRequestPreview' })

export type EnablePullRequestPreview = z.infer<typeof EnablePullRequestPreviewSchema>

export const PullRequestEnvironmentNameSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(20)
  .meta({ ref: 'PullRequestEnvironmentName' })

export type PullRequestEnvironmentName = z.infer<typeof PullRequestEnvironmentNameSchema>

export const AutoBranchCreationConfigSchema = z
  .object({
    stage: z
      .intersection(
        StageSchema,
        z.any().meta({ description: ' Describes the current stage for the autocreated branch. ' }),
      )
      .exactOptional(),
    framework: z
      .intersection(
        FrameworkSchema,
        z.any().meta({ description: ' The framework for the autocreated branch. ' }),
      )
      .exactOptional(),
    enableAutoBuild: z
      .intersection(
        EnableAutoBuildSchema,
        z.any().meta({ description: ' Enables auto building for the autocreated branch. ' }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariablesSchema,
        z.any().meta({ description: ' The environment variables for the autocreated branch. ' }),
      )
      .exactOptional(),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The basic authorization credentials for the autocreated branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    enableBasicAuth: z
      .intersection(
        EnableBasicAuthSchema,
        z.any().meta({ description: ' Enables basic authorization for the autocreated branch. ' }),
      )
      .exactOptional(),
    enablePerformanceMode: z
      .intersection(
        EnablePerformanceModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          }),
      )
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z
          .any()
          .meta({
            description: ' The build specification (build spec) for the autocreated branch. ',
          }),
      )
      .exactOptional(),
    enablePullRequestPreview: z
      .intersection(
        EnablePullRequestPreviewSchema,
        z
          .any()
          .meta({ description: ' Enables pull request previews for the autocreated branch. ' }),
      )
      .exactOptional(),
    pullRequestEnvironmentName: z
      .intersection(
        PullRequestEnvironmentNameSchema,
        z.any().meta({ description: ' The Amplify environment name for the pull request. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes the automated branch creation configuration. ' })
  .meta({ ref: 'AutoBranchCreationConfig' })

export type AutoBranchCreationConfig = z.infer<typeof AutoBranchCreationConfigSchema>

export const RepositoryCloneMethodSchema = z
  .enum(['SSH', 'TOKEN', 'SIGV4'])
  .meta({ ref: 'RepositoryCloneMethod' })

export type RepositoryCloneMethod = z.infer<typeof RepositoryCloneMethodSchema>

export const AppSchema = z
  .object({
    appId: z.intersection(
      AppIdSchema,
      z.any().meta({ description: ' The unique ID of the Amplify app. ' }),
    ),
    appArn: z.intersection(
      AppArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) of the Amplify app. ' }),
    ),
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: ' The name for the Amplify app. ' }),
    ),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: ' The tag for the Amplify app. ' }))
      .exactOptional(),
    description: z.intersection(
      DescriptionSchema,
      z.any().meta({ description: ' The description for the Amplify app. ' }),
    ),
    repository: z.intersection(
      RepositorySchema,
      z.any().meta({ description: ' The Git repository for the Amplify app. ' }),
    ),
    platform: z.intersection(
      PlatformSchema,
      z
        .any()
        .meta({
          description:
            " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
        }),
    ),
    createTime: z.intersection(
      CreateTimeSchema,
      z.any().meta({ description: ' Creates a date and time for the Amplify app. ' }),
    ),
    updateTime: z.intersection(
      UpdateTimeSchema,
      z.any().meta({ description: ' Updates the date and time for the Amplify app. ' }),
    ),
    iamServiceRoleArn: z
      .intersection(
        ServiceRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) of the Amplify app. ',
          }),
      )
      .exactOptional(),
    environmentVariables: z.intersection(
      EnvironmentVariablesSchema,
      z.any().meta({ description: ' The environment variables for the Amplify app. ' }),
    ),
    defaultDomain: z.intersection(
      DefaultDomainSchema,
      z.any().meta({ description: ' The default domain for the Amplify app. ' }),
    ),
    enableBranchAutoBuild: z.intersection(
      EnableBranchAutoBuildSchema,
      z.any().meta({ description: ' Enables the auto-building of branches for the Amplify app. ' }),
    ),
    enableBranchAutoDeletion: z
      .intersection(
        EnableBranchAutoDeletionSchema,
        z
          .any()
          .meta({
            description:
              ' Automatically disconnect a branch in the Amplify Console when you delete a branch from your Git repository. ',
          }),
      )
      .exactOptional(),
    enableBasicAuth: z.intersection(
      EnableBasicAuthSchema,
      z
        .any()
        .meta({ description: " Enables basic authorization for the Amplify app's branches. " }),
    ),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The basic authorization credentials for branches for the Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    customRules: z
      .intersection(
        CustomRulesSchema,
        z
          .any()
          .meta({
            description: ' Describes the custom redirect and rewrite rules for the Amplify app. ',
          }),
      )
      .exactOptional(),
    productionBranch: z
      .intersection(
        ProductionBranchSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the information about a production branch of the Amplify app. ',
          }),
      )
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the content of the build specification (build spec) for the Amplify app. ',
          }),
      )
      .exactOptional(),
    customHeaders: z
      .intersection(
        CustomHeadersSchema,
        z.any().meta({ description: 'Describes the custom HTTP headers for the Amplify app.' }),
      )
      .exactOptional(),
    enableAutoBranchCreation: z
      .intersection(
        EnableAutoBranchCreationSchema,
        z.any().meta({ description: ' Enables automated branch creation for the Amplify app. ' }),
      )
      .exactOptional(),
    autoBranchCreationPatterns: z
      .intersection(
        AutoBranchCreationPatternsSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the automated branch creation glob patterns for the Amplify app. ',
          }),
      )
      .exactOptional(),
    autoBranchCreationConfig: z
      .intersection(
        AutoBranchCreationConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the automated branch creation configuration for the Amplify app. ',
          }),
      )
      .exactOptional(),
    repositoryCloneMethod: z
      .intersection(
        RepositoryCloneMethodSchema,
        z
          .any()
          .meta({
            description:
              '<note> <p>This is for internal use.</p> </note> <p>The Amplify service uses this parameter to specify the authentication protocol to use to access the Git repository for an Amplify app. Amplify specifies <code>TOKEN</code> for a GitHub repository, <code>SIGV4</code> for an Amazon Web Services CodeCommit repository, and <code>SSH</code> for GitLab and Bitbucket repositories.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Represents the different branches of a repository for building, deploying, and hosting an Amplify app. ',
  })
  .meta({ ref: 'App' })

export type App = z.infer<typeof AppSchema>

export const CreateAppResultSchema = z.object({ app: AppSchema }).meta({ ref: 'CreateAppResult' })

export type CreateAppResult = z.infer<typeof CreateAppResultSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const InternalFailureExceptionSchema = z.any().meta({ ref: 'InternalFailureException' })

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DependentServiceFailureExceptionSchema = z
  .any()
  .meta({ ref: 'DependentServiceFailureException' })

export type DependentServiceFailureException = z.infer<
  typeof DependentServiceFailureExceptionSchema
>

export const BackendEnvironmentArnSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .min(0)
  .max(1000)
  .meta({ ref: 'BackendEnvironmentArn' })

export type BackendEnvironmentArn = z.infer<typeof BackendEnvironmentArnSchema>

export const EnvironmentNameSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(255)
  .meta({ ref: 'EnvironmentName' })

export type EnvironmentName = z.infer<typeof EnvironmentNameSchema>

export const StackNameSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(255)
  .meta({ ref: 'StackName' })

export type StackName = z.infer<typeof StackNameSchema>

export const DeploymentArtifactsSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(1000)
  .meta({ ref: 'DeploymentArtifacts' })

export type DeploymentArtifacts = z.infer<typeof DeploymentArtifactsSchema>

export const BackendEnvironmentSchema = z
  .object({
    backendEnvironmentArn: z.intersection(
      BackendEnvironmentArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
        }),
    ),
    environmentName: z.intersection(
      EnvironmentNameSchema,
      z
        .any()
        .meta({
          description: ' The name for a backend environment that is part of an Amplify app. ',
        }),
    ),
    stackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({ description: ' The AWS CloudFormation stack name of a backend environment. ' }),
      )
      .exactOptional(),
    deploymentArtifacts: z
      .intersection(
        DeploymentArtifactsSchema,
        z.any().meta({ description: ' The name of deployment artifacts. ' }),
      )
      .exactOptional(),
    createTime: z.intersection(
      CreateTimeSchema,
      z
        .any()
        .meta({
          description:
            ' The creation date and time for a backend environment that is part of an Amplify app. ',
        }),
    ),
    updateTime: z.intersection(
      UpdateTimeSchema,
      z
        .any()
        .meta({
          description:
            ' The last updated date and time for a backend environment that is part of an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' Describes the backend environment for an Amplify app. ' })
  .meta({ ref: 'BackendEnvironment' })

export type BackendEnvironment = z.infer<typeof BackendEnvironmentSchema>

export const CreateBackendEnvironmentResultSchema = z
  .object({
    backendEnvironment: z.intersection(
      BackendEnvironmentSchema,
      z.any().meta({ description: ' Describes the backend environment for an Amplify app. ' }),
    ),
  })
  .meta({ description: ' The result structure for the create backend environment request. ' })
  .meta({ ref: 'CreateBackendEnvironmentResult' })

export type CreateBackendEnvironmentResult = z.infer<typeof CreateBackendEnvironmentResultSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const BranchArnSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(1000)
  .meta({ ref: 'BranchArn' })

export type BranchArn = z.infer<typeof BranchArnSchema>

export const DisplayNameSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'DisplayName' })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const EnableNotificationSchema = z.boolean().meta({ ref: 'EnableNotification' })

export type EnableNotification = z.infer<typeof EnableNotificationSchema>

export const CustomDomainSchema = z.string().max(255).meta({ ref: 'CustomDomain' })

export type CustomDomain = z.infer<typeof CustomDomainSchema>

export const CustomDomainsSchema = z
  .array(CustomDomainSchema)
  .max(255)
  .meta({ ref: 'CustomDomains' })

export type CustomDomains = z.infer<typeof CustomDomainsSchema>

export const ActiveJobIdSchema = z.string().max(1000).meta({ ref: 'ActiveJobId' })

export type ActiveJobId = z.infer<typeof ActiveJobIdSchema>

export const TotalNumberOfJobsSchema = z.string().max(1000).meta({ ref: 'TotalNumberOfJobs' })

export type TotalNumberOfJobs = z.infer<typeof TotalNumberOfJobsSchema>

export const TTLSchema = z
  .string()
  .regex(/\d*/)
  .min(0)
  .max(32)
  .meta({ description: ' The content Time to Live (TTL) for the website in seconds. ' })
  .meta({ ref: 'TTL' })

export type TTL = z.infer<typeof TTLSchema>

export const AssociatedResourceSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ ref: 'AssociatedResource' })

export type AssociatedResource = z.infer<typeof AssociatedResourceSchema>

export const AssociatedResourcesSchema = z
  .array(AssociatedResourceSchema)
  .meta({ ref: 'AssociatedResources' })

export type AssociatedResources = z.infer<typeof AssociatedResourcesSchema>

export const BranchSchema = z
  .object({
    branchArn: z.intersection(
      BranchArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) for a branch that is part of an Amplify app. ',
        }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: ' The name for the branch that is part of an Amplify app. ' }),
    ),
    description: z.intersection(
      DescriptionSchema,
      z
        .any()
        .meta({ description: ' The description for the branch that is part of an Amplify app. ' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: ' The tag for the branch of an Amplify app. ' }),
      )
      .exactOptional(),
    stage: z.intersection(
      StageSchema,
      z
        .any()
        .meta({
          description: ' The current stage for the branch that is part of an Amplify app. ',
        }),
    ),
    displayName: z.intersection(
      DisplayNameSchema,
      z
        .any()
        .meta({
          description:
            ' The display name for the branch. This is used as the default domain prefix. ',
        }),
    ),
    enableNotification: z.intersection(
      EnableNotificationSchema,
      z
        .any()
        .meta({
          description: ' Enables notifications for a branch that is part of an Amplify app. ',
        }),
    ),
    createTime: z.intersection(
      CreateTimeSchema,
      z
        .any()
        .meta({
          description: ' The creation date and time for a branch that is part of an Amplify app. ',
        }),
    ),
    updateTime: z.intersection(
      UpdateTimeSchema,
      z
        .any()
        .meta({
          description:
            ' The last updated date and time for a branch that is part of an Amplify app. ',
        }),
    ),
    environmentVariables: z.intersection(
      EnvironmentVariablesSchema,
      z
        .any()
        .meta({
          description: ' The environment variables specific to a branch of an Amplify app. ',
        }),
    ),
    enableAutoBuild: z.intersection(
      EnableAutoBuildSchema,
      z
        .any()
        .meta({ description: ' Enables auto-building on push for a branch of an Amplify app. ' }),
    ),
    customDomains: z.intersection(
      CustomDomainsSchema,
      z.any().meta({ description: ' The custom domains for a branch of an Amplify app. ' }),
    ),
    framework: z.intersection(
      FrameworkSchema,
      z.any().meta({ description: ' The framework for a branch of an Amplify app. ' }),
    ),
    activeJobId: z.intersection(
      ActiveJobIdSchema,
      z.any().meta({ description: ' The ID of the active job for a branch of an Amplify app. ' }),
    ),
    totalNumberOfJobs: z.intersection(
      TotalNumberOfJobsSchema,
      z.any().meta({ description: ' The total number of jobs that are part of an Amplify app. ' }),
    ),
    enableBasicAuth: z.intersection(
      EnableBasicAuthSchema,
      z
        .any()
        .meta({ description: ' Enables basic authorization for a branch of an Amplify app. ' }),
    ),
    enablePerformanceMode: z
      .intersection(
        EnablePerformanceModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          }),
      )
      .exactOptional(),
    thumbnailUrl: z
      .intersection(
        ThumbnailUrlSchema,
        z.any().meta({ description: ' The thumbnail URL for the branch of an Amplify app. ' }),
      )
      .exactOptional(),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The basic authorization credentials for a branch of an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z
          .any()
          .meta({
            description:
              ' The build specification (build spec) content for the branch of an Amplify app. ',
          }),
      )
      .exactOptional(),
    ttl: z.intersection(
      TTLSchema,
      z.any().meta({ description: ' The content Time to Live (TTL) for the website in seconds. ' }),
    ),
    associatedResources: z
      .intersection(
        AssociatedResourcesSchema,
        z
          .any()
          .meta({ description: ' A list of custom resources that are linked to this branch. ' }),
      )
      .exactOptional(),
    enablePullRequestPreview: z.intersection(
      EnablePullRequestPreviewSchema,
      z.any().meta({ description: ' Enables pull request previews for the branch. ' }),
    ),
    pullRequestEnvironmentName: z
      .intersection(
        PullRequestEnvironmentNameSchema,
        z.any().meta({ description: ' The Amplify environment name for the pull request. ' }),
      )
      .exactOptional(),
    destinationBranch: z
      .intersection(
        BranchNameSchema,
        z
          .any()
          .meta({
            description: ' The destination branch if the branch is a pull request branch. ',
          }),
      )
      .exactOptional(),
    sourceBranch: z
      .intersection(
        BranchNameSchema,
        z
          .any()
          .meta({ description: ' The source branch if the branch is a pull request branch. ' }),
      )
      .exactOptional(),
    backendEnvironmentArn: z
      .intersection(
        BackendEnvironmentArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' The branch for an Amplify app, which maps to a third-party repository branch. ',
  })
  .meta({ ref: 'Branch' })

export type Branch = z.infer<typeof BranchSchema>

export const CreateBranchResultSchema = z
  .object({
    branch: z.intersection(
      BranchSchema,
      z
        .any()
        .meta({
          description:
            ' Describes the branch for an Amplify app, which maps to a third-party repository branch. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for create branch request. ' })
  .meta({ ref: 'CreateBranchResult' })

export type CreateBranchResult = z.infer<typeof CreateBranchResultSchema>

export const JobIdSchema = z
  .string()
  .regex(/[0-9]+/)
  .max(255)
  .meta({ ref: 'JobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const UploadUrlSchema = z.string().max(1000).meta({ ref: 'UploadUrl' })

export type UploadUrl = z.infer<typeof UploadUrlSchema>

export const FileUploadUrlsSchema = z
  .record(z.string(), UploadUrlSchema)
  .meta({ ref: 'FileUploadUrls' })

export type FileUploadUrls = z.infer<typeof FileUploadUrlsSchema>

export const CreateDeploymentResultSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description: ' The job ID for this deployment. will supply to start deployment api. ',
          }),
      )
      .exactOptional(),
    fileUploadUrls: z.intersection(
      FileUploadUrlsSchema,
      z
        .any()
        .meta({
          description:
            ' When the <code>fileMap</code> argument is provided in the request, <code>fileUploadUrls</code> will contain a map of file names to upload URLs. ',
        }),
    ),
    zipUploadUrl: z.intersection(
      UploadUrlSchema,
      z
        .any()
        .meta({
          description:
            ' When the <code>fileMap</code> argument is not provided in the request, this <code>zipUploadUrl</code> is returned. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the create a new deployment request. ' })
  .meta({ ref: 'CreateDeploymentResult' })

export type CreateDeploymentResult = z.infer<typeof CreateDeploymentResultSchema>

export const MD5HashSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(32)
  .meta({ ref: 'MD5Hash' })

export type MD5Hash = z.infer<typeof MD5HashSchema>

export const DomainAssociationArnSchema = z.string().max(1000).meta({ ref: 'DomainAssociationArn' })

export type DomainAssociationArn = z.infer<typeof DomainAssociationArnSchema>

export const DomainNameSchema = z
  .string()
  .regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/)
  .max(64)
  .meta({ ref: 'DomainName' })

export type DomainName = z.infer<typeof DomainNameSchema>

export const EnableAutoSubDomainSchema = z.boolean().meta({ ref: 'EnableAutoSubDomain' })

export type EnableAutoSubDomain = z.infer<typeof EnableAutoSubDomainSchema>

export const AutoSubDomainCreationPatternSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(2048)
  .meta({ ref: 'AutoSubDomainCreationPattern' })

export type AutoSubDomainCreationPattern = z.infer<typeof AutoSubDomainCreationPatternSchema>

export const AutoSubDomainCreationPatternsSchema = z
  .array(AutoSubDomainCreationPatternSchema)
  .meta({ ref: 'AutoSubDomainCreationPatterns' })

export type AutoSubDomainCreationPatterns = z.infer<typeof AutoSubDomainCreationPatternsSchema>

export const AutoSubDomainIAMRoleSchema = z
  .string()
  .regex(/^$|^arn:aws:iam::\d{12}:role.+/)
  .max(1000)
  .meta({ ref: 'AutoSubDomainIAMRole' })

export type AutoSubDomainIAMRole = z.infer<typeof AutoSubDomainIAMRoleSchema>

export const DomainStatusSchema = z
  .enum([
    'PENDING_VERIFICATION',
    'IN_PROGRESS',
    'AVAILABLE',
    'PENDING_DEPLOYMENT',
    'FAILED',
    'CREATING',
    'REQUESTING_CERTIFICATE',
    'UPDATING',
  ])
  .meta({ ref: 'DomainStatus' })

export type DomainStatus = z.infer<typeof DomainStatusSchema>

export const StatusReasonSchema = z.string().max(1000).meta({ ref: 'StatusReason' })

export type StatusReason = z.infer<typeof StatusReasonSchema>

export const CertificateVerificationDNSRecordSchema = z
  .string()
  .max(1000)
  .meta({ ref: 'CertificateVerificationDNSRecord' })

export type CertificateVerificationDNSRecord = z.infer<
  typeof CertificateVerificationDNSRecordSchema
>

export const DomainPrefixSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'DomainPrefix' })

export type DomainPrefix = z.infer<typeof DomainPrefixSchema>

export const SubDomainSettingSchema = z
  .object({
    prefix: z.intersection(
      DomainPrefixSchema,
      z.any().meta({ description: ' The prefix setting for the subdomain. ' }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: ' The branch name setting for the subdomain. ' }),
    ),
  })
  .meta({ description: ' Describes the settings for the subdomain. ' })
  .meta({ ref: 'SubDomainSetting' })

export type SubDomainSetting = z.infer<typeof SubDomainSettingSchema>

export const VerifiedSchema = z.boolean().meta({ ref: 'Verified' })

export type Verified = z.infer<typeof VerifiedSchema>

export const DNSRecordSchema = z.string().max(1000).meta({ ref: 'DNSRecord' })

export type DNSRecord = z.infer<typeof DNSRecordSchema>

export const SubDomainSchema = z
  .object({
    subDomainSetting: z.intersection(
      SubDomainSettingSchema,
      z.any().meta({ description: ' Describes the settings for the subdomain. ' }),
    ),
    verified: z.intersection(
      VerifiedSchema,
      z.any().meta({ description: ' The verified status of the subdomain ' }),
    ),
    dnsRecord: z.intersection(
      DNSRecordSchema,
      z.any().meta({ description: ' The DNS record for the subdomain. ' }),
    ),
  })
  .meta({ description: ' The subdomain for the domain association. ' })
  .meta({ ref: 'SubDomain' })

export type SubDomain = z.infer<typeof SubDomainSchema>

export const SubDomainsSchema = z.array(SubDomainSchema).max(500).meta({ ref: 'SubDomains' })

export type SubDomains = z.infer<typeof SubDomainsSchema>

export const DomainAssociationSchema = z
  .object({
    domainAssociationArn: z.intersection(
      DomainAssociationArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) for the domain association. ' }),
    ),
    domainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: ' The name of the domain. ' }),
    ),
    enableAutoSubDomain: z.intersection(
      EnableAutoSubDomainSchema,
      z.any().meta({ description: ' Enables the automated creation of subdomains for branches. ' }),
    ),
    autoSubDomainCreationPatterns: z
      .intersection(
        AutoSubDomainCreationPatternsSchema,
        z.any().meta({ description: ' Sets branch patterns for automatic subdomain creation. ' }),
      )
      .exactOptional(),
    autoSubDomainIAMRole: z
      .intersection(
        AutoSubDomainIAMRoleSchema,
        z
          .any()
          .meta({
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          }),
      )
      .exactOptional(),
    domainStatus: z.intersection(
      DomainStatusSchema,
      z.any().meta({ description: ' The current status of the domain association. ' }),
    ),
    statusReason: z.intersection(
      StatusReasonSchema,
      z
        .any()
        .meta({ description: ' The reason for the current status of the domain association. ' }),
    ),
    certificateVerificationDNSRecord: z
      .intersection(
        CertificateVerificationDNSRecordSchema,
        z.any().meta({ description: ' The DNS record for certificate verification. ' }),
      )
      .exactOptional(),
    subDomains: z.intersection(
      SubDomainsSchema,
      z.any().meta({ description: ' The subdomains for the domain association. ' }),
    ),
  })
  .meta({
    description:
      ' Describes a domain association that associates a custom domain with an Amplify app. ',
  })
  .meta({ ref: 'DomainAssociation' })

export type DomainAssociation = z.infer<typeof DomainAssociationSchema>

export const CreateDomainAssociationResultSchema = z
  .object({
    domainAssociation: z.intersection(
      DomainAssociationSchema,
      z
        .any()
        .meta({
          description:
            ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the create domain association request. ' })
  .meta({ ref: 'CreateDomainAssociationResult' })

export type CreateDomainAssociationResult = z.infer<typeof CreateDomainAssociationResultSchema>

export const WebhookArnSchema = z.string().max(1000).meta({ ref: 'WebhookArn' })

export type WebhookArn = z.infer<typeof WebhookArnSchema>

export const WebhookIdSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'WebhookId' })

export type WebhookId = z.infer<typeof WebhookIdSchema>

export const WebhookUrlSchema = z.string().max(1000).meta({ ref: 'WebhookUrl' })

export type WebhookUrl = z.infer<typeof WebhookUrlSchema>

export const WebhookSchema = z
  .object({
    webhookArn: z.intersection(
      WebhookArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) for the webhook. ' }),
    ),
    webhookId: z.intersection(
      WebhookIdSchema,
      z.any().meta({ description: ' The ID of the webhook. ' }),
    ),
    webhookUrl: z.intersection(
      WebhookUrlSchema,
      z.any().meta({ description: ' The URL of the webhook. ' }),
    ),
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: ' The name for a branch that is part of an Amplify app. ' }),
    ),
    description: z.intersection(
      DescriptionSchema,
      z.any().meta({ description: ' The description for a webhook. ' }),
    ),
    createTime: z.intersection(
      CreateTimeSchema,
      z.any().meta({ description: ' The create date and time for a webhook. ' }),
    ),
    updateTime: z.intersection(
      UpdateTimeSchema,
      z.any().meta({ description: ' Updates the date and time for a webhook. ' }),
    ),
  })
  .meta({ description: ' Describes a webhook that connects repository events to an Amplify app. ' })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const CreateWebhookResultSchema = z
  .object({
    webhook: z.intersection(
      WebhookSchema,
      z
        .any()
        .meta({
          description: ' Describes a webhook that connects repository events to an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the create webhook request. ' })
  .meta({ ref: 'CreateWebhookResult' })

export type CreateWebhookResult = z.infer<typeof CreateWebhookResultSchema>

export const DeleteAppResultSchema = z
  .object({ app: AppSchema })
  .meta({ description: ' The result structure for the delete app request. ' })
  .meta({ ref: 'DeleteAppResult' })

export type DeleteAppResult = z.infer<typeof DeleteAppResultSchema>

export const DeleteBackendEnvironmentResultSchema = z
  .object({
    backendEnvironment: z.intersection(
      BackendEnvironmentSchema,
      z.any().meta({ description: ' Describes the backend environment for an Amplify app. ' }),
    ),
  })
  .meta({ description: ' The result structure of the delete backend environment result. ' })
  .meta({ ref: 'DeleteBackendEnvironmentResult' })

export type DeleteBackendEnvironmentResult = z.infer<typeof DeleteBackendEnvironmentResultSchema>

export const DeleteBranchResultSchema = z
  .object({
    branch: z.intersection(
      BranchSchema,
      z
        .any()
        .meta({
          description:
            ' The branch for an Amplify app, which maps to a third-party repository branch. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the delete branch request. ' })
  .meta({ ref: 'DeleteBranchResult' })

export type DeleteBranchResult = z.infer<typeof DeleteBranchResultSchema>

export const DeleteDomainAssociationResultSchema = z
  .object({ domainAssociation: DomainAssociationSchema })
  .meta({ ref: 'DeleteDomainAssociationResult' })

export type DeleteDomainAssociationResult = z.infer<typeof DeleteDomainAssociationResultSchema>

export const JobArnSchema = z.string().max(1000).meta({ ref: 'JobArn' })

export type JobArn = z.infer<typeof JobArnSchema>

export const CommitIdSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'CommitId' })

export type CommitId = z.infer<typeof CommitIdSchema>

export const CommitMessageSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(10000)
  .meta({ ref: 'CommitMessage' })

export type CommitMessage = z.infer<typeof CommitMessageSchema>

export const CommitTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'CommitTime' })

export type CommitTime = z.infer<typeof CommitTimeSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'StartTime' })

export type StartTime = z.infer<typeof StartTimeSchema>

export const JobStatusSchema = z
  .enum(['PENDING', 'PROVISIONING', 'RUNNING', 'FAILED', 'SUCCEED', 'CANCELLING', 'CANCELLED'])
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'EndTime' })

export type EndTime = z.infer<typeof EndTimeSchema>

export const JobTypeSchema = z
  .enum(['RELEASE', 'RETRY', 'MANUAL', 'WEB_HOOK'])
  .meta({ ref: 'JobType' })

export type JobType = z.infer<typeof JobTypeSchema>

export const JobSummarySchema = z
  .object({
    jobArn: z.intersection(
      JobArnSchema,
      z.any().meta({ description: ' The Amazon Resource Name (ARN) for the job. ' }),
    ),
    jobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: ' The unique ID for the job. ' }),
    ),
    commitId: z.intersection(
      CommitIdSchema,
      z
        .any()
        .meta({
          description: ' The commit ID from a third-party repository provider for the job. ',
        }),
    ),
    commitMessage: z.intersection(
      CommitMessageSchema,
      z
        .any()
        .meta({
          description: ' The commit message from a third-party repository provider for the job. ',
        }),
    ),
    commitTime: z.intersection(
      CommitTimeSchema,
      z.any().meta({ description: ' The commit date and time for the job. ' }),
    ),
    startTime: z.intersection(
      StartTimeSchema,
      z.any().meta({ description: ' The start date and time for the job. ' }),
    ),
    status: z.intersection(
      JobStatusSchema,
      z.any().meta({ description: ' The current status for the job. ' }),
    ),
    endTime: z
      .intersection(
        EndTimeSchema,
        z.any().meta({ description: ' The end date and time for the job. ' }),
      )
      .exactOptional(),
    jobType: z.intersection(
      JobTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The type for the job. If the value is <code>RELEASE</code>, the job was manually released from its source by using the <code>StartJob</code> API. If the value is <code>RETRY</code>, the job was manually retried using the <code>StartJob</code> API. If the value is <code>WEB_HOOK</code>, the job was automatically triggered by webhooks. ',
        }),
    ),
  })
  .meta({ description: ' Describes the summary for an execution job for an Amplify app. ' })
  .meta({ ref: 'JobSummary' })

export type JobSummary = z.infer<typeof JobSummarySchema>

export const DeleteJobResultSchema = z
  .object({ jobSummary: JobSummarySchema })
  .meta({ description: ' The result structure for the delete job request. ' })
  .meta({ ref: 'DeleteJobResult' })

export type DeleteJobResult = z.infer<typeof DeleteJobResultSchema>

export const DeleteWebhookResultSchema = z
  .object({
    webhook: z.intersection(
      WebhookSchema,
      z
        .any()
        .meta({
          description: ' Describes a webhook that connects repository events to an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the delete webhook request. ' })
  .meta({ ref: 'DeleteWebhookResult' })

export type DeleteWebhookResult = z.infer<typeof DeleteWebhookResultSchema>

export const LogUrlSchema = z.string().max(1000).meta({ ref: 'LogUrl' })

export type LogUrl = z.infer<typeof LogUrlSchema>

export const GenerateAccessLogsResultSchema = z
  .object({
    logUrl: z
      .intersection(
        LogUrlSchema,
        z.any().meta({ description: ' The pre-signed URL for the requested access logs. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for the generate access logs request. ' })
  .meta({ ref: 'GenerateAccessLogsResult' })

export type GenerateAccessLogsResult = z.infer<typeof GenerateAccessLogsResultSchema>

export const GetAppResultSchema = z.object({ app: AppSchema }).meta({ ref: 'GetAppResult' })

export type GetAppResult = z.infer<typeof GetAppResultSchema>

export const ArtifactIdSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'ArtifactId' })

export type ArtifactId = z.infer<typeof ArtifactIdSchema>

export const ArtifactUrlSchema = z.string().max(1000).meta({ ref: 'ArtifactUrl' })

export type ArtifactUrl = z.infer<typeof ArtifactUrlSchema>

export const GetArtifactUrlResultSchema = z
  .object({
    artifactId: z.intersection(
      ArtifactIdSchema,
      z.any().meta({ description: ' The unique ID for an artifact. ' }),
    ),
    artifactUrl: z.intersection(
      ArtifactUrlSchema,
      z.any().meta({ description: ' The presigned URL for the artifact. ' }),
    ),
  })
  .meta({ description: ' Returns the result structure for the get artifact request. ' })
  .meta({ ref: 'GetArtifactUrlResult' })

export type GetArtifactUrlResult = z.infer<typeof GetArtifactUrlResultSchema>

export const GetBackendEnvironmentResultSchema = z
  .object({
    backendEnvironment: z.intersection(
      BackendEnvironmentSchema,
      z.any().meta({ description: ' Describes the backend environment for an Amplify app. ' }),
    ),
  })
  .meta({ description: ' The result structure for the get backend environment result. ' })
  .meta({ ref: 'GetBackendEnvironmentResult' })

export type GetBackendEnvironmentResult = z.infer<typeof GetBackendEnvironmentResultSchema>

export const GetBranchResultSchema = z
  .object({ branch: BranchSchema })
  .meta({ ref: 'GetBranchResult' })

export type GetBranchResult = z.infer<typeof GetBranchResultSchema>

export const GetDomainAssociationResultSchema = z
  .object({
    domainAssociation: z.intersection(
      DomainAssociationSchema,
      z
        .any()
        .meta({
          description:
            ' Describes the structure of a domain association, which associates a custom domain with an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the get domain association request. ' })
  .meta({ ref: 'GetDomainAssociationResult' })

export type GetDomainAssociationResult = z.infer<typeof GetDomainAssociationResultSchema>

export const StepNameSchema = z.string().max(255).meta({ ref: 'StepName' })

export type StepName = z.infer<typeof StepNameSchema>

export const ArtifactsUrlSchema = z.string().max(1000).meta({ ref: 'ArtifactsUrl' })

export type ArtifactsUrl = z.infer<typeof ArtifactsUrlSchema>

export const TestArtifactsUrlSchema = z.string().max(1000).meta({ ref: 'TestArtifactsUrl' })

export type TestArtifactsUrl = z.infer<typeof TestArtifactsUrlSchema>

export const TestConfigUrlSchema = z.string().max(1000).meta({ ref: 'TestConfigUrl' })

export type TestConfigUrl = z.infer<typeof TestConfigUrlSchema>

export const ScreenshotsSchema = z
  .record(z.string(), ThumbnailUrlSchema)
  .meta({ ref: 'Screenshots' })

export type Screenshots = z.infer<typeof ScreenshotsSchema>

export const ContextSchema = z.string().meta({ ref: 'Context' })

export type Context = z.infer<typeof ContextSchema>

export const StepSchema = z
  .object({
    stepName: z.intersection(
      StepNameSchema,
      z.any().meta({ description: ' The name of the execution step. ' }),
    ),
    startTime: z.intersection(
      StartTimeSchema,
      z.any().meta({ description: ' The start date and time of the execution step. ' }),
    ),
    status: z.intersection(
      JobStatusSchema,
      z.any().meta({ description: ' The status of the execution step. ' }),
    ),
    endTime: z.intersection(
      EndTimeSchema,
      z.any().meta({ description: ' The end date and time of the execution step. ' }),
    ),
    logUrl: z
      .intersection(
        LogUrlSchema,
        z.any().meta({ description: ' The URL to the logs for the execution step. ' }),
      )
      .exactOptional(),
    artifactsUrl: z
      .intersection(
        ArtifactsUrlSchema,
        z.any().meta({ description: ' The URL to the artifact for the execution step. ' }),
      )
      .exactOptional(),
    testArtifactsUrl: z
      .intersection(
        TestArtifactsUrlSchema,
        z.any().meta({ description: ' The URL to the test artifact for the execution step. ' }),
      )
      .exactOptional(),
    testConfigUrl: z
      .intersection(
        TestConfigUrlSchema,
        z
          .any()
          .meta({ description: ' The URL to the test configuration for the execution step. ' }),
      )
      .exactOptional(),
    screenshots: z
      .intersection(
        ScreenshotsSchema,
        z
          .any()
          .meta({
            description: ' The list of screenshot URLs for the execution step, if relevant. ',
          }),
      )
      .exactOptional(),
    statusReason: z
      .intersection(
        StatusReasonSchema,
        z.any().meta({ description: ' The reason for the current step status. ' }),
      )
      .exactOptional(),
    context: z
      .intersection(
        ContextSchema,
        z
          .any()
          .meta({
            description:
              ' The context for the current step. Includes a build image if the step is build. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Describes an execution step, for an execution job, for an Amplify app. ' })
  .meta({ ref: 'Step' })

export type Step = z.infer<typeof StepSchema>

export const StepsSchema = z.array(StepSchema).meta({ ref: 'Steps' })

export type Steps = z.infer<typeof StepsSchema>

export const JobSchema = z
  .object({
    summary: z.intersection(
      JobSummarySchema,
      z
        .any()
        .meta({ description: ' Describes the summary for an execution job for an Amplify app. ' }),
    ),
    steps: z.intersection(
      StepsSchema,
      z
        .any()
        .meta({ description: ' The execution steps for an execution job, for an Amplify app. ' }),
    ),
  })
  .meta({ description: ' Describes an execution job for an Amplify app. ' })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const GetJobResultSchema = z.object({ job: JobSchema }).meta({ ref: 'GetJobResult' })

export type GetJobResult = z.infer<typeof GetJobResultSchema>

export const GetWebhookResultSchema = z
  .object({
    webhook: z.intersection(
      WebhookSchema,
      z.any().meta({ description: ' Describes the structure of a webhook. ' }),
    ),
  })
  .meta({ description: ' The result structure for the get webhook request. ' })
  .meta({ ref: 'GetWebhookResult' })

export type GetWebhookResult = z.infer<typeof GetWebhookResultSchema>

export const AppsSchema = z.array(AppSchema).meta({ ref: 'Apps' })

export type Apps = z.infer<typeof AppsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(2000)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAppsResultSchema = z
  .object({
    apps: z.intersection(AppsSchema, z.any().meta({ description: ' A list of Amplify apps. ' })),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. Set to null to start listing apps from start. If non-null, the pagination token is returned in a result. Pass its value in here to list more projects. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for an Amplify app list request. ' })
  .meta({ ref: 'ListAppsResult' })

export type ListAppsResult = z.infer<typeof ListAppsResultSchema>

export const ArtifactFileNameSchema = z.string().max(1000).meta({ ref: 'ArtifactFileName' })

export type ArtifactFileName = z.infer<typeof ArtifactFileNameSchema>

export const ArtifactSchema = z
  .object({
    artifactFileName: z.intersection(
      ArtifactFileNameSchema,
      z.any().meta({ description: ' The file name for the artifact. ' }),
    ),
    artifactId: z.intersection(
      ArtifactIdSchema,
      z.any().meta({ description: ' The unique ID for the artifact. ' }),
    ),
  })
  .meta({ description: ' Describes an artifact. ' })
  .meta({ ref: 'Artifact' })

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactsSchema = z.array(ArtifactSchema).meta({ ref: 'Artifacts' })

export type Artifacts = z.infer<typeof ArtifactsSchema>

export const ListArtifactsResultSchema = z
  .object({
    artifacts: z.intersection(
      ArtifactsSchema,
      z.any().meta({ description: ' A list of artifacts. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for the list artifacts request. ' })
  .meta({ ref: 'ListArtifactsResult' })

export type ListArtifactsResult = z.infer<typeof ListArtifactsResultSchema>

export const BackendEnvironmentsSchema = z
  .array(BackendEnvironmentSchema)
  .meta({ ref: 'BackendEnvironments' })

export type BackendEnvironments = z.infer<typeof BackendEnvironmentsSchema>

export const ListBackendEnvironmentsResultSchema = z
  .object({
    backendEnvironments: z.intersection(
      BackendEnvironmentsSchema,
      z.any().meta({ description: ' The list of backend environments for an Amplify app. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for the list backend environments result. ' })
  .meta({ ref: 'ListBackendEnvironmentsResult' })

export type ListBackendEnvironmentsResult = z.infer<typeof ListBackendEnvironmentsResultSchema>

export const BranchesSchema = z.array(BranchSchema).max(255).meta({ ref: 'Branches' })

export type Branches = z.infer<typeof BranchesSchema>

export const ListBranchesResultSchema = z
  .object({
    branches: z.intersection(
      BranchesSchema,
      z.any().meta({ description: ' A list of branches for an Amplify app. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. If a non-null pagination token is returned in a result, pass its value in another request to retrieve more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for the list branches request. ' })
  .meta({ ref: 'ListBranchesResult' })

export type ListBranchesResult = z.infer<typeof ListBranchesResultSchema>

export const DomainAssociationsSchema = z
  .array(DomainAssociationSchema)
  .max(255)
  .meta({ ref: 'DomainAssociations' })

export type DomainAssociations = z.infer<typeof DomainAssociationsSchema>

export const ListDomainAssociationsResultSchema = z
  .object({
    domainAssociations: z.intersection(
      DomainAssociationsSchema,
      z.any().meta({ description: ' A list of domain associations. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. If non-null, a pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for the list domain association request. ' })
  .meta({ ref: 'ListDomainAssociationsResult' })

export type ListDomainAssociationsResult = z.infer<typeof ListDomainAssociationsResultSchema>

export const JobSummariesSchema = z.array(JobSummarySchema).meta({ ref: 'JobSummaries' })

export type JobSummaries = z.infer<typeof JobSummariesSchema>

export const ListJobsResultSchema = z
  .object({
    jobSummaries: z.intersection(
      JobSummariesSchema,
      z.any().meta({ description: ' The result structure for the list job result request. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. If non-null the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The maximum number of records to list in a single response. ' })
  .meta({ ref: 'ListJobsResult' })

export type ListJobsResult = z.infer<typeof ListJobsResultSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: ' A list of tags for the specified The Amazon Resource Name (ARN). ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The response for the list tags for resource request. ' })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const WebhooksSchema = z.array(WebhookSchema).meta({ ref: 'Webhooks' })

export type Webhooks = z.infer<typeof WebhooksSchema>

export const ListWebhooksResultSchema = z
  .object({
    webhooks: z.intersection(
      WebhooksSchema,
      z.any().meta({ description: ' A list of webhooks. ' }),
    ),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' A pagination token. If non-null, the pagination token is returned in a result. Pass its value in another request to retrieve more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The result structure for the list webhooks request. ' })
  .meta({ ref: 'ListWebhooksResult' })

export type ListWebhooksResult = z.infer<typeof ListWebhooksResultSchema>

export const StartDeploymentResultSchema = z
  .object({
    jobSummary: z.intersection(
      JobSummarySchema,
      z.any().meta({ description: ' The summary for the job. ' }),
    ),
  })
  .meta({ description: ' The result structure for the start a deployment request. ' })
  .meta({ ref: 'StartDeploymentResult' })

export type StartDeploymentResult = z.infer<typeof StartDeploymentResultSchema>

export const StartJobResultSchema = z
  .object({
    jobSummary: z.intersection(
      JobSummarySchema,
      z.any().meta({ description: ' The summary for the job. ' }),
    ),
  })
  .meta({ description: ' The result structure for the run job request. ' })
  .meta({ ref: 'StartJobResult' })

export type StartJobResult = z.infer<typeof StartJobResultSchema>

export const StopJobResultSchema = z
  .object({
    jobSummary: z.intersection(
      JobSummarySchema,
      z.any().meta({ description: ' The summary for the job. ' }),
    ),
  })
  .meta({ description: ' The result structure for the stop job request. ' })
  .meta({ ref: 'StopJobResult' })

export type StopJobResult = z.infer<typeof StopJobResultSchema>

export const TagResourceResponseSchema = z
  .object({})
  .meta({ description: ' The response for the tag resource request. ' })
  .meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z
  .object({})
  .meta({ description: ' The response for the untag resource request. ' })
  .meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateAppResultSchema = z
  .object({
    app: z.intersection(
      AppSchema,
      z.any().meta({ description: ' Represents the updated Amplify app. ' }),
    ),
  })
  .meta({ description: ' The result structure for an Amplify app update request. ' })
  .meta({ ref: 'UpdateAppResult' })

export type UpdateAppResult = z.infer<typeof UpdateAppResultSchema>

export const UpdateBranchResultSchema = z
  .object({
    branch: z.intersection(
      BranchSchema,
      z
        .any()
        .meta({
          description:
            ' The branch for an Amplify app, which maps to a third-party repository branch. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the update branch request. ' })
  .meta({ ref: 'UpdateBranchResult' })

export type UpdateBranchResult = z.infer<typeof UpdateBranchResultSchema>

export const UpdateDomainAssociationResultSchema = z
  .object({
    domainAssociation: z.intersection(
      DomainAssociationSchema,
      z
        .any()
        .meta({
          description:
            ' Describes a domain association, which associates a custom domain with an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the update domain association request. ' })
  .meta({ ref: 'UpdateDomainAssociationResult' })

export type UpdateDomainAssociationResult = z.infer<typeof UpdateDomainAssociationResultSchema>

export const UpdateWebhookResultSchema = z
  .object({
    webhook: z.intersection(
      WebhookSchema,
      z
        .any()
        .meta({
          description: ' Describes a webhook that connects repository events to an Amplify app. ',
        }),
    ),
  })
  .meta({ description: ' The result structure for the update webhook request. ' })
  .meta({ ref: 'UpdateWebhookResult' })

export type UpdateWebhookResult = z.infer<typeof UpdateWebhookResultSchema>

export const AccessTokenSchema = z
  .string()
  .regex(/\(\?s\).\+/)
  .min(1)
  .max(255)
  .meta({ ref: 'AccessToken' })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const OauthTokenSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(1000)
  .meta({ ref: 'OauthToken' })

export type OauthToken = z.infer<typeof OauthTokenSchema>

export const CreateAppRequestSchema = z
  .object({
    name: z.intersection(
      NameSchema,
      z.any().meta({ description: ' The name for an Amplify app. ' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description for an Amplify app. ' }),
      )
      .exactOptional(),
    repository: z
      .intersection(
        RepositorySchema,
        z.any().meta({ description: ' The repository for an Amplify app. ' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({
            description:
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
          }),
      )
      .exactOptional(),
    iamServiceRoleArn: z
      .intersection(
        ServiceRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
          }),
      )
      .exactOptional(),
    oauthToken: z
      .intersection(
        OauthTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
      )
      .exactOptional(),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariablesSchema,
        z.any().meta({ description: ' The environment variables map for an Amplify app. ' }),
      )
      .exactOptional(),
    enableBranchAutoBuild: z
      .intersection(
        EnableBranchAutoBuildSchema,
        z
          .any()
          .meta({ description: ' Enables the auto building of branches for an Amplify app. ' }),
      )
      .exactOptional(),
    enableBranchAutoDeletion: z
      .intersection(
        EnableBranchAutoDeletionSchema,
        z
          .any()
          .meta({
            description:
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
          }),
      )
      .exactOptional(),
    enableBasicAuth: z
      .intersection(
        EnableBasicAuthSchema,
        z
          .any()
          .meta({
            description:
              ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
          }),
      )
      .exactOptional(),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    customRules: z
      .intersection(
        CustomRulesSchema,
        z
          .any()
          .meta({ description: ' The custom rewrite and redirect rules for an Amplify app. ' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: ' The tag for an Amplify app. ' }))
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z.any().meta({ description: ' The build specification (build spec) for an Amplify app. ' }),
      )
      .exactOptional(),
    customHeaders: z
      .intersection(
        CustomHeadersSchema,
        z.any().meta({ description: 'The custom HTTP headers for an Amplify app.' }),
      )
      .exactOptional(),
    enableAutoBranchCreation: z
      .intersection(
        EnableAutoBranchCreationSchema,
        z.any().meta({ description: ' Enables automated branch creation for an Amplify app. ' }),
      )
      .exactOptional(),
    autoBranchCreationPatterns: z
      .intersection(
        AutoBranchCreationPatternsSchema,
        z
          .any()
          .meta({
            description: ' The automated branch creation glob patterns for an Amplify app. ',
          }),
      )
      .exactOptional(),
    autoBranchCreationConfig: z
      .intersection(
        AutoBranchCreationConfigSchema,
        z
          .any()
          .meta({
            description: ' The automated branch creation configuration for an Amplify app. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure used to create apps in Amplify. ' })
  .meta({ ref: 'CreateAppRequest' })

export type CreateAppRequest = z.infer<typeof CreateAppRequestSchema>

export const CreateBackendEnvironmentRequestSchema = z
  .object({
    environmentName: z.intersection(
      EnvironmentNameSchema,
      z.any().meta({ description: ' The name for the backend environment. ' }),
    ),
    stackName: z
      .intersection(
        StackNameSchema,
        z
          .any()
          .meta({ description: ' The AWS CloudFormation stack name of a backend environment. ' }),
      )
      .exactOptional(),
    deploymentArtifacts: z
      .intersection(
        DeploymentArtifactsSchema,
        z.any().meta({ description: ' The name of deployment artifacts. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the backend environment create request. ' })
  .meta({ ref: 'CreateBackendEnvironmentRequest' })

export type CreateBackendEnvironmentRequest = z.infer<typeof CreateBackendEnvironmentRequestSchema>

export const CreateBranchRequestSchema = z
  .object({
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: ' The name for the branch. ' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description for the branch. ' }),
      )
      .exactOptional(),
    stage: z
      .intersection(
        StageSchema,
        z.any().meta({ description: ' Describes the current stage for the branch. ' }),
      )
      .exactOptional(),
    framework: z
      .intersection(
        FrameworkSchema,
        z.any().meta({ description: ' The framework for the branch. ' }),
      )
      .exactOptional(),
    enableNotification: z
      .intersection(
        EnableNotificationSchema,
        z.any().meta({ description: ' Enables notifications for the branch. ' }),
      )
      .exactOptional(),
    enableAutoBuild: z
      .intersection(
        EnableAutoBuildSchema,
        z.any().meta({ description: ' Enables auto building for the branch. ' }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariablesSchema,
        z.any().meta({ description: ' The environment variables for the branch. ' }),
      )
      .exactOptional(),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    enableBasicAuth: z
      .intersection(
        EnableBasicAuthSchema,
        z.any().meta({ description: ' Enables basic authorization for the branch. ' }),
      )
      .exactOptional(),
    enablePerformanceMode: z
      .intersection(
        EnablePerformanceModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: ' The tag for the branch. ' }))
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z.any().meta({ description: ' The build specification (build spec) for the branch. ' }),
      )
      .exactOptional(),
    ttl: z
      .intersection(
        TTLSchema,
        z
          .any()
          .meta({ description: ' The content Time To Live (TTL) for the website in seconds. ' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              ' The display name for a branch. This is used as the default domain prefix. ',
          }),
      )
      .exactOptional(),
    enablePullRequestPreview: z
      .intersection(
        EnablePullRequestPreviewSchema,
        z.any().meta({ description: ' Enables pull request previews for this branch. ' }),
      )
      .exactOptional(),
    pullRequestEnvironmentName: z
      .intersection(
        PullRequestEnvironmentNameSchema,
        z.any().meta({ description: ' The Amplify environment name for the pull request. ' }),
      )
      .exactOptional(),
    backendEnvironmentArn: z
      .intersection(
        BackendEnvironmentArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the create branch request. ' })
  .meta({ ref: 'CreateBranchRequest' })

export type CreateBranchRequest = z.infer<typeof CreateBranchRequestSchema>

export const FileMapSchema = z.record(z.string(), MD5HashSchema).meta({ ref: 'FileMap' })

export type FileMap = z.infer<typeof FileMapSchema>

export const CreateDeploymentRequestSchema = z
  .object({
    fileMap: z
      .intersection(
        FileMapSchema,
        z
          .any()
          .meta({
            description:
              ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the create a new deployment request. ' })
  .meta({ ref: 'CreateDeploymentRequest' })

export type CreateDeploymentRequest = z.infer<typeof CreateDeploymentRequestSchema>

export const SubDomainSettingsSchema = z
  .array(SubDomainSettingSchema)
  .max(500)
  .meta({ ref: 'SubDomainSettings' })

export type SubDomainSettings = z.infer<typeof SubDomainSettingsSchema>

export const CreateDomainAssociationRequestSchema = z
  .object({
    domainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: ' The domain name for the domain association. ' }),
    ),
    enableAutoSubDomain: z
      .intersection(
        EnableAutoSubDomainSchema,
        z
          .any()
          .meta({ description: ' Enables the automated creation of subdomains for branches. ' }),
      )
      .exactOptional(),
    subDomainSettings: z.intersection(
      SubDomainSettingsSchema,
      z.any().meta({ description: ' The setting for the subdomain. ' }),
    ),
    autoSubDomainCreationPatterns: z
      .intersection(
        AutoSubDomainCreationPatternsSchema,
        z
          .any()
          .meta({ description: ' Sets the branch patterns for automatic subdomain creation. ' }),
      )
      .exactOptional(),
    autoSubDomainIAMRole: z
      .intersection(
        AutoSubDomainIAMRoleSchema,
        z
          .any()
          .meta({
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the create domain association request. ' })
  .meta({ ref: 'CreateDomainAssociationRequest' })

export type CreateDomainAssociationRequest = z.infer<typeof CreateDomainAssociationRequestSchema>

export const CreateWebhookRequestSchema = z
  .object({
    branchName: z.intersection(
      BranchNameSchema,
      z.any().meta({ description: ' The name for a branch that is part of an Amplify app. ' }),
    ),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description for a webhook. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the create webhook request. ' })
  .meta({ ref: 'CreateWebhookRequest' })

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const DeleteAppRequestSchema = z
  .object({})
  .meta({ description: ' Describes the request structure for the delete app request. ' })
  .meta({ ref: 'DeleteAppRequest' })

export type DeleteAppRequest = z.infer<typeof DeleteAppRequestSchema>

export const DeleteBackendEnvironmentRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the delete backend environment request. ' })
  .meta({ ref: 'DeleteBackendEnvironmentRequest' })

export type DeleteBackendEnvironmentRequest = z.infer<typeof DeleteBackendEnvironmentRequestSchema>

export const DeleteBranchRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the delete branch request. ' })
  .meta({ ref: 'DeleteBranchRequest' })

export type DeleteBranchRequest = z.infer<typeof DeleteBranchRequestSchema>

export const DeleteDomainAssociationRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the delete domain association request. ' })
  .meta({ ref: 'DeleteDomainAssociationRequest' })

export type DeleteDomainAssociationRequest = z.infer<typeof DeleteDomainAssociationRequestSchema>

export const DeleteJobRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the delete job request. ' })
  .meta({ ref: 'DeleteJobRequest' })

export type DeleteJobRequest = z.infer<typeof DeleteJobRequestSchema>

export const DeleteWebhookRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the delete webhook request. ' })
  .meta({ ref: 'DeleteWebhookRequest' })

export type DeleteWebhookRequest = z.infer<typeof DeleteWebhookRequestSchema>

export const EnvKeySchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'EnvKey' })

export type EnvKey = z.infer<typeof EnvKeySchema>

export const FileNameSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'FileName' })

export type FileName = z.infer<typeof FileNameSchema>

export const GenerateAccessLogsRequestSchema = z
  .object({
    startTime: z
      .intersection(
        StartTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
          }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        EndTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
          }),
      )
      .exactOptional(),
    domainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: ' The name of the domain. ' }),
    ),
  })
  .meta({ description: ' The request structure for the generate access logs request. ' })
  .meta({ ref: 'GenerateAccessLogsRequest' })

export type GenerateAccessLogsRequest = z.infer<typeof GenerateAccessLogsRequestSchema>

export const GetAppRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the get app request. ' })
  .meta({ ref: 'GetAppRequest' })

export type GetAppRequest = z.infer<typeof GetAppRequestSchema>

export const GetArtifactUrlRequestSchema = z
  .object({})
  .meta({ description: ' Returns the request structure for the get artifact request. ' })
  .meta({ ref: 'GetArtifactUrlRequest' })

export type GetArtifactUrlRequest = z.infer<typeof GetArtifactUrlRequestSchema>

export const GetBackendEnvironmentRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the get backend environment request. ' })
  .meta({ ref: 'GetBackendEnvironmentRequest' })

export type GetBackendEnvironmentRequest = z.infer<typeof GetBackendEnvironmentRequestSchema>

export const GetBranchRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the get branch request. ' })
  .meta({ ref: 'GetBranchRequest' })

export type GetBranchRequest = z.infer<typeof GetBranchRequestSchema>

export const GetDomainAssociationRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the get domain association request. ' })
  .meta({ ref: 'GetDomainAssociationRequest' })

export type GetDomainAssociationRequest = z.infer<typeof GetDomainAssociationRequestSchema>

export const GetJobRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the get job request. ' })
  .meta({ ref: 'GetJobRequest' })

export type GetJobRequest = z.infer<typeof GetJobRequestSchema>

export const GetWebhookRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the get webhook request. ' })
  .meta({ ref: 'GetWebhookRequest' })

export type GetWebhookRequest = z.infer<typeof GetWebhookRequestSchema>

export const JobReasonSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(255)
  .meta({ ref: 'JobReason' })

export type JobReason = z.infer<typeof JobReasonSchema>

export const MaxResultsSchema = z.int().min(0).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAppsRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the list apps request. ' })
  .meta({ ref: 'ListAppsRequest' })

export type ListAppsRequest = z.infer<typeof ListAppsRequestSchema>

export const ListArtifactsRequestSchema = z
  .object({})
  .meta({ description: ' Describes the request structure for the list artifacts request. ' })
  .meta({ ref: 'ListArtifactsRequest' })

export type ListArtifactsRequest = z.infer<typeof ListArtifactsRequestSchema>

export const ListBackendEnvironmentsRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the list backend environments request. ' })
  .meta({ ref: 'ListBackendEnvironmentsRequest' })

export type ListBackendEnvironmentsRequest = z.infer<typeof ListBackendEnvironmentsRequestSchema>

export const ListBranchesRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the list branches request. ' })
  .meta({ ref: 'ListBranchesRequest' })

export type ListBranchesRequest = z.infer<typeof ListBranchesRequestSchema>

export const ListDomainAssociationsRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the list domain associations request. ' })
  .meta({ ref: 'ListDomainAssociationsRequest' })

export type ListDomainAssociationsRequest = z.infer<typeof ListDomainAssociationsRequestSchema>

export const ListJobsRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the list jobs request. ' })
  .meta({ ref: 'ListJobsRequest' })

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const ResourceArnSchema = z
  .string()
  .regex(/^arn:aws:amplify:.*/)
  .min(0)
  .max(2048)
  .meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ description: ' The request structure to use to list tags for a resource. ' })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWebhooksRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the list webhooks request. ' })
  .meta({ ref: 'ListWebhooksRequest' })

export type ListWebhooksRequest = z.infer<typeof ListWebhooksRequestSchema>

export const SourceUrlSchema = z
  .string()
  .regex(/\(\?s\).*/)
  .max(3000)
  .meta({ ref: 'SourceUrl' })

export type SourceUrl = z.infer<typeof SourceUrlSchema>

export const StartDeploymentRequestSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              ' The job ID for this deployment, generated by the create deployment request. ',
          }),
      )
      .exactOptional(),
    sourceUrl: z
      .intersection(
        SourceUrlSchema,
        z
          .any()
          .meta({
            description:
              ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the start a deployment request. ' })
  .meta({ ref: 'StartDeploymentRequest' })

export type StartDeploymentRequest = z.infer<typeof StartDeploymentRequestSchema>

export const StartJobRequestSchema = z
  .object({
    jobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
          }),
      )
      .exactOptional(),
    jobType: z.intersection(
      JobTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
        }),
    ),
    jobReason: z
      .intersection(
        JobReasonSchema,
        z.any().meta({ description: ' A descriptive reason for starting this job. ' }),
      )
      .exactOptional(),
    commitId: z
      .intersection(
        CommitIdSchema,
        z
          .any()
          .meta({
            description: ' The commit ID from a third-party repository provider for the job. ',
          }),
      )
      .exactOptional(),
    commitMessage: z
      .intersection(
        CommitMessageSchema,
        z
          .any()
          .meta({
            description: ' The commit message from a third-party repository provider for the job. ',
          }),
      )
      .exactOptional(),
    commitTime: z
      .intersection(
        CommitTimeSchema,
        z.any().meta({ description: ' The commit date and time for the job. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the start job request. ' })
  .meta({ ref: 'StartJobRequest' })

export type StartJobRequest = z.infer<typeof StartJobRequestSchema>

export const StopJobRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the stop job request. ' })
  .meta({ ref: 'StopJobRequest' })

export type StopJobRequest = z.infer<typeof StopJobRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(
      TagMapSchema,
      z.any().meta({ description: ' The tags used to tag the resource. ' }),
    ),
  })
  .meta({ description: ' The request structure to tag a resource with a tag key and value. ' })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const ThumbnailNameSchema = z.string().max(256).meta({ ref: 'ThumbnailName' })

export type ThumbnailName = z.infer<typeof ThumbnailNameSchema>

export const UntagResourceRequestSchema = z
  .object({})
  .meta({ description: ' The request structure for the untag resource request. ' })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAppRequestSchema = z
  .object({
    name: z
      .intersection(NameSchema, z.any().meta({ description: ' The name for an Amplify app. ' }))
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description for an Amplify app. ' }),
      )
      .exactOptional(),
    platform: z
      .intersection(
        PlatformSchema,
        z
          .any()
          .meta({
            description:
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
          }),
      )
      .exactOptional(),
    iamServiceRoleArn: z
      .intersection(
        ServiceRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
          }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariablesSchema,
        z.any().meta({ description: ' The environment variables for an Amplify app. ' }),
      )
      .exactOptional(),
    enableBranchAutoBuild: z
      .intersection(
        EnableAutoBuildSchema,
        z.any().meta({ description: ' Enables branch auto-building for an Amplify app. ' }),
      )
      .exactOptional(),
    enableBranchAutoDeletion: z
      .intersection(
        EnableBranchAutoDeletionSchema,
        z
          .any()
          .meta({
            description:
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
          }),
      )
      .exactOptional(),
    enableBasicAuth: z
      .intersection(
        EnableBasicAuthSchema,
        z.any().meta({ description: ' Enables basic authorization for an Amplify app. ' }),
      )
      .exactOptional(),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    customRules: z
      .intersection(
        CustomRulesSchema,
        z
          .any()
          .meta({ description: ' The custom redirect and rewrite rules for an Amplify app. ' }),
      )
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z.any().meta({ description: ' The build specification (build spec) for an Amplify app. ' }),
      )
      .exactOptional(),
    customHeaders: z
      .intersection(
        CustomHeadersSchema,
        z.any().meta({ description: 'The custom HTTP headers for an Amplify app.' }),
      )
      .exactOptional(),
    enableAutoBranchCreation: z
      .intersection(
        EnableAutoBranchCreationSchema,
        z.any().meta({ description: ' Enables automated branch creation for an Amplify app. ' }),
      )
      .exactOptional(),
    autoBranchCreationPatterns: z
      .intersection(
        AutoBranchCreationPatternsSchema,
        z
          .any()
          .meta({
            description:
              ' Describes the automated branch creation glob patterns for an Amplify app. ',
          }),
      )
      .exactOptional(),
    autoBranchCreationConfig: z
      .intersection(
        AutoBranchCreationConfigSchema,
        z
          .any()
          .meta({
            description: ' The automated branch creation configuration for an Amplify app. ',
          }),
      )
      .exactOptional(),
    repository: z
      .intersection(
        RepositorySchema,
        z.any().meta({ description: ' The name of the repository for an Amplify app ' }),
      )
      .exactOptional(),
    oauthToken: z
      .intersection(
        OauthTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
      )
      .exactOptional(),
    accessToken: z
      .intersection(
        AccessTokenSchema,
        z
          .any()
          .meta({
            description:
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the update app request. ' })
  .meta({ ref: 'UpdateAppRequest' })

export type UpdateAppRequest = z.infer<typeof UpdateAppRequestSchema>

export const UpdateBranchRequestSchema = z
  .object({
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description for the branch. ' }),
      )
      .exactOptional(),
    framework: z
      .intersection(
        FrameworkSchema,
        z.any().meta({ description: ' The framework for the branch. ' }),
      )
      .exactOptional(),
    stage: z
      .intersection(
        StageSchema,
        z.any().meta({ description: ' Describes the current stage for the branch. ' }),
      )
      .exactOptional(),
    enableNotification: z
      .intersection(
        EnableNotificationSchema,
        z.any().meta({ description: ' Enables notifications for the branch. ' }),
      )
      .exactOptional(),
    enableAutoBuild: z
      .intersection(
        EnableAutoBuildSchema,
        z.any().meta({ description: ' Enables auto building for the branch. ' }),
      )
      .exactOptional(),
    environmentVariables: z
      .intersection(
        EnvironmentVariablesSchema,
        z.any().meta({ description: ' The environment variables for the branch. ' }),
      )
      .exactOptional(),
    basicAuthCredentials: z
      .intersection(
        BasicAuthCredentialsSchema,
        z
          .any()
          .meta({
            description:
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
      )
      .exactOptional(),
    enableBasicAuth: z
      .intersection(
        EnableBasicAuthSchema,
        z.any().meta({ description: ' Enables basic authorization for the branch. ' }),
      )
      .exactOptional(),
    enablePerformanceMode: z
      .intersection(
        EnablePerformanceModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          }),
      )
      .exactOptional(),
    buildSpec: z
      .intersection(
        BuildSpecSchema,
        z.any().meta({ description: ' The build specification (build spec) for the branch. ' }),
      )
      .exactOptional(),
    ttl: z
      .intersection(
        TTLSchema,
        z
          .any()
          .meta({ description: ' The content Time to Live (TTL) for the website in seconds. ' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              ' The display name for a branch. This is used as the default domain prefix. ',
          }),
      )
      .exactOptional(),
    enablePullRequestPreview: z
      .intersection(
        EnablePullRequestPreviewSchema,
        z.any().meta({ description: ' Enables pull request previews for this branch. ' }),
      )
      .exactOptional(),
    pullRequestEnvironmentName: z
      .intersection(
        PullRequestEnvironmentNameSchema,
        z.any().meta({ description: ' The Amplify environment name for the pull request. ' }),
      )
      .exactOptional(),
    backendEnvironmentArn: z
      .intersection(
        BackendEnvironmentArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the update branch request. ' })
  .meta({ ref: 'UpdateBranchRequest' })

export type UpdateBranchRequest = z.infer<typeof UpdateBranchRequestSchema>

export const UpdateDomainAssociationRequestSchema = z
  .object({
    enableAutoSubDomain: z
      .intersection(
        EnableAutoSubDomainSchema,
        z
          .any()
          .meta({ description: ' Enables the automated creation of subdomains for branches. ' }),
      )
      .exactOptional(),
    subDomainSettings: z
      .intersection(
        SubDomainSettingsSchema,
        z.any().meta({ description: ' Describes the settings for the subdomain. ' }),
      )
      .exactOptional(),
    autoSubDomainCreationPatterns: z
      .intersection(
        AutoSubDomainCreationPatternsSchema,
        z
          .any()
          .meta({ description: ' Sets the branch patterns for automatic subdomain creation. ' }),
      )
      .exactOptional(),
    autoSubDomainIAMRole: z
      .intersection(
        AutoSubDomainIAMRoleSchema,
        z
          .any()
          .meta({
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the update domain association request. ' })
  .meta({ ref: 'UpdateDomainAssociationRequest' })

export type UpdateDomainAssociationRequest = z.infer<typeof UpdateDomainAssociationRequestSchema>

export const UpdateWebhookRequestSchema = z
  .object({
    branchName: z
      .intersection(
        BranchNameSchema,
        z.any().meta({ description: ' The name for a branch that is part of an Amplify app. ' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: ' The description for a webhook. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The request structure for the update webhook request. ' })
  .meta({ ref: 'UpdateWebhookRequest' })

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
