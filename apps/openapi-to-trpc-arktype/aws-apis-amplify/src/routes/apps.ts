import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoBranchCreationPatternSchema,
  AutoSubDomainCreationPatternSchema,
  BasicAuthCredentialsSchema,
  BuildSpecSchema,
  CreateAppResultSchema,
  CreateBackendEnvironmentResultSchema,
  CreateBranchResultSchema,
  CreateDeploymentResultSchema,
  CreateDomainAssociationResultSchema,
  CreateWebhookResultSchema,
  CustomRuleSchema,
  DeleteAppResultSchema,
  DeleteBackendEnvironmentResultSchema,
  DeleteBranchResultSchema,
  DeleteDomainAssociationResultSchema,
  DeleteJobResultSchema,
  EnableAutoBuildSchema,
  EnableBasicAuthSchema,
  EnablePerformanceModeSchema,
  EnablePullRequestPreviewSchema,
  EnvValueSchema,
  EnvironmentVariablesSchema,
  FrameworkSchema,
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
  MD5HashSchema,
  PullRequestEnvironmentNameSchema,
  StageSchema,
  StartDeploymentResultSchema,
  StartJobResultSchema,
  StopJobResultSchema,
  SubDomainSettingSchema,
  TagValueSchema,
  UpdateAppResultSchema,
  UpdateBranchResultSchema,
  UpdateDomainAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListAppsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure
    .input(
      type({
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
          .narrow(
            (data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'),
          )
          .describe(' The build specification (build spec) file for an Amplify app build. '),
        'customHeaders?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'),
          )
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
      }),
    )
    .output(CreateAppResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBackendenvironments: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'environmentName?': type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListBackendEnvironmentsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBackendenvironments: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      }),
    )
    .output(CreateBackendEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBranches: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListBranchesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBranches: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
        'enableBasicAuth?': type('boolean').describe(
          ' Enables basic authorization for the branch. ',
        ),
        'enablePerformanceMode?': type('boolean').describe(
          '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
        ),
        'tags?': type({ '[string]': TagValueSchema }).describe(' The tag for the branch. '),
        'buildSpec?': type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'),
          )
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
      }),
    )
    .output(CreateBranchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBranchesBranchNameDeployments: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'fileMap?': type({ '[string]': MD5HashSchema }).describe(
          ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
        ),
      }),
    )
    .output(CreateDeploymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdDomains: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListDomainAssociationsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdDomains: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        domainName: type('string')
          .and(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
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
      }),
    )
    .output(CreateDomainAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdWebhooks: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListWebhooksResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdWebhooks: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(' The name for a branch that is part of an Amplify app. '),
        'description?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description for a webhook. '),
      }),
    )
    .output(CreateWebhookResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppId: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    )
    .output(GetAppResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppId: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
          .narrow(
            (data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'),
          )
          .describe(' The build specification (build spec) file for an Amplify app build. '),
        'customHeaders?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'),
          )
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
      }),
    )
    .output(UpdateAppResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppId: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    )
    .output(DeleteAppResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBackendenvironmentsEnvironmentName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        environmentName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetBackendEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBackendenvironmentsEnvironmentName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        environmentName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteBackendEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBranchesBranchName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetBranchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBranchesBranchName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
        'enableBasicAuth?': type('boolean').describe(
          ' Enables basic authorization for the branch. ',
        ),
        'enablePerformanceMode?': type('boolean').describe(
          '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
        ),
        'buildSpec?': type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 25000 || ctx.mustBe('at most 25000 characters'),
          )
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
      }),
    )
    .output(UpdateBranchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBranchesBranchName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteBranchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdDomainsDomainName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        domainName: type('string')
          .and(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetDomainAssociationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdDomainsDomainName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        domainName: type('string')
          .and(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
      }),
    )
    .output(UpdateDomainAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdDomainsDomainName: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        domainName: type('string')
          .and(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteDomainAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBranchesBranchNameJobsJobId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(GetJobResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBranchesBranchNameJobsJobId: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DeleteJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdAccesslogs: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
          .and(
            /^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\.)?$/,
          )
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(' The name of the domain. '),
      }),
    )
    .output(GenerateAccessLogsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBranchesBranchNameJobsJobIdArtifacts: t.procedure
    .input(
      type({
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
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListArtifactsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppIdBranchesBranchNameJobs: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'nextToken?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
      }),
    )
    .output(ListJobsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBranchesBranchNameJobs: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(' The commit message from a third-party repository provider for the job. '),
        'commitTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(' The commit date and time for the job. '),
      }),
    )
    .output(StartJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppIdBranchesBranchNameDeploymentsStart: t.procedure
    .input(
      type({
        appId: type('string')
          .and(/d[a-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        branchName: type('string')
          .and(/\(\?s\).\+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'jobId?': type('string')
          .and(/[0-9]+/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            ' The job ID for this deployment, generated by the create deployment request. ',
          ),
        'sourceUrl?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe(
            ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
          ),
      }),
    )
    .output(StartDeploymentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppIdBranchesBranchNameJobsJobIdStop: t.procedure
    .input(
      type({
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
      }),
    )
    .output(StopJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
