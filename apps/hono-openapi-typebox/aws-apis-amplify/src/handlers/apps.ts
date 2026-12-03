import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      operationId: 'ListApps',
      description: ' Returns a list of the existing Amplify apps. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListAppsResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateAppResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
            Type.Boolean({
              description: ' Enables automated branch creation for an Amplify app. ',
            }),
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
                    Type.Any({
                      description: ' Enables auto building for the autocreated branch. ',
                    }),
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
                    Type.Any({
                      description: ' The Amplify environment name for the pull request. ',
                    }),
                  ]),
                ),
              },
              { description: ' Describes the automated branch creation configuration. ' },
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListBackendEnvironmentsResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateBackendEnvironmentResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListBranchesResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateBranchResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDeploymentResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          fileMap: Type.Optional(
            Type.Record(Type.String(), MD5HashSchema, {
              description:
                ' An optional file map that contains the file name as the key and the file content md5 hash as the value. If this argument is provided, the service will generate a unique upload URL per file. Otherwise, the service will only generate a single upload URL for the zipped files. ',
            }),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDomainAssociationsResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDomainAssociationResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListWebhooksResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreateWebhookResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetAppResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateAppResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
            Type.Boolean({
              description: ' Enables automated branch creation for an Amplify app. ',
            }),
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
                    Type.Any({
                      description: ' Enables auto building for the autocreated branch. ',
                    }),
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
                    Type.Any({
                      description: ' The Amplify environment name for the pull request. ',
                    }),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteAppResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetBackendEnvironmentResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          environmentName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteBackendEnvironmentResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          environmentName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetBranchResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UpdateBranchResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteBranchResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDomainAssociationResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          domainName: Type.String({
            pattern:
              '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDomainAssociationResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          domainName: Type.String({
            pattern:
              '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDomainAssociationResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'DependentServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependentServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          domainName: Type.String({
            pattern:
              '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$',
            maxLength: 64,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetJobResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
          jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteJobResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
          jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GenerateAccessLogsResultSchema)),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListArtifactsResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
          jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListJobsResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StartJobResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
              description:
                ' The commit message from a third-party repository provider for the job. ',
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartDeploymentResultSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StopJobResultSchema)) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'UnauthorizedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String({ pattern: 'd[a-z0-9]+', minLength: 1, maxLength: 20 }),
          branchName: Type.String({ pattern: '\\(\\?s\\).\\+', minLength: 1, maxLength: 255 }),
          jobId: Type.String({ pattern: '[0-9]+', maxLength: 255 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
