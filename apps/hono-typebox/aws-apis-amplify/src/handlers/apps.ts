import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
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
  MD5HashSchema,
  SubDomainSettingSchema,
  AutoSubDomainCreationPatternSchema,
} from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '\\(\\?s\\).\\+',
          minLength: 1,
          maxLength: 255,
          description: ' The name for an Amplify app. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The description for an Amplify app. ',
          }),
        ),
        repository: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The repository for an Amplify app. ',
          }),
        ),
        platform: Type.Optional(
          Type.Union(
            [Type.Literal('WEB'), Type.Literal('WEB_DYNAMIC'), Type.Literal('WEB_COMPUTE')],
            {
              description:
                " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
            },
          ),
        ),
        iamServiceRoleArn: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            minLength: 0,
            maxLength: 1000,
            description:
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
          }),
        ),
        oauthToken: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description:
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit. To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
        ),
        accessToken: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 255,
            description:
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you create a new app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
        ),
        environmentVariables: Type.Optional(
          Type.Record(Type.String(), EnvValueSchema, {
            description: ' The environment variables map for an Amplify app. ',
          }),
        ),
        enableBranchAutoBuild: Type.Optional(
          Type.Boolean({
            description: ' Enables the auto building of branches for an Amplify app. ',
          }),
        ),
        enableBranchAutoDeletion: Type.Optional(
          Type.Boolean({
            description:
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
          }),
        ),
        enableBasicAuth: Type.Optional(
          Type.Boolean({
            description:
              ' Enables basic authorization for an Amplify app. This will apply to all branches that are part of this app. ',
          }),
        ),
        basicAuthCredentials: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 2000,
            description:
              ' The credentials for basic authorization for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
        ),
        customRules: Type.Optional(
          Type.Array(CustomRuleSchema, {
            description: ' The custom rewrite and redirect rules for an Amplify app. ',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: ' The tag for an Amplify app. ',
          }),
        ),
        buildSpec: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 25000,
            description: ' The build specification (build spec) file for an Amplify app build. ',
          }),
        ),
        customHeaders: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            minLength: 0,
            maxLength: 25000,
            description: 'The custom HTTP headers for an Amplify app.',
          }),
        ),
        enableAutoBranchCreation: Type.Optional(
          Type.Boolean({ description: ' Enables automated branch creation for an Amplify app. ' }),
        ),
        autoBranchCreationPatterns: Type.Optional(
          Type.Array(AutoBranchCreationPatternSchema, {
            description: ' The automated branch creation glob patterns for an Amplify app. ',
          }),
        ),
        autoBranchCreationConfig: Type.Optional(
          Type.Object(
            {
              stage: Type.Optional(
                Type.Intersect([
                  StageSchema,
                  Type.Any({
                    description: ' Describes the current stage for the autocreated branch. ',
                  }),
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
                  Type.Any({
                    description: ' The environment variables for the autocreated branch. ',
                  }),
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
                  Type.Any({
                    description: ' Enables basic authorization for the autocreated branch. ',
                  }),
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
                    description:
                      ' The build specification (build spec) for the autocreated branch. ',
                  }),
                ]),
              ),
              enablePullRequestPreview: Type.Optional(
                Type.Intersect([
                  EnablePullRequestPreviewSchema,
                  Type.Any({
                    description: ' Enables pull request previews for the autocreated branch. ',
                  }),
                ]),
              ),
              pullRequestEnvironmentName: Type.Optional(
                Type.Intersect([
                  PullRequestEnvironmentNameSchema,
                  Type.Any({ description: ' The Amplify environment name for the pull request. ' }),
                ]),
              ),
            },
            { description: ' Describes the automated branch creation configuration. ' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/backendenvironments',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environmentName: Type.Optional(
          Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        ),
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/backendenvironments',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        environmentName: Type.String({
          pattern: '\\(\\?s\\).\\+',
          minLength: 1,
          maxLength: 255,
          description: ' The name for the backend environment. ',
        }),
        stackName: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 255,
            description: ' The AWS CloudFormation stack name of a backend environment. ',
          }),
        ),
        deploymentArtifacts: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 1000,
            description: ' The name of deployment artifacts. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        branchName: Type.String({
          pattern: '\\(\\?s\\).\\+',
          minLength: 1,
          maxLength: 255,
          description: ' The name for the branch. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The description for the branch. ',
          }),
        ),
        stage: Type.Optional(
          Type.Union(
            [
              Type.Literal('PRODUCTION'),
              Type.Literal('BETA'),
              Type.Literal('DEVELOPMENT'),
              Type.Literal('EXPERIMENTAL'),
              Type.Literal('PULL_REQUEST'),
            ],
            { description: ' Describes the current stage for the branch. ' },
          ),
        ),
        framework: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 255,
            description: ' The framework for the branch. ',
          }),
        ),
        enableNotification: Type.Optional(
          Type.Boolean({ description: ' Enables notifications for the branch. ' }),
        ),
        enableAutoBuild: Type.Optional(
          Type.Boolean({ description: ' Enables auto building for the branch. ' }),
        ),
        environmentVariables: Type.Optional(
          Type.Record(Type.String(), EnvValueSchema, {
            description: ' The environment variables for the branch. ',
          }),
        ),
        basicAuthCredentials: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 2000,
            description:
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
        ),
        enableBasicAuth: Type.Optional(
          Type.Boolean({ description: ' Enables basic authorization for the branch. ' }),
        ),
        enablePerformanceMode: Type.Optional(
          Type.Boolean({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: ' The tag for the branch. ',
          }),
        ),
        buildSpec: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 25000,
            description: ' The build specification (build spec) file for an Amplify app build. ',
          }),
        ),
        ttl: Type.Optional(
          Type.String({
            pattern: '\\d*',
            minLength: 0,
            maxLength: 32,
            description: ' The content Time to Live (TTL) for the website in seconds. ',
          }),
        ),
        displayName: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 255,
            description:
              ' The display name for a branch. This is used as the default domain prefix. ',
          }),
        ),
        enablePullRequestPreview: Type.Optional(
          Type.Boolean({ description: ' Enables pull request previews for this branch. ' }),
        ),
        pullRequestEnvironmentName: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 20,
            description: ' The Amplify environment name for the pull request. ',
          }),
        ),
        backendEnvironmentArn: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            minLength: 0,
            maxLength: 1000,
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName/deployments',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        fileMap: Type.Optional(
          Type.Record(Type.String(), MD5HashSchema, {
            description:
              ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/domains',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/domains',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        domainName: Type.String({
          pattern:
            '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
          maxLength: 64,
          description: ' The domain name for the domain association. ',
        }),
        enableAutoSubDomain: Type.Optional(
          Type.Boolean({
            description: ' Enables the automated creation of subdomains for branches. ',
          }),
        ),
        subDomainSettings: Type.Array(SubDomainSettingSchema, {
          maxItems: 500,
          description: ' The setting for the subdomain. ',
        }),
        autoSubDomainCreationPatterns: Type.Optional(
          Type.Array(AutoSubDomainCreationPatternSchema, {
            description: ' Sets the branch patterns for automatic subdomain creation. ',
          }),
        ),
        autoSubDomainIAMRole: Type.Optional(
          Type.String({
            pattern: '^$|^arn:aws:iam::\\d{12}:role.+',
            maxLength: 1000,
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/webhooks',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/webhooks',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        branchName: Type.String({
          pattern: '\\(\\?s\\).\\+',
          minLength: 1,
          maxLength: 255,
          description: ' The name for a branch that is part of an Amplify app. ',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The description for a webhook. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 255,
            description: ' The name for an Amplify app. ',
          }),
        ),
        description: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The description for an Amplify app. ',
          }),
        ),
        platform: Type.Optional(
          Type.Union(
            [Type.Literal('WEB'), Type.Literal('WEB_DYNAMIC'), Type.Literal('WEB_COMPUTE')],
            {
              description:
                " The platform for the Amplify app. For a static app, set the platform type to <code>WEB</code>. For a dynamic server-side rendered (SSR) app, set the platform type to <code>WEB_COMPUTE</code>. For an app requiring Amplify Hosting's original SSR support only, set the platform type to <code>WEB_DYNAMIC</code>.",
            },
          ),
        ),
        iamServiceRoleArn: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            minLength: 0,
            maxLength: 1000,
            description:
              ' The AWS Identity and Access Management (IAM) service role for an Amplify app. ',
          }),
        ),
        environmentVariables: Type.Optional(
          Type.Record(Type.String(), EnvValueSchema, {
            description: ' The environment variables for an Amplify app. ',
          }),
        ),
        enableBranchAutoBuild: Type.Optional(
          Type.Boolean({ description: ' Enables branch auto-building for an Amplify app. ' }),
        ),
        enableBranchAutoDeletion: Type.Optional(
          Type.Boolean({
            description:
              ' Automatically disconnects a branch in the Amplify Console when you delete a branch from your Git repository. ',
          }),
        ),
        enableBasicAuth: Type.Optional(
          Type.Boolean({ description: ' Enables basic authorization for an Amplify app. ' }),
        ),
        basicAuthCredentials: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 2000,
            description:
              ' The basic authorization credentials for an Amplify app. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
        ),
        customRules: Type.Optional(
          Type.Array(CustomRuleSchema, {
            description: ' The custom redirect and rewrite rules for an Amplify app. ',
          }),
        ),
        buildSpec: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 25000,
            description: ' The build specification (build spec) file for an Amplify app build. ',
          }),
        ),
        customHeaders: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            minLength: 0,
            maxLength: 25000,
            description: 'The custom HTTP headers for an Amplify app.',
          }),
        ),
        enableAutoBranchCreation: Type.Optional(
          Type.Boolean({ description: ' Enables automated branch creation for an Amplify app. ' }),
        ),
        autoBranchCreationPatterns: Type.Optional(
          Type.Array(AutoBranchCreationPatternSchema, {
            description:
              ' Describes the automated branch creation glob patterns for an Amplify app. ',
          }),
        ),
        autoBranchCreationConfig: Type.Optional(
          Type.Object(
            {
              stage: Type.Optional(
                Type.Intersect([
                  StageSchema,
                  Type.Any({
                    description: ' Describes the current stage for the autocreated branch. ',
                  }),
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
                  Type.Any({
                    description: ' The environment variables for the autocreated branch. ',
                  }),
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
                  Type.Any({
                    description: ' Enables basic authorization for the autocreated branch. ',
                  }),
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
                    description:
                      ' The build specification (build spec) for the autocreated branch. ',
                  }),
                ]),
              ),
              enablePullRequestPreview: Type.Optional(
                Type.Intersect([
                  EnablePullRequestPreviewSchema,
                  Type.Any({
                    description: ' Enables pull request previews for the autocreated branch. ',
                  }),
                ]),
              ),
              pullRequestEnvironmentName: Type.Optional(
                Type.Intersect([
                  PullRequestEnvironmentNameSchema,
                  Type.Any({ description: ' The Amplify environment name for the pull request. ' }),
                ]),
              ),
            },
            { description: ' Describes the automated branch creation configuration. ' },
          ),
        ),
        repository: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The name of the repository for an Amplify app ',
          }),
        ),
        oauthToken: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description:
              '<p>The OAuth token for a third-party source control system for an Amplify app. The OAuth token is used to create a webhook and a read-only deploy key using SSH cloning. The OAuth token is not stored.</p> <p>Use <code>oauthToken</code> for repository providers other than GitHub, such as Bitbucket or CodeCommit.</p> <p>To authorize access to GitHub as your repository provider, use <code>accessToken</code>.</p> <p>You must specify either <code>oauthToken</code> or <code>accessToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
        ),
        accessToken: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 255,
            description:
              '<p>The personal access token for a GitHub repository for an Amplify app. The personal access token is used to authorize access to a GitHub repository using the Amplify GitHub App. The token is not stored.</p> <p>Use <code>accessToken</code> for GitHub repositories only. To authorize access to a repository provider such as Bitbucket or CodeCommit, use <code>oauthToken</code>.</p> <p>You must specify either <code>accessToken</code> or <code>oauthToken</code> when you update an app.</p> <p>Existing Amplify apps deployed from a GitHub repository using OAuth continue to work with CI/CD. However, we strongly recommend that you migrate these apps to use the GitHub App. For more information, see <a href="https://docs.aws.amazon.com/amplify/latest/UserGuide/setting-up-GitHub-access.html#migrating-to-github-app-auth">Migrating an existing OAuth app to the Amplify GitHub App</a> in the <i>Amplify User Guide</i> .</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/backendenvironments/:environmentName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        environmentName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/backendenvironments/:environmentName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        environmentName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 1000,
            description: ' The description for the branch. ',
          }),
        ),
        framework: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 255,
            description: ' The framework for the branch. ',
          }),
        ),
        stage: Type.Optional(
          Type.Union(
            [
              Type.Literal('PRODUCTION'),
              Type.Literal('BETA'),
              Type.Literal('DEVELOPMENT'),
              Type.Literal('EXPERIMENTAL'),
              Type.Literal('PULL_REQUEST'),
            ],
            { description: ' Describes the current stage for the branch. ' },
          ),
        ),
        enableNotification: Type.Optional(
          Type.Boolean({ description: ' Enables notifications for the branch. ' }),
        ),
        enableAutoBuild: Type.Optional(
          Type.Boolean({ description: ' Enables auto building for the branch. ' }),
        ),
        environmentVariables: Type.Optional(
          Type.Record(Type.String(), EnvValueSchema, {
            description: ' The environment variables for the branch. ',
          }),
        ),
        basicAuthCredentials: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 2000,
            description:
              ' The basic authorization credentials for the branch. You must base64-encode the authorization credentials and provide them in the format <code>user:password</code>.',
          }),
        ),
        enableBasicAuth: Type.Optional(
          Type.Boolean({ description: ' Enables basic authorization for the branch. ' }),
        ),
        enablePerformanceMode: Type.Optional(
          Type.Boolean({
            description:
              '<p>Enables performance mode for the branch.</p> <p>Performance mode optimizes for faster hosting performance by keeping content cached at the edge for a longer interval. When performance mode is enabled, hosting configuration or code changes can take up to 10 minutes to roll out. </p>',
          }),
        ),
        buildSpec: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).\\+',
            minLength: 1,
            maxLength: 25000,
            description: ' The build specification (build spec) file for an Amplify app build. ',
          }),
        ),
        ttl: Type.Optional(
          Type.String({
            pattern: '\\d*',
            minLength: 0,
            maxLength: 32,
            description: ' The content Time to Live (TTL) for the website in seconds. ',
          }),
        ),
        displayName: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 255,
            description:
              ' The display name for a branch. This is used as the default domain prefix. ',
          }),
        ),
        enablePullRequestPreview: Type.Optional(
          Type.Boolean({ description: ' Enables pull request previews for this branch. ' }),
        ),
        pullRequestEnvironmentName: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 20,
            description: ' The Amplify environment name for the pull request. ',
          }),
        ),
        backendEnvironmentArn: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            minLength: 0,
            maxLength: 1000,
            description:
              ' The Amazon Resource Name (ARN) for a backend environment that is part of an Amplify app. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/branches/:branchName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/domains/:domainName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        domainName: Type.String({
          pattern:
            '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/domains/:domainName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        domainName: Type.String({
          pattern:
            '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        enableAutoSubDomain: Type.Optional(
          Type.Boolean({
            description: ' Enables the automated creation of subdomains for branches. ',
          }),
        ),
        subDomainSettings: Type.Optional(
          Type.Array(SubDomainSettingSchema, {
            maxItems: 500,
            description: ' Describes the settings for the subdomain. ',
          }),
        ),
        autoSubDomainCreationPatterns: Type.Optional(
          Type.Array(AutoSubDomainCreationPatternSchema, {
            description: ' Sets the branch patterns for automatic subdomain creation. ',
          }),
        ),
        autoSubDomainIAMRole: Type.Optional(
          Type.String({
            pattern: '^$|^arn:aws:iam::\\d{12}:role.+',
            maxLength: 1000,
            description:
              ' The required AWS Identity and Access Management (IAM) service role for the Amazon Resource Name (ARN) for automatically creating subdomains. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/domains/:domainName',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        domainName: Type.String({
          pattern:
            '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs/:jobId',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/branches/:branchName/jobs/:jobId',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/accesslogs',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        startTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              ' The time at which the logs should start. The time range specified is inclusive of the start time. ',
          }),
        ),
        endTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              ' The time at which the logs should end. The time range specified is inclusive of the end time. ',
          }),
        ),
        domainName: Type.String({
          pattern:
            '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
          maxLength: 64,
          description: ' The name of the domain. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs/:jobId/artifacts',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/branches/:branchName/jobs',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ pattern: '\\(\\?s\\).*', maxLength: 2000 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName/jobs',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        jobId: Type.Optional(
          Type.String({
            pattern: '[0-9]+',
            maxLength: 255,
            description:
              ' The unique ID for an existing job. This is required if the value of <code>jobType</code> is <code>RETRY</code>. ',
          }),
        ),
        jobType: Type.Union(
          [
            Type.Literal('RELEASE'),
            Type.Literal('RETRY'),
            Type.Literal('MANUAL'),
            Type.Literal('WEB_HOOK'),
          ],
          {
            description:
              ' Describes the type for the job. The job type <code>RELEASE</code> starts a new job with the latest change from the specified branch. This value is available only for apps that are connected to a repository. The job type <code>RETRY</code> retries an existing job. If the job type value is <code>RETRY</code>, the <code>jobId</code> is also required. ',
          },
        ),
        jobReason: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 255,
            description: ' A descriptive reason for starting this job. ',
          }),
        ),
        commitId: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 255,
            description: ' The commit ID from a third-party repository provider for the job. ',
          }),
        ),
        commitMessage: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 10000,
            description: ' The commit message from a third-party repository provider for the job. ',
          }),
        ),
        commitTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description: ' The commit date and time for the job. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/branches/:branchName/deployments/start',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        jobId: Type.Optional(
          Type.String({
            pattern: '[0-9]+',
            maxLength: 255,
            description:
              ' The job ID for this deployment, generated by the create deployment request. ',
          }),
        ),
        sourceUrl: Type.Optional(
          Type.String({
            pattern: '\\(\\?s\\).*',
            maxLength: 3000,
            description:
              ' The source URL for this deployment, used when calling start deployment without create deployment. The source URL can be any HTTP GET URL that is publicly accessible and downloads a single .zip file. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/branches/:branchName/jobs/:jobId/stop',
    tbValidator(
      'param',
      Type.Object({
        appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
        branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
