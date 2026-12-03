import { t, type UnwrapSchema } from 'elysia'
import {
  AutoBranchCreationPatternSchema,
  AutoSubDomainCreationPatternSchema,
  BasicAuthCredentialsSchema,
  BuildSpecSchema,
  CustomRuleSchema,
  EnableAutoBuildSchema,
  EnableBasicAuthSchema,
  EnablePerformanceModeSchema,
  EnablePullRequestPreviewSchema,
  EnvValueSchema,
  EnvironmentVariablesSchema,
  FrameworkSchema,
  MD5HashSchema,
  PullRequestEnvironmentNameSchema,
  StageSchema,
  SubDomainSettingSchema,
  TagValueSchema,
} from '../../components/schemas'

export const AppsModel = {
  ListAppsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListAppsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppBody: t.Object({
    name: t.String({
      pattern: '\\(\\?s\\).\\+',
      minLength: 1,
      maxLength: 255,
      description: ' The name for an Amplify app. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The description for an Amplify app. ',
      }),
    ),
    repository: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The repository for an Amplify app. ',
      }),
    ),
    platform: t.Optional(
      t.UnionEnum(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE'], {
        description:
          " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
        default: undefined,
      }),
    ),
    iamServiceRoleArn: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 0,
        maxLength: 1000,
        description:
          ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
      }),
    ),
    oauthToken: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description:
          '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
      }),
    ),
    accessToken: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 255,
        description:
          '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
      }),
    ),
    environmentVariables: t.Optional(
      t.Record(t.String(), EnvValueSchema, {
        description: ' The environment variables map for an Amplify app. ',
      }),
    ),
    enableBranchAutoBuild: t.Optional(
      t.Boolean({ description: ' Enables the auto building of branches for an Amplify app. ' }),
    ),
    enableBranchAutoDeletion: t.Optional(
      t.Boolean({
        description:
          ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
      }),
    ),
    enableBasicAuth: t.Optional(
      t.Boolean({
        description:
          ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
      }),
    ),
    basicAuthCredentials: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 2000,
        description:
          ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
      }),
    ),
    customRules: t.Optional(
      t.Array(CustomRuleSchema, {
        description: ' The custom rewrite and redirect rules for an Amplify app. ',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: ' The tag for an Amplify app. ',
      }),
    ),
    buildSpec: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 25000,
        description: ' The build specification (build spec) file for an Amplify app build. ',
      }),
    ),
    customHeaders: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 0,
        maxLength: 25000,
        description: 'The custom HTTP headers for an Amplify app.',
      }),
    ),
    enableAutoBranchCreation: t.Optional(
      t.Boolean({ description: ' Enables automated branch creation for an Amplify app. ' }),
    ),
    autoBranchCreationPatterns: t.Optional(
      t.Array(AutoBranchCreationPatternSchema, {
        description: ' The automated branch creation glob patterns for an Amplify app. ',
      }),
    ),
    autoBranchCreationConfig: t.Optional(
      t.Object(
        {
          stage: t.Optional(t.Intersect([StageSchema, t.Unknown()])),
          framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
          enableAutoBuild: t.Optional(t.Intersect([EnableAutoBuildSchema, t.Unknown()])),
          environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
          basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
          enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
          enablePerformanceMode: t.Optional(
            t.Intersect([EnablePerformanceModeSchema, t.Unknown()]),
          ),
          buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
          enablePullRequestPreview: t.Optional(
            t.Intersect([EnablePullRequestPreviewSchema, t.Unknown()]),
          ),
          pullRequestEnvironmentName: t.Optional(
            t.Intersect([PullRequestEnvironmentNameSchema, t.Unknown()]),
          ),
        },
        { description: ' Describes the automated branch creation configuration. ' },
      ),
    ),
  }),
  ListBackendEnvironmentsParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  ListBackendEnvironmentsQuery: t.Object({
    environmentName: t.Optional(
      t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
    ),
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListBackendEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendEnvironmentParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  CreateBackendEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBackendEnvironmentBody: t.Object({
    environmentName: t.String({
      pattern: '\\(\\?s\\).\\+',
      minLength: 1,
      maxLength: 255,
      description: ' The name for the backend environment. ',
    }),
    stackName: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 255,
        description: ' The AWS CloudFormation stack name of a backend environment. ',
      }),
    ),
    deploymentArtifacts: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 1000,
        description: ' The name of deployment artifacts. ',
      }),
    ),
  }),
  ListBranchesParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  ListBranchesQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListBranchesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBranchParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  CreateBranchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBranchBody: t.Object({
    branchName: t.String({
      pattern: '\\(\\?s\\).\\+',
      minLength: 1,
      maxLength: 255,
      description: ' The name for the branch. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The description for the branch. ',
      }),
    ),
    stage: t.Optional(
      t.UnionEnum(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST'], {
        description: ' Describes the current stage for the branch. ',
        default: undefined,
      }),
    ),
    framework: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 255,
        description: ' The framework for the branch. ',
      }),
    ),
    enableNotification: t.Optional(
      t.Boolean({ description: ' Enables notifications for the branch. ' }),
    ),
    enableAutoBuild: t.Optional(
      t.Boolean({ description: ' Enables auto building for the branch. ' }),
    ),
    environmentVariables: t.Optional(
      t.Record(t.String(), EnvValueSchema, {
        description: ' The environment variables for the branch. ',
      }),
    ),
    basicAuthCredentials: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 2000,
        description:
          ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
      }),
    ),
    enableBasicAuth: t.Optional(
      t.Boolean({ description: ' Enables basic authorization for the branch. ' }),
    ),
    enablePerformanceMode: t.Optional(
      t.Boolean({
        description:
          '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: ' The tag for the branch. ',
      }),
    ),
    buildSpec: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 25000,
        description: ' The build specification (build spec) file for an Amplify app build. ',
      }),
    ),
    ttl: t.Optional(
      t.String({
        pattern: '\\d*',
        minLength: 0,
        maxLength: 32,
        description: ' The content Time to Live (TTL) for the website in seconds. ',
      }),
    ),
    displayName: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 255,
        description: ' The display name for a branch. This is used as the default domain prefix. ',
      }),
    ),
    enablePullRequestPreview: t.Optional(
      t.Boolean({ description: ' Enables pull request previews for this branch. ' }),
    ),
    pullRequestEnvironmentName: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 20,
        description: ' The Amplify environment name for the pull request. ',
      }),
    ),
    backendEnvironmentArn: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 0,
        maxLength: 1000,
        description:
          ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
      }),
    ),
  }),
  CreateDeploymentParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  CreateDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeploymentBody: t.Object({
    fileMap: t.Optional(
      t.Record(t.String(), MD5HashSchema, {
        description:
          ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
      }),
    ),
  }),
  ListDomainAssociationsParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  ListDomainAssociationsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListDomainAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainAssociationParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  CreateDomainAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainAssociationBody: t.Object({
    domainName: t.String({
      pattern:
        '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
      maxLength: 64,
      description: ' The domain name for the domain association. ',
    }),
    enableAutoSubDomain: t.Optional(
      t.Boolean({ description: ' Enables the automated creation of subdomains for branches. ' }),
    ),
    subDomainSettings: t.Array(SubDomainSettingSchema, {
      maxItems: 500,
      description: ' The setting for the subdomain. ',
    }),
    autoSubDomainCreationPatterns: t.Optional(
      t.Array(AutoSubDomainCreationPatternSchema, {
        description: ' Sets the branch patterns for automatic subdomain creation. ',
      }),
    ),
    autoSubDomainIAMRole: t.Optional(
      t.String({
        pattern: '^$|^arn:aws:iam::\\d{12}:role.+',
        maxLength: 1000,
        description:
          ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
      }),
    ),
  }),
  ListWebhooksParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  ListWebhooksQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListWebhooksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWebhookParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  CreateWebhookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWebhookBody: t.Object({
    branchName: t.String({
      pattern: '\\(\\?s\\).\\+',
      minLength: 1,
      maxLength: 255,
      description: ' The name for a branch that is part of an Amplify app. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The description for a webhook. ',
      }),
    ),
  }),
  GetAppParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  GetAppHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAppParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  UpdateAppHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAppBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 255,
        description: ' The name for an Amplify app. ',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The description for an Amplify app. ',
      }),
    ),
    platform: t.Optional(
      t.UnionEnum(['WEB', 'WEB_DYNAMIC', 'WEB_COMPUTE'], {
        description:
          " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
        default: undefined,
      }),
    ),
    iamServiceRoleArn: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 0,
        maxLength: 1000,
        description:
          ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
      }),
    ),
    environmentVariables: t.Optional(
      t.Record(t.String(), EnvValueSchema, {
        description: ' The environment variables for an Amplify app. ',
      }),
    ),
    enableBranchAutoBuild: t.Optional(
      t.Boolean({ description: ' Enables branch auto-building for an Amplify app. ' }),
    ),
    enableBranchAutoDeletion: t.Optional(
      t.Boolean({
        description:
          ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
      }),
    ),
    enableBasicAuth: t.Optional(
      t.Boolean({ description: ' Enables basic authorization for an Amplify app. ' }),
    ),
    basicAuthCredentials: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 2000,
        description:
          ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
      }),
    ),
    customRules: t.Optional(
      t.Array(CustomRuleSchema, {
        description: ' The custom redirect and rewrite rules for an Amplify app. ',
      }),
    ),
    buildSpec: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 25000,
        description: ' The build specification (build spec) file for an Amplify app build. ',
      }),
    ),
    customHeaders: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 0,
        maxLength: 25000,
        description: 'The custom HTTP headers for an Amplify app.',
      }),
    ),
    enableAutoBranchCreation: t.Optional(
      t.Boolean({ description: ' Enables automated branch creation for an Amplify app. ' }),
    ),
    autoBranchCreationPatterns: t.Optional(
      t.Array(AutoBranchCreationPatternSchema, {
        description: ' Describes the automated branch creation glob patterns for an Amplify app. ',
      }),
    ),
    autoBranchCreationConfig: t.Optional(
      t.Object(
        {
          stage: t.Optional(t.Intersect([StageSchema, t.Unknown()])),
          framework: t.Optional(t.Intersect([FrameworkSchema, t.Unknown()])),
          enableAutoBuild: t.Optional(t.Intersect([EnableAutoBuildSchema, t.Unknown()])),
          environmentVariables: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
          basicAuthCredentials: t.Optional(t.Intersect([BasicAuthCredentialsSchema, t.Unknown()])),
          enableBasicAuth: t.Optional(t.Intersect([EnableBasicAuthSchema, t.Unknown()])),
          enablePerformanceMode: t.Optional(
            t.Intersect([EnablePerformanceModeSchema, t.Unknown()]),
          ),
          buildSpec: t.Optional(t.Intersect([BuildSpecSchema, t.Unknown()])),
          enablePullRequestPreview: t.Optional(
            t.Intersect([EnablePullRequestPreviewSchema, t.Unknown()]),
          ),
          pullRequestEnvironmentName: t.Optional(
            t.Intersect([PullRequestEnvironmentNameSchema, t.Unknown()]),
          ),
        },
        { description: ' Describes the automated branch creation configuration. ' },
      ),
    ),
    repository: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The name of the repository for an Amplify app ',
      }),
    ),
    oauthToken: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description:
          '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
      }),
    ),
    accessToken: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 255,
        description:
          '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
      }),
    ),
  }),
  DeleteAppParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  DeleteAppHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBackendEnvironmentParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    environmentName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  GetBackendEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteBackendEnvironmentParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    environmentName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  DeleteBackendEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetBranchParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  GetBranchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBranchParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  UpdateBranchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBranchBody: t.Object({
    description: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 1000,
        description: ' The description for the branch. ',
      }),
    ),
    framework: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 255,
        description: ' The framework for the branch. ',
      }),
    ),
    stage: t.Optional(
      t.UnionEnum(['PRODUCTION', 'BETA', 'DEVELOPMENT', 'EXPERIMENTAL', 'PULL_REQUEST'], {
        description: ' Describes the current stage for the branch. ',
        default: undefined,
      }),
    ),
    enableNotification: t.Optional(
      t.Boolean({ description: ' Enables notifications for the branch. ' }),
    ),
    enableAutoBuild: t.Optional(
      t.Boolean({ description: ' Enables auto building for the branch. ' }),
    ),
    environmentVariables: t.Optional(
      t.Record(t.String(), EnvValueSchema, {
        description: ' The environment variables for the branch. ',
      }),
    ),
    basicAuthCredentials: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 2000,
        description:
          ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
      }),
    ),
    enableBasicAuth: t.Optional(
      t.Boolean({ description: ' Enables basic authorization for the branch. ' }),
    ),
    enablePerformanceMode: t.Optional(
      t.Boolean({
        description:
          '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
      }),
    ),
    buildSpec: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).\\+',
        minLength: 1,
        maxLength: 25000,
        description: ' The build specification (build spec) file for an Amplify app build. ',
      }),
    ),
    ttl: t.Optional(
      t.String({
        pattern: '\\d*',
        minLength: 0,
        maxLength: 32,
        description: ' The content Time to Live (TTL) for the website in seconds. ',
      }),
    ),
    displayName: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 255,
        description: ' The display name for a branch. This is used as the default domain prefix. ',
      }),
    ),
    enablePullRequestPreview: t.Optional(
      t.Boolean({ description: ' Enables pull request previews for this branch. ' }),
    ),
    pullRequestEnvironmentName: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 20,
        description: ' The Amplify environment name for the pull request. ',
      }),
    ),
    backendEnvironmentArn: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 0,
        maxLength: 1000,
        description:
          ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
      }),
    ),
  }),
  DeleteBranchParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  DeleteBranchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDomainAssociationParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    domainName: t.String({
      pattern:
        '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
      maxLength: 64,
    }),
  }),
  GetDomainAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainAssociationParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    domainName: t.String({
      pattern:
        '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
      maxLength: 64,
    }),
  }),
  UpdateDomainAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainAssociationBody: t.Object({
    enableAutoSubDomain: t.Optional(
      t.Boolean({ description: ' Enables the automated creation of subdomains for branches. ' }),
    ),
    subDomainSettings: t.Optional(
      t.Array(SubDomainSettingSchema, {
        maxItems: 500,
        description: ' Describes the settings for the subdomain. ',
      }),
    ),
    autoSubDomainCreationPatterns: t.Optional(
      t.Array(AutoSubDomainCreationPatternSchema, {
        description: ' Sets the branch patterns for automatic subdomain creation. ',
      }),
    ),
    autoSubDomainIAMRole: t.Optional(
      t.String({
        pattern: '^$|^arn:aws:iam::\\d{12}:role.+',
        maxLength: 1000,
        description:
          ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
      }),
    ),
  }),
  DeleteDomainAssociationParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    domainName: t.String({
      pattern:
        '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
      maxLength: 64,
    }),
  }),
  DeleteDomainAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetJobParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
    jobId: t.String({ pattern: '[0-9]+', maxLength: 255 }),
  }),
  GetJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteJobParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
    jobId: t.String({ pattern: '[0-9]+', maxLength: 255 }),
  }),
  DeleteJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GenerateAccessLogsParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
  }),
  GenerateAccessLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GenerateAccessLogsBody: t.Object({
    startTime: t.Optional(
      t.Date({
        description:
          ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
      }),
    ),
    endTime: t.Optional(
      t.Date({
        description:
          ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
      }),
    ),
    domainName: t.String({
      pattern:
        '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
      maxLength: 64,
      description: ' The name of the domain. ',
    }),
  }),
  ListArtifactsParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
    jobId: t.String({ pattern: '[0-9]+', maxLength: 255 }),
  }),
  ListArtifactsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListArtifactsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobsParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  ListJobsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
  }),
  ListJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartJobParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  StartJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartJobBody: t.Object({
    jobId: t.Optional(
      t.String({
        pattern: '[0-9]+',
        maxLength: 255,
        description:
          ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
      }),
    ),
    jobType: t.UnionEnum(['RELEASE', 'RETRY', 'MANUAL', 'WEB_HOOK'], {
      description:
        ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
      default: undefined,
    }),
    jobReason: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 255,
        description: ' A descriptive reason for starting this job. ',
      }),
    ),
    commitId: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 255,
        description: ' The commit ID from a third-party repository provider for the job. ',
      }),
    ),
    commitMessage: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 10000,
        description: ' The commit message from a third-party repository provider for the job. ',
      }),
    ),
    commitTime: t.Optional(t.Date({ description: ' The commit date and time for the job. ' })),
  }),
  StartDeploymentParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
  }),
  StartDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDeploymentBody: t.Object({
    jobId: t.Optional(
      t.String({
        pattern: '[0-9]+',
        maxLength: 255,
        description:
          ' The job ID for this deployment, generated by the create deployment request. ',
      }),
    ),
    sourceUrl: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        maxLength: 3000,
        description:
          ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
      }),
    ),
  }),
  StopJobParams: t.Object({
    appId: t.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
    branchName: t.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
    jobId: t.String({ pattern: '[0-9]+', maxLength: 255 }),
  }),
  StopJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
