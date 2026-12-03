import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(' The name for an Amplify app. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for an Amplify app. '),
          ),
        ),
        repository: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The repository for an Amplify app. '),
          ),
        ),
        platform: v.optional(
          v.pipe(
            v.picklist(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE']),
            v.description(
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
            ),
          ),
        ),
        iamServiceRoleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description(
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
            ),
          ),
        ),
        oauthToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        ),
        accessToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        ),
        environmentVariables: v.optional(
          v.pipe(
            v.record(v.string(), EnvValueSchema),
            v.description(' The environment variables map for an Amplify app. '),
          ),
        ),
        enableBranchAutoBuild: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Enables the auto building of branches for an Amplify app. '),
          ),
        ),
        enableBranchAutoDeletion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
            ),
          ),
        ),
        enableBasicAuth: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
            ),
          ),
        ),
        basicAuthCredentials: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
            v.description(
              ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ),
        customRules: v.optional(
          v.pipe(
            v.array(CustomRuleSchema),
            v.description(' The custom rewrite and redirect rules for an Amplify app. '),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(' The tag for an Amplify app. '),
          ),
        ),
        buildSpec: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(25000)),
            v.description(' The build specification (build spec) file for an Amplify app build. '),
          ),
        ),
        customHeaders: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(25000)),
            v.description('The custom HTTP headers for an Amplify app.'),
          ),
        ),
        enableAutoBranchCreation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Enables automated branch creation for an Amplify app. '),
          ),
        ),
        autoBranchCreationPatterns: v.optional(
          v.pipe(
            v.array(AutoBranchCreationPatternSchema),
            v.description(' The automated branch creation glob patterns for an Amplify app. '),
          ),
        ),
        autoBranchCreationConfig: v.optional(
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
                  v.pipe(
                    v.any(),
                    v.description(' Enables auto building for the autocreated branch. '),
                  ),
                ]),
                environmentVariables: v.intersect([
                  EnvironmentVariablesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' The environment variables for the autocreated branch. '),
                  ),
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
                    v.description(
                      ' The build specification (build spec) for the autocreated branch. ',
                    ),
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
                  v.pipe(
                    v.any(),
                    v.description(' The Amplify environment name for the pull request. '),
                  ),
                ]),
              }),
            ),
            v.description(' Describes the automated branch creation configuration. '),
          ),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          environmentName: v.pipe(
            v.string(),
            v.regex(/\(\?s\).\+/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        environmentName: v.pipe(
          v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(' The name for the backend environment. '),
        ),
        stackName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(' The AWS CloudFormation stack name of a backend environment. '),
          ),
        ),
        deploymentArtifacts: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(' The name of deployment artifacts. '),
          ),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        branchName: v.pipe(
          v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(' The name for the branch. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for the branch. '),
          ),
        ),
        stage: v.optional(
          v.pipe(
            v.picklist(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST']),
            v.description(' Describes the current stage for the branch. '),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
            v.description(' The framework for the branch. '),
          ),
        ),
        enableNotification: v.optional(
          v.pipe(v.boolean(), v.description(' Enables notifications for the branch. ')),
        ),
        enableAutoBuild: v.optional(
          v.pipe(v.boolean(), v.description(' Enables auto building for the branch. ')),
        ),
        environmentVariables: v.optional(
          v.pipe(
            v.record(v.string(), EnvValueSchema),
            v.description(' The environment variables for the branch. '),
          ),
        ),
        basicAuthCredentials: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
            v.description(
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
        ),
        enableBasicAuth: v.optional(
          v.pipe(v.boolean(), v.description(' Enables basic authorization for the branch. ')),
        ),
        enablePerformanceMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description(' The tag for the branch. ')),
        ),
        buildSpec: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(25000)),
            v.description(' The build specification (build spec) file for an Amplify app build. '),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\d*/), v.minCodePoints(0), v.maxCodePoints(32)),
            v.description(' The content Time to Live (TTL) for the website in seconds. '),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
            v.description(
              ' The display name for a branch. This is used as the default domain prefix. ',
            ),
          ),
        ),
        enablePullRequestPreview: v.optional(
          v.pipe(v.boolean(), v.description(' Enables pull request previews for this branch. ')),
        ),
        pullRequestEnvironmentName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(20)),
            v.description(' The Amplify environment name for the pull request. '),
          ),
        ),
        backendEnvironmentArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description(
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          fileMap: v.pipe(
            v.record(v.string(), MD5HashSchema),
            v.description(
              ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
            ),
          ),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        domainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
            ),
            v.maxCodePoints(64),
          ),
          v.description(' The domain name for the domain association. '),
        ),
        enableAutoSubDomain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Enables the automated creation of subdomains for branches. '),
          ),
        ),
        subDomainSettings: v.pipe(
          v.pipe(v.array(SubDomainSettingSchema), v.maxLength(500)),
          v.description(' The setting for the subdomain. '),
        ),
        autoSubDomainCreationPatterns: v.optional(
          v.pipe(
            v.array(AutoSubDomainCreationPatternSchema),
            v.description(' Sets the branch patterns for automatic subdomain creation. '),
          ),
        ),
        autoSubDomainIAMRole: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^$|^arn:aws:iam::\d{12}:role.+/), v.maxCodePoints(1000)),
            v.description(
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
            ),
          ),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        branchName: v.pipe(
          v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(' The name for a branch that is part of an Amplify app. '),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for a webhook. '),
          ),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(' The name for an Amplify app. '),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for an Amplify app. '),
          ),
          platform: v.pipe(
            v.picklist(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE']),
            v.description(
              " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
            ),
          ),
          iamServiceRoleArn: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description(
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
            ),
          ),
          environmentVariables: v.pipe(
            v.record(v.string(), EnvValueSchema),
            v.description(' The environment variables for an Amplify app. '),
          ),
          enableBranchAutoBuild: v.pipe(
            v.boolean(),
            v.description(' Enables branch auto-building for an Amplify app. '),
          ),
          enableBranchAutoDeletion: v.pipe(
            v.boolean(),
            v.description(
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
            ),
          ),
          enableBasicAuth: v.pipe(
            v.boolean(),
            v.description(' Enables basic authorization for an Amplify app. '),
          ),
          basicAuthCredentials: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
            v.description(
              ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
          customRules: v.pipe(
            v.array(CustomRuleSchema),
            v.description(' The custom redirect and rewrite rules for an Amplify app. '),
          ),
          buildSpec: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(25000)),
            v.description(' The build specification (build spec) file for an Amplify app build. '),
          ),
          customHeaders: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(25000)),
            v.description('The custom HTTP headers for an Amplify app.'),
          ),
          enableAutoBranchCreation: v.pipe(
            v.boolean(),
            v.description(' Enables automated branch creation for an Amplify app. '),
          ),
          autoBranchCreationPatterns: v.pipe(
            v.array(AutoBranchCreationPatternSchema),
            v.description(
              ' Describes the automated branch creation glob patterns for an Amplify app. ',
            ),
          ),
          autoBranchCreationConfig: v.pipe(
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
                  v.pipe(
                    v.any(),
                    v.description(' Enables auto building for the autocreated branch. '),
                  ),
                ]),
                environmentVariables: v.intersect([
                  EnvironmentVariablesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' The environment variables for the autocreated branch. '),
                  ),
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
                    v.description(
                      ' The build specification (build spec) for the autocreated branch. ',
                    ),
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
                  v.pipe(
                    v.any(),
                    v.description(' The Amplify environment name for the pull request. '),
                  ),
                ]),
              }),
            ),
            v.description(' Describes the automated branch creation configuration. '),
          ),
          repository: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The name of the repository for an Amplify app '),
          ),
          oauthToken: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
          accessToken: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
            ),
          ),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        environmentName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        environmentName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for the branch. '),
          ),
          framework: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
            v.description(' The framework for the branch. '),
          ),
          stage: v.pipe(
            v.picklist(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST']),
            v.description(' Describes the current stage for the branch. '),
          ),
          enableNotification: v.pipe(
            v.boolean(),
            v.description(' Enables notifications for the branch. '),
          ),
          enableAutoBuild: v.pipe(
            v.boolean(),
            v.description(' Enables auto building for the branch. '),
          ),
          environmentVariables: v.pipe(
            v.record(v.string(), EnvValueSchema),
            v.description(' The environment variables for the branch. '),
          ),
          basicAuthCredentials: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
            v.description(
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
            ),
          ),
          enableBasicAuth: v.pipe(
            v.boolean(),
            v.description(' Enables basic authorization for the branch. '),
          ),
          enablePerformanceMode: v.pipe(
            v.boolean(),
            v.description(
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
            ),
          ),
          buildSpec: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(25000)),
            v.description(' The build specification (build spec) file for an Amplify app build. '),
          ),
          ttl: v.pipe(
            v.pipe(v.string(), v.regex(/\d*/), v.minCodePoints(0), v.maxCodePoints(32)),
            v.description(' The content Time to Live (TTL) for the website in seconds. '),
          ),
          displayName: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
            v.description(
              ' The display name for a branch. This is used as the default domain prefix. ',
            ),
          ),
          enablePullRequestPreview: v.pipe(
            v.boolean(),
            v.description(' Enables pull request previews for this branch. '),
          ),
          pullRequestEnvironmentName: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(20)),
            v.description(' The Amplify environment name for the pull request. '),
          ),
          backendEnvironmentArn: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description(
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
            ),
          ),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        domainName: v.pipe(
          v.string(),
          v.regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          ),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        domainName: v.pipe(
          v.string(),
          v.regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          ),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          enableAutoSubDomain: v.pipe(
            v.boolean(),
            v.description(' Enables the automated creation of subdomains for branches. '),
          ),
          subDomainSettings: v.pipe(
            v.pipe(v.array(SubDomainSettingSchema), v.maxLength(500)),
            v.description(' Describes the settings for the subdomain. '),
          ),
          autoSubDomainCreationPatterns: v.pipe(
            v.array(AutoSubDomainCreationPatternSchema),
            v.description(' Sets the branch patterns for automatic subdomain creation. '),
          ),
          autoSubDomainIAMRole: v.pipe(
            v.pipe(v.string(), v.regex(/^$|^arn:aws:iam::\d{12}:role.+/), v.maxCodePoints(1000)),
            v.description(
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
            ),
          ),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        domainName: v.pipe(
          v.string(),
          v.regex(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          ),
          v.maxCodePoints(64),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        jobId: v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        jobId: v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
            ),
          ),
        ),
        domainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
            ),
            v.maxCodePoints(64),
          ),
          v.description(' The name of the domain. '),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        jobId: v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(2000)),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        jobId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
            v.description(
              ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
            ),
          ),
        ),
        jobType: v.pipe(
          v.picklist(['RELEASE', 'RETRY', 'MANUAL', 'WEB_HOOK']),
          v.description(
            ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
          ),
        ),
        jobReason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
            v.description(' A descriptive reason for starting this job. '),
          ),
        ),
        commitId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
            v.description(' The commit ID from a third-party repository provider for the job. '),
          ),
        ),
        commitMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(10000)),
            v.description(
              ' The commit message from a third-party repository provider for the job. ',
            ),
          ),
        ),
        commitTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(' The commit date and time for the job. '),
          ),
        ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          jobId: v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
            v.description(
              ' The job ID for this deployment, generated by the create deployment request. ',
            ),
          ),
          sourceUrl: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(3000)),
            v.description(
              ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
            ),
          ),
        }),
      ),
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
      v.object({
        appId: v.pipe(v.string(), v.regex(/d[a-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(20)),
        branchName: v.pipe(
          v.string(),
          v.regex(/\(\?s\).\+/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        jobId: v.pipe(v.string(), v.regex(/[0-9]+/), v.maxCodePoints(255)),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
