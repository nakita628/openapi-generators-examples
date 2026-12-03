import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateAppResultSchema,
  EnvValueSchema,
  CustomRuleSchema,
  TagValueSchema,
  AutoBranchCreationPatternSchema,
  StageSchema,
  FrameworkSchema,
  EnableAutoBuildSchema,
  EnvironmentVariablesSchema,
  BasicAuthCredentialsSchema,
  EnableBasicAuthSchema,
  EnablePerformanceModeSchema,
  BuildSpecSchema,
  EnablePullRequestPreviewSchema,
  PullRequestEnvironmentNameSchema,
  BadRequestExceptionSchema,
  UnauthorizedExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  DependentServiceFailureExceptionSchema,
  CreateBackendEnvironmentResultSchema,
  NotFoundExceptionSchema,
  CreateBranchResultSchema,
  CreateDeploymentResultSchema,
  MD5HashSchema,
  CreateDomainAssociationResultSchema,
  SubDomainSettingSchema,
  AutoSubDomainCreationPatternSchema,
  CreateWebhookResultSchema,
  DeleteAppResultSchema,
  DeleteBackendEnvironmentResultSchema,
  DeleteBranchResultSchema,
  DeleteDomainAssociationResultSchema,
  DeleteJobResultSchema,
  GenerateAccessLogsResultSchema,
  GetAppResultSchema,
  GetBackendEnvironmentResultSchema,
  GetBranchResultSchema,
  GetDomainAssociationResultSchema,
  GetJobResultSchema,
  ListAppsResultSchema,
  ListArtifactsResultSchema,
  ListBackendEnvironmentsResultSchema,
  ListBranchesResultSchema,
  ListDomainAssociationsResultSchema,
  ListJobsResultSchema,
  ListWebhooksResultSchema,
  StartDeploymentResultSchema,
  StartJobResultSchema,
  StopJobResultSchema,
  UpdateAppResultSchema,
  UpdateBranchResultSchema,
  UpdateDomainAssociationResultSchema,
} from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      operationId: 'ListApps',
      description: ' Returns a list of the existing Amplify apps. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListAppsResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    describeRoute({
      operationId: 'CreateApp',
      description: ' Creates a new Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateAppResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The name for an Amplify app. ' }),
        description: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The description for an Amplify app. ' })
          .exactOptional(),
        repository: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The repository for an Amplify app. ' })
          .exactOptional(),
        platform: z
          .enum(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE'])
          .meta({
            description:
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
          })
          .exactOptional(),
        iamServiceRoleArn: z
          .string()
          .regex(/\(\?s\).*/)
          .min(0)
          .max(1000)
          .meta({
            description:
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
          })
          .exactOptional(),
        oauthToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({
            description:
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          })
          .exactOptional(),
        accessToken: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({
            description:
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          })
          .exactOptional(),
        environmentVariables: z
          .record(z.string(), EnvValueSchema)
          .meta({ description: ' The environment variables map for an Amplify app. ' })
          .exactOptional(),
        enableBranchAutoBuild: z
          .boolean()
          .meta({ description: ' Enables the auto building of branches for an Amplify app. ' })
          .exactOptional(),
        enableBranchAutoDeletion: z
          .boolean()
          .meta({
            description:
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
          })
          .exactOptional(),
        enableBasicAuth: z
          .boolean()
          .meta({
            description:
              ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
          })
          .exactOptional(),
        basicAuthCredentials: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .meta({
            description:
              ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          })
          .exactOptional(),
        customRules: z
          .array(CustomRuleSchema)
          .meta({ description: ' The custom rewrite and redirect rules for an Amplify app. ' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tag for an Amplify app. ' })
          .exactOptional(),
        buildSpec: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(25000)
          .meta({
            description: ' The build specification (build spec) file for an Amplify app build. ',
          })
          .exactOptional(),
        customHeaders: z
          .string()
          .regex(/\(\?s\).*/)
          .min(0)
          .max(25000)
          .meta({ description: 'The custom HTTP headers for an Amplify app.' })
          .exactOptional(),
        enableAutoBranchCreation: z
          .boolean()
          .meta({ description: ' Enables automated branch creation for an Amplify app. ' })
          .exactOptional(),
        autoBranchCreationPatterns: z
          .array(AutoBranchCreationPatternSchema)
          .meta({
            description: ' The automated branch creation glob patterns for an Amplify app. ',
          })
          .exactOptional(),
        autoBranchCreationConfig: z
          .object({
            stage: z
              .intersection(
                StageSchema,
                z
                  .any()
                  .meta({
                    description: ' Describes the current stage for the autocreated branch. ',
                  }),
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
                z
                  .any()
                  .meta({ description: ' Enables auto building for the autocreated branch. ' }),
              )
              .exactOptional(),
            environmentVariables: z
              .intersection(
                EnvironmentVariablesSchema,
                z
                  .any()
                  .meta({ description: ' The environment variables for the autocreated branch. ' }),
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
                z
                  .any()
                  .meta({
                    description: ' Enables basic authorization for the autocreated branch. ',
                  }),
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
                    description:
                      ' The build specification (build spec) for the autocreated branch. ',
                  }),
              )
              .exactOptional(),
            enablePullRequestPreview: z
              .intersection(
                EnablePullRequestPreviewSchema,
                z
                  .any()
                  .meta({
                    description: ' Enables pull request previews for the autocreated branch. ',
                  }),
              )
              .exactOptional(),
            pullRequestEnvironmentName: z
              .intersection(
                PullRequestEnvironmentNameSchema,
                z
                  .any()
                  .meta({ description: ' The Amplify environment name for the pull request. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Describes the automated branch creation configuration. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/backendenvironments',
    describeRoute({
      operationId: 'ListBackendEnvironments',
      description: ' Lists the backend environments for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListBackendEnvironmentsResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'query',
      z.object({
        environmentName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/backendenvironments',
    describeRoute({
      operationId: 'CreateBackendEnvironment',
      description: ' Creates a new backend environment for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateBackendEnvironmentResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        environmentName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The name for the backend environment. ' }),
        stackName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The AWS CloudFormation stack name of a backend environment. ' })
          .exactOptional(),
        deploymentArtifacts: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(1000)
          .meta({ description: ' The name of deployment artifacts. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches',
    describeRoute({
      operationId: 'ListBranches',
      description: ' Lists the branches of an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListBranchesResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches',
    describeRoute({
      operationId: 'CreateBranch',
      description: ' Creates a new branch for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateBranchResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The name for the branch. ' }),
        description: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The description for the branch. ' })
          .exactOptional(),
        stage: z
          .enum(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST'])
          .meta({ description: ' Describes the current stage for the branch. ' })
          .exactOptional(),
        framework: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255)
          .meta({ description: ' The framework for the branch. ' })
          .exactOptional(),
        enableNotification: z
          .boolean()
          .meta({ description: ' Enables notifications for the branch. ' })
          .exactOptional(),
        enableAutoBuild: z
          .boolean()
          .meta({ description: ' Enables auto building for the branch. ' })
          .exactOptional(),
        environmentVariables: z
          .record(z.string(), EnvValueSchema)
          .meta({ description: ' The environment variables for the branch. ' })
          .exactOptional(),
        basicAuthCredentials: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .meta({
            description:
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          })
          .exactOptional(),
        enableBasicAuth: z
          .boolean()
          .meta({ description: ' Enables basic authorization for the branch. ' })
          .exactOptional(),
        enablePerformanceMode: z
          .boolean()
          .meta({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tag for the branch. ' })
          .exactOptional(),
        buildSpec: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(25000)
          .meta({
            description: ' The build specification (build spec) file for an Amplify app build. ',
          })
          .exactOptional(),
        ttl: z
          .string()
          .regex(/\d*/)
          .min(0)
          .max(32)
          .meta({ description: ' The content Time to Live (TTL) for the website in seconds. ' })
          .exactOptional(),
        displayName: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255)
          .meta({
            description:
              ' The display name for a branch. This is used as the default domain prefix. ',
          })
          .exactOptional(),
        enablePullRequestPreview: z
          .boolean()
          .meta({ description: ' Enables pull request previews for this branch. ' })
          .exactOptional(),
        pullRequestEnvironmentName: z
          .string()
          .regex(/\(\?s\).*/)
          .max(20)
          .meta({ description: ' The Amplify environment name for the pull request. ' })
          .exactOptional(),
        backendEnvironmentArn: z
          .string()
          .regex(/\(\?s\).*/)
          .min(0)
          .max(1000)
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName/deployments',
    describeRoute({
      operationId: 'CreateDeployment',
      description:
        ' Creates a deployment for a manually deployed Amplify app. Manually deployed apps are not connected to a repository. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateDeploymentResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        fileMap: z
          .record(z.string(), MD5HashSchema)
          .meta({
            description:
              ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/domains',
    describeRoute({
      operationId: 'ListDomainAssociations',
      description: ' Returns the domain associations for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDomainAssociationsResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/domains',
    describeRoute({
      operationId: 'CreateDomainAssociation',
      description:
        ' Creates a new domain association for an Amplify app. This action associates a custom domain with the Amplify app ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateDomainAssociationResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        domainName: z
          .string()
          .regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .max(64)
          .meta({ description: ' The domain name for the domain association. ' }),
        enableAutoSubDomain: z
          .boolean()
          .meta({ description: ' Enables the automated creation of subdomains for branches. ' })
          .exactOptional(),
        subDomainSettings: z
          .array(SubDomainSettingSchema)
          .max(500)
          .meta({ description: ' The setting for the subdomain. ' }),
        autoSubDomainCreationPatterns: z
          .array(AutoSubDomainCreationPatternSchema)
          .meta({ description: ' Sets the branch patterns for automatic subdomain creation. ' })
          .exactOptional(),
        autoSubDomainIAMRole: z
          .string()
          .regex(/^$|^arn:aws:iam::\d{12}:role.+/)
          .max(1000)
          .meta({
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/webhooks',
    describeRoute({
      operationId: 'ListWebhooks',
      description: ' Returns a list of webhooks for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListWebhooksResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/webhooks',
    describeRoute({
      operationId: 'CreateWebhook',
      description: ' Creates a new webhook on an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateWebhookResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '485': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The name for a branch that is part of an Amplify app. ' }),
        description: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The description for a webhook. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    describeRoute({
      operationId: 'GetApp',
      description: ' Returns an existing Amplify app by appID. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetAppResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId',
    describeRoute({
      operationId: 'UpdateApp',
      description: ' Updates an existing Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateAppResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The name for an Amplify app. ' })
          .exactOptional(),
        description: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The description for an Amplify app. ' })
          .exactOptional(),
        platform: z
          .enum(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE'])
          .meta({
            description:
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
          })
          .exactOptional(),
        iamServiceRoleArn: z
          .string()
          .regex(/\(\?s\).*/)
          .min(0)
          .max(1000)
          .meta({
            description:
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
          })
          .exactOptional(),
        environmentVariables: z
          .record(z.string(), EnvValueSchema)
          .meta({ description: ' The environment variables for an Amplify app. ' })
          .exactOptional(),
        enableBranchAutoBuild: z
          .boolean()
          .meta({ description: ' Enables branch auto-building for an Amplify app. ' })
          .exactOptional(),
        enableBranchAutoDeletion: z
          .boolean()
          .meta({
            description:
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
          })
          .exactOptional(),
        enableBasicAuth: z
          .boolean()
          .meta({ description: ' Enables basic authorization for an Amplify app. ' })
          .exactOptional(),
        basicAuthCredentials: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .meta({
            description:
              ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          })
          .exactOptional(),
        customRules: z
          .array(CustomRuleSchema)
          .meta({ description: ' The custom redirect and rewrite rules for an Amplify app. ' })
          .exactOptional(),
        buildSpec: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(25000)
          .meta({
            description: ' The build specification (build spec) file for an Amplify app build. ',
          })
          .exactOptional(),
        customHeaders: z
          .string()
          .regex(/\(\?s\).*/)
          .min(0)
          .max(25000)
          .meta({ description: 'The custom HTTP headers for an Amplify app.' })
          .exactOptional(),
        enableAutoBranchCreation: z
          .boolean()
          .meta({ description: ' Enables automated branch creation for an Amplify app. ' })
          .exactOptional(),
        autoBranchCreationPatterns: z
          .array(AutoBranchCreationPatternSchema)
          .meta({
            description:
              ' Describes the automated branch creation glob patterns for an Amplify app. ',
          })
          .exactOptional(),
        autoBranchCreationConfig: z
          .object({
            stage: z
              .intersection(
                StageSchema,
                z
                  .any()
                  .meta({
                    description: ' Describes the current stage for the autocreated branch. ',
                  }),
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
                z
                  .any()
                  .meta({ description: ' Enables auto building for the autocreated branch. ' }),
              )
              .exactOptional(),
            environmentVariables: z
              .intersection(
                EnvironmentVariablesSchema,
                z
                  .any()
                  .meta({ description: ' The environment variables for the autocreated branch. ' }),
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
                z
                  .any()
                  .meta({
                    description: ' Enables basic authorization for the autocreated branch. ',
                  }),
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
                    description:
                      ' The build specification (build spec) for the autocreated branch. ',
                  }),
              )
              .exactOptional(),
            enablePullRequestPreview: z
              .intersection(
                EnablePullRequestPreviewSchema,
                z
                  .any()
                  .meta({
                    description: ' Enables pull request previews for the autocreated branch. ',
                  }),
              )
              .exactOptional(),
            pullRequestEnvironmentName: z
              .intersection(
                PullRequestEnvironmentNameSchema,
                z
                  .any()
                  .meta({ description: ' The Amplify environment name for the pull request. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Describes the automated branch creation configuration. ' })
          .exactOptional(),
        repository: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The name of the repository for an Amplify app ' })
          .exactOptional(),
        oauthToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({
            description:
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          })
          .exactOptional(),
        accessToken: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({
            description:
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId',
    describeRoute({
      operationId: 'DeleteApp',
      description: ' Deletes an existing Amplify app specified by an app ID. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteAppResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/backendenvironments/:environmentName',
    describeRoute({
      operationId: 'GetBackendEnvironment',
      description: ' Returns a backend environment for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBackendEnvironmentResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        environmentName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/backendenvironments/:environmentName',
    describeRoute({
      operationId: 'DeleteBackendEnvironment',
      description: ' Deletes a backend environment for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteBackendEnvironmentResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        environmentName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName',
    describeRoute({
      operationId: 'GetBranch',
      description: ' Returns a branch for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetBranchResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName',
    describeRoute({
      operationId: 'UpdateBranch',
      description: ' Updates a branch for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateBranchResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The description for the branch. ' })
          .exactOptional(),
        framework: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255)
          .meta({ description: ' The framework for the branch. ' })
          .exactOptional(),
        stage: z
          .enum(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST'])
          .meta({ description: ' Describes the current stage for the branch. ' })
          .exactOptional(),
        enableNotification: z
          .boolean()
          .meta({ description: ' Enables notifications for the branch. ' })
          .exactOptional(),
        enableAutoBuild: z
          .boolean()
          .meta({ description: ' Enables auto building for the branch. ' })
          .exactOptional(),
        environmentVariables: z
          .record(z.string(), EnvValueSchema)
          .meta({ description: ' The environment variables for the branch. ' })
          .exactOptional(),
        basicAuthCredentials: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .meta({
            description:
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          })
          .exactOptional(),
        enableBasicAuth: z
          .boolean()
          .meta({ description: ' Enables basic authorization for the branch. ' })
          .exactOptional(),
        enablePerformanceMode: z
          .boolean()
          .meta({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          })
          .exactOptional(),
        buildSpec: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(25000)
          .meta({
            description: ' The build specification (build spec) file for an Amplify app build. ',
          })
          .exactOptional(),
        ttl: z
          .string()
          .regex(/\d*/)
          .min(0)
          .max(32)
          .meta({ description: ' The content Time to Live (TTL) for the website in seconds. ' })
          .exactOptional(),
        displayName: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255)
          .meta({
            description:
              ' The display name for a branch. This is used as the default domain prefix. ',
          })
          .exactOptional(),
        enablePullRequestPreview: z
          .boolean()
          .meta({ description: ' Enables pull request previews for this branch. ' })
          .exactOptional(),
        pullRequestEnvironmentName: z
          .string()
          .regex(/\(\?s\).*/)
          .max(20)
          .meta({ description: ' The Amplify environment name for the pull request. ' })
          .exactOptional(),
        backendEnvironmentArn: z
          .string()
          .regex(/\(\?s\).*/)
          .min(0)
          .max(1000)
          .meta({
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/branches/:branchName',
    describeRoute({
      operationId: 'DeleteBranch',
      description: ' Deletes a branch for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteBranchResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/domains/:domainName',
    describeRoute({
      operationId: 'GetDomainAssociation',
      description: ' Returns the domain information for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetDomainAssociationResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        domainName: z
          .string()
          .regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/domains/:domainName',
    describeRoute({
      operationId: 'UpdateDomainAssociation',
      description: ' Creates a new domain association for an Amplify app.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateDomainAssociationResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        domainName: z
          .string()
          .regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        enableAutoSubDomain: z
          .boolean()
          .meta({ description: ' Enables the automated creation of subdomains for branches. ' })
          .exactOptional(),
        subDomainSettings: z
          .array(SubDomainSettingSchema)
          .max(500)
          .meta({ description: ' Describes the settings for the subdomain. ' })
          .exactOptional(),
        autoSubDomainCreationPatterns: z
          .array(AutoSubDomainCreationPatternSchema)
          .meta({ description: ' Sets the branch patterns for automatic subdomain creation. ' })
          .exactOptional(),
        autoSubDomainIAMRole: z
          .string()
          .regex(/^$|^arn:aws:iam::\d{12}:role.+/)
          .max(1000)
          .meta({
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/domains/:domainName',
    describeRoute({
      operationId: 'DeleteDomainAssociation',
      description: ' Deletes a domain association for an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteDomainAssociationResultSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': { schema: resolver(DependentServiceFailureExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        domainName: z
          .string()
          .regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .max(64),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs/:jobId',
    describeRoute({
      operationId: 'GetJob',
      description: ' Returns a job for a branch of an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetJobResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
        jobId: z
          .string()
          .regex(/[0-9]+/)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/branches/:branchName/jobs/:jobId',
    describeRoute({
      operationId: 'DeleteJob',
      description: ' Deletes a job for a branch of an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteJobResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
        jobId: z
          .string()
          .regex(/[0-9]+/)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/accesslogs',
    describeRoute({
      operationId: 'GenerateAccessLogs',
      description:
        ' Returns the website access logs for a specific time range using a presigned URL. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GenerateAccessLogsResultSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '482': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '483': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
          })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
          })
          .exactOptional(),
        domainName: z
          .string()
          .regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .max(64)
          .meta({ description: ' The name of the domain. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs/:jobId/artifacts',
    describeRoute({
      operationId: 'ListArtifacts',
      description: ' Returns a list of artifacts for a specified app, branch, and job. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListArtifactsResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
        jobId: z
          .string()
          .regex(/[0-9]+/)
          .max(255),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs',
    describeRoute({
      operationId: 'ListJobs',
      description: ' Lists the jobs for a branch of an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListJobsResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/\(\?s\).*/)
          .max(2000)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName/jobs',
    describeRoute({
      operationId: 'StartJob',
      description: ' Starts a new job for a branch of an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartJobResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        jobId: z
          .string()
          .regex(/[0-9]+/)
          .max(255)
          .meta({
            description:
              ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
          })
          .exactOptional(),
        jobType: z
          .enum(['RELEASE', 'RETRY', 'MANUAL', 'WEB_HOOK'])
          .meta({
            description:
              ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
          }),
        jobReason: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255)
          .meta({ description: ' A descriptive reason for starting this job. ' })
          .exactOptional(),
        commitId: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255)
          .meta({
            description: ' The commit ID from a third-party repository provider for the job. ',
          })
          .exactOptional(),
        commitMessage: z
          .string()
          .regex(/\(\?s\).*/)
          .max(10000)
          .meta({
            description: ' The commit message from a third-party repository provider for the job. ',
          })
          .exactOptional(),
        commitTime: z.iso
          .datetime({ offset: true })
          .meta({ description: ' The commit date and time for the job. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName/deployments/start',
    describeRoute({
      operationId: 'StartDeployment',
      description:
        ' Starts a deployment for a manually deployed app. Manually deployed apps are not connected to a repository. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartDeploymentResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        jobId: z
          .string()
          .regex(/[0-9]+/)
          .max(255)
          .meta({
            description:
              ' The job ID for this deployment, generated by the create deployment request. ',
          })
          .exactOptional(),
        sourceUrl: z
          .string()
          .regex(/\(\?s\).*/)
          .max(3000)
          .meta({
            description:
              ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/branches/:branchName/jobs/:jobId/stop',
    describeRoute({
      operationId: 'StopJob',
      description: ' Stops a job that is in progress for a branch of an Amplify app. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StopJobResultSchema) } },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        appId: z
          .string()
          .regex(/d[a-z0-9]+/)
          .min(1)
          .max(20),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255),
        jobId: z
          .string()
          .regex(/[0-9]+/)
          .max(255),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
