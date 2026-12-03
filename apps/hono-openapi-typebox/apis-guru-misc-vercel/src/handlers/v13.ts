import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const v13Handler = new Hono()
  .post(
    '/v13/deployments',
    describeRoute({
      description:
        'Create a new deployment with all the required and intended data. If the deployment is not a git deployment, all files must be provided with the request, either referenced or inlined. Additionally, a deployment id can be specified to redeploy a previous deployment.',
      operationId: 'createDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      alias: Type.Array(Type.String(), {
                        description:
                          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                        examples: [[]],
                      }),
                      aliasAssigned: Type.Boolean({
                        description:
                          'A boolean that will be true when the aliases from the alias property were assigned successfully',
                        examples: [true],
                      }),
                      aliasAssignedAt: Type.Optional(
                        Type.Union([Type.Union([Type.Number(), Type.Boolean()]), Type.Null()]),
                      ),
                      aliasError: Type.Optional(
                        Type.Union([
                          Type.Object(
                            { code: Type.String(), message: Type.String() },
                            {
                              description:
                                'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                              examples: [null],
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      aliasWarning: Type.Optional(
                        Type.Union([
                          Type.Object({
                            action: Type.Optional(Type.String()),
                            code: Type.String(),
                            link: Type.Optional(Type.String()),
                            message: Type.String(),
                          }),
                          Type.Null(),
                        ]),
                      ),
                      automaticAliases: Type.Optional(Type.Array(Type.String())),
                      bootedAt: Type.Number(),
                      build: Type.Object({
                        env: Type.Array(Type.String(), {
                          description:
                            'The keys of the environment variables that were assigned during the build phase.',
                          examples: [['MY_ENV_VAR']],
                        }),
                      }),
                      buildErrorAt: Type.Optional(Type.Number()),
                      buildingAt: Type.Number(),
                      builds: Type.Optional(Type.Array(Type.Object({}))),
                      canceledAt: Type.Optional(Type.Number()),
                      checksConclusion: Type.Optional(
                        Type.Union([
                          Type.Literal('succeeded'),
                          Type.Literal('failed'),
                          Type.Literal('skipped'),
                          Type.Literal('canceled'),
                        ]),
                      ),
                      checksState: Type.Optional(
                        Type.Union([
                          Type.Literal('registered'),
                          Type.Literal('running'),
                          Type.Literal('completed'),
                        ]),
                      ),
                      createdAt: Type.Number({
                        description:
                          'A number containing the date when the deployment was created in milliseconds',
                        examples: [1540257589405],
                      }),
                      createdIn: Type.String({
                        description: 'The region where the deployment was first created',
                        examples: ['sfo1'],
                      }),
                      creator: Type.Object(
                        {
                          uid: Type.String({
                            description: 'The ID of the user that created the deployment',
                            examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                          }),
                          username: Type.Optional(
                            Type.String({
                              description: 'The username of the user that created the deployment',
                              examples: ['john-doe'],
                            }),
                          ),
                        },
                        { description: 'Information about the deployment creator' },
                      ),
                      env: Type.Array(Type.String(), {
                        description:
                          'The keys of the environment variables that were assigned during runtime',
                        examples: [['MY_SECRET']],
                      }),
                      errorCode: Type.Optional(Type.String()),
                      errorLink: Type.Optional(Type.String()),
                      errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      errorStep: Type.Optional(Type.String()),
                      functions: Type.Optional(
                        Type.Union([
                          Type.Record(
                            Type.String(),
                            Type.Object(
                              {
                                excludeFiles: Type.Optional(Type.String()),
                                includeFiles: Type.Optional(Type.String()),
                                maxDuration: Type.Optional(Type.Number()),
                                memory: Type.Optional(Type.Number()),
                                runtime: Type.Optional(Type.String()),
                              },
                              {
                                description:
                                  'An object used to configure your Serverless Functions',
                                examples: [{ 'api/test.js': { memory: 3008 } }],
                              },
                            ),
                            {
                              description: 'An object used to configure your Serverless Functions',
                              examples: [{ 'api/test.js': { memory: 3008 } }],
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      gitRepo: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              namespace: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Boolean(),
                              projectId: Type.Number(),
                              type: Type.Literal('gitlab'),
                              url: Type.String(),
                            }),
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              org: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Boolean(),
                              repo: Type.String(),
                              repoId: Type.Number(),
                              repoOwnerId: Type.String(),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              owner: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Boolean(),
                              repoUuid: Type.String(),
                              slug: Type.String(),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.String(),
                            }),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      gitSource: Type.Optional(
                        Type.Union([
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repoId: Type.Union([Type.String(), Type.Number()]),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github'),
                          }),
                          Type.Object({
                            org: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repo: Type.String(),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github'),
                          }),
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            projectId: Type.Union([Type.String(), Type.Number()]),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('gitlab'),
                          }),
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repoUuid: Type.String(),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('bitbucket'),
                            workspaceUuid: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            owner: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            sha: Type.Optional(Type.String()),
                            slug: Type.String(),
                            type: Type.Literal('bitbucket'),
                          }),
                          Type.Object({
                            gitUrl: Type.String(),
                            ref: Type.String(),
                            sha: Type.String(),
                            type: Type.Literal('custom'),
                          }),
                          Type.Object({
                            org: Type.Optional(Type.String()),
                            ref: Type.String(),
                            repo: Type.Optional(Type.String()),
                            repoId: Type.Number(),
                            sha: Type.String(),
                            type: Type.Literal('github'),
                          }),
                          Type.Object({
                            projectId: Type.Number(),
                            ref: Type.String(),
                            sha: Type.String(),
                            type: Type.Literal('gitlab'),
                          }),
                          Type.Object({
                            owner: Type.Optional(Type.String()),
                            ref: Type.String(),
                            repoUuid: Type.String(),
                            sha: Type.String(),
                            slug: Type.Optional(Type.String()),
                            type: Type.Literal('bitbucket'),
                            workspaceUuid: Type.String(),
                          }),
                        ]),
                      ),
                      id: Type.String({
                        description: 'A string holding the unique ID of the deployment',
                        examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                      }),
                      inspectorUrl: Type.Union([
                        Type.String({
                          description: 'Vercel URL to inspect the deployment.',
                          examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
                        }),
                        Type.Null(),
                      ]),
                      isInConcurrentBuildsQueue: Type.Boolean({
                        description:
                          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                        examples: [false],
                      }),
                      lambdas: Type.Optional(
                        Type.Array(
                          Type.Object({
                            createdAt: Type.Optional(Type.Number()),
                            entrypoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            id: Type.String(),
                            output: Type.Array(
                              Type.Object({ functionName: Type.String(), path: Type.String() }),
                            ),
                            readyState: Type.Optional(
                              Type.Union([
                                Type.Literal('BUILDING'),
                                Type.Literal('ERROR'),
                                Type.Literal('INITIALIZING'),
                                Type.Literal('READY'),
                              ]),
                            ),
                            readyStateAt: Type.Optional(Type.Number()),
                          }),
                        ),
                      ),
                      meta: Type.Record(
                        Type.String(),
                        Type.String({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                        {
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        },
                      ),
                      monorepoManager: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'An monorepo manager that was used for the deployment',
                            examples: ['turbo'],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      name: Type.String({
                        description:
                          'The name of the project associated with the deployment at the time that the deployment was created',
                        examples: ['my-project'],
                      }),
                      ownerId: Type.String({
                        description: 'The unique ID of the user or team the deployment belongs to',
                        examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                      }),
                      plan: Type.Union(
                        [
                          Type.Literal('hobby'),
                          Type.Literal('enterprise'),
                          Type.Literal('pro'),
                          Type.Literal('oss'),
                        ],
                        {
                          description: 'The pricing plan the deployment was made under',
                          examples: ['pro'],
                        },
                      ),
                      previewCommentsEnabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether or not preview comments are enabled for the deployment',
                          examples: [false],
                        }),
                      ),
                      projectId: Type.String({
                        description: 'The ID of the project the deployment is associated with',
                        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                      }),
                      public: Type.Boolean({
                        description:
                          'A boolean representing if the deployment is public or not. By default this is `false`',
                        examples: [false],
                      }),
                      readyState: Type.Union(
                        [
                          Type.Literal('QUEUED'),
                          Type.Literal('BUILDING'),
                          Type.Literal('ERROR'),
                          Type.Literal('INITIALIZING'),
                          Type.Literal('READY'),
                          Type.Literal('CANCELED'),
                        ],
                        {
                          description:
                            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                          examples: ['READY'],
                        },
                      ),
                      regions: Type.Array(Type.String(), {
                        description: 'The regions the deployment exists in',
                        examples: [['sfo1']],
                      }),
                      routes: Type.Union([
                        Type.Array(
                          Type.Union([
                            Type.Object(
                              {
                                caseSensitive: Type.Optional(Type.Boolean()),
                                check: Type.Optional(Type.Boolean()),
                                continue: Type.Optional(Type.Boolean()),
                                dest: Type.Optional(Type.String()),
                                has: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        type: Type.Literal('host'),
                                        value: Type.String(),
                                      }),
                                      Type.Object({
                                        key: Type.String(),
                                        type: Type.Union([
                                          Type.Literal('header'),
                                          Type.Literal('cookie'),
                                          Type.Literal('query'),
                                        ]),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ]),
                                  ),
                                ),
                                headers: Type.Optional(Type.Record(Type.String(), Type.String())),
                                important: Type.Optional(Type.Boolean()),
                                locale: Type.Optional(
                                  Type.Object({
                                    cookie: Type.Optional(Type.String()),
                                    redirect: Type.Optional(
                                      Type.Record(Type.String(), Type.String(), {
                                        description:
                                          'Construct a type with a set of properties K of type T',
                                      }),
                                    ),
                                  }),
                                ),
                                methods: Type.Optional(Type.Array(Type.String())),
                                middleware: Type.Optional(
                                  Type.Number({
                                    description:
                                      'A middleware index in the `middleware` key under the build result',
                                  }),
                                ),
                                middlewarePath: Type.Optional(
                                  Type.String({
                                    description:
                                      'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                  }),
                                ),
                                middlewareRawSrc: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'The original middleware matchers.',
                                  }),
                                ),
                                missing: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        type: Type.Literal('host'),
                                        value: Type.String(),
                                      }),
                                      Type.Object({
                                        key: Type.String(),
                                        type: Type.Union([
                                          Type.Literal('header'),
                                          Type.Literal('cookie'),
                                          Type.Literal('query'),
                                        ]),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ]),
                                  ),
                                ),
                                override: Type.Optional(Type.Boolean()),
                                src: Type.String(),
                                status: Type.Optional(Type.Number()),
                              },
                              {
                                description:
                                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                              },
                            ),
                            Type.Object(
                              {
                                dest: Type.Optional(Type.String()),
                                handle: Type.Union([
                                  Type.Literal('filesystem'),
                                  Type.Literal('hit'),
                                  Type.Literal('miss'),
                                  Type.Literal('rewrite'),
                                  Type.Literal('error'),
                                  Type.Literal('resource'),
                                ]),
                                src: Type.Optional(Type.String()),
                                status: Type.Optional(Type.Number()),
                              },
                              {
                                description:
                                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                              },
                            ),
                            Type.Object(
                              {
                                continue: Type.Boolean(),
                                middleware: Type.Literal(0),
                                src: Type.String(),
                              },
                              {
                                description:
                                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                              },
                            ),
                          ]),
                          {
                            description:
                              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                          },
                        ),
                        Type.Null(),
                      ]),
                      source: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('cli'),
                            Type.Literal('git'),
                            Type.Literal('import'),
                            Type.Literal('import/repo'),
                            Type.Literal('clone/repo'),
                          ],
                          {
                            description: 'Where was the deployment created from',
                            examples: ['cli'],
                          },
                        ),
                      ),
                      target: Type.Optional(
                        Type.Union([
                          Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                            description:
                              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                            examples: [null],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      team: Type.Optional(
                        Type.Object(
                          {
                            id: Type.String({
                              description: 'The ID of the team owner',
                              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                            }),
                            name: Type.String({
                              description: 'The name of the team owner',
                              examples: ['FSociety'],
                            }),
                            slug: Type.String({
                              description: 'The slug of the team owner',
                              examples: ['fsociety'],
                            }),
                          },
                          { description: 'The team that owns the deployment if any' },
                        ),
                      ),
                      type: Type.Literal('LAMBDAS'),
                      url: Type.String({
                        description: 'A string with the unique URL of the deployment',
                        examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                      }),
                      userAliases: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'An array of domains that were provided by the user when creating the Deployment.',
                          examples: [['sub1.example.com', 'sub2.example.com']],
                        }),
                      ),
                      version: Type.Literal(2, {
                        description: 'The platform version that was used to create the deployment.',
                        examples: [2],
                      }),
                    },
                    { description: 'The successfully created deployment' },
                  ),
                ),
              ),
            },
          },
          description: 'The successfully created deployment',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated\nDeploying to Serverless Functions to multiple regions requires a plan update',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: 'The deployment project is being transferred' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create a new deployment',
      tags: ['deployments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          forceNew: Type.Optional(
            Type.Union([Type.Literal('0'), Type.Literal('1')], {
              description: 'Forces a new deployment even if there is a previous similar deployment',
            }),
          ),
          skipAutoDetectionConfirmation: Type.Optional(
            Type.Union([Type.Literal('0'), Type.Literal('1')], {
              description:
                'Allows to skip framework detection so the API would not fail to ask for confirmation',
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            $schema: Type.Optional(
              Type.String({
                description:
                  'Ignored. Can be set to get completions, validations and documentation in some editors.',
                examples: [['https://openapi.vercel.sh/vercel.json']],
              }),
            ),
            alias: Type.Optional(
              Type.Array(Type.String({ maxLength: 253 }), {
                maxItems: 50,
                description:
                  'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
                examples: [['example.vercel.app']],
              }),
            ),
            build: Type.Optional(
              Type.Object(
                {
                  env: Type.Optional(
                    Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
                      minProperties: 0,
                      maxProperties: 100,
                      description:
                        "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
                      examples: [{ A_SECRET: '@a-secret' }],
                      deprecated: true,
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'An object containing another object with information to be passed to the Build Process',
                  deprecated: true,
                },
              ),
            ),
            buildCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The build command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            builds: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    config: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Optionally, an object including arbitrary metadata to be passed to the Builder',
                        },
                      ),
                    ),
                    src: Type.Optional(
                      Type.String({
                        maxLength: 4096,
                        description:
                          'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                      }),
                    ),
                    use: Type.String({
                      maxLength: 256,
                      description:
                        'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                    }),
                  },
                  { additionalProperties: false },
                ),
                {
                  minItems: 0,
                  maxItems: 128,
                  description:
                    'A list of build descriptions whose src references valid source files.',
                  deprecated: true,
                },
              ),
            ),
            cleanUrls: Type.Optional(
              Type.Boolean({
                description:
                  'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
              }),
            ),
            crons: Type.Optional(
              Type.Array(
                Type.Object({
                  path: Type.String({ pattern: '^/.*', maxLength: 512 }),
                  schedule: Type.String({ maxLength: 256 }),
                }),
                {
                  maxItems: 20,
                  description:
                    'An array of cron jobs that should be created for production Deployments.',
                },
              ),
            ),
            deploymentId: Type.Optional(
              Type.String({
                description: 'An deployment id for an existing deployment to redeploy',
              }),
            ),
            devCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The dev command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            env: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
                minProperties: 0,
                maxProperties: 100,
                description:
                  "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
                examples: [{ A_SECRET: '@a-secret' }],
                deprecated: true,
              }),
            ),
            files: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Object(
                    {
                      data: Type.String({
                        description:
                          'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                      }),
                      encoding: Type.Optional(
                        Type.Union([Type.Literal('base64'), Type.Literal('utf-8')], {
                          description:
                            'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                        }),
                      ),
                      file: Type.String({
                        description: 'The file name including the whole path',
                        examples: ['folder/file.js'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description: 'Used in the case you want to inline a file inside the request',
                    },
                  ),
                  Type.Object(
                    {
                      file: Type.String({
                        description: 'The file path relative to the project root',
                        examples: ['folder/file.js'],
                      }),
                      sha: Type.Optional(
                        Type.String({
                          description:
                            'The file contents hashed with SHA1, used to check the integrity',
                        }),
                      ),
                      size: Type.Optional(Type.Integer({ description: 'The file size in bytes' })),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Used in the case you want to reference a file that was already uploaded',
                    },
                  ),
                ]),
                { description: 'A list of objects with the files to be deployed' },
              ),
            ),
            framework: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('blitzjs'),
                    Type.Literal('nextjs'),
                    Type.Literal('gatsby'),
                    Type.Literal('remix'),
                    Type.Literal('astro'),
                    Type.Literal('hexo'),
                    Type.Literal('eleventy'),
                    Type.Literal('docusaurus-2'),
                    Type.Literal('docusaurus'),
                    Type.Literal('preact'),
                    Type.Literal('solidstart'),
                    Type.Literal('dojo'),
                    Type.Literal('ember'),
                    Type.Literal('vue'),
                    Type.Literal('scully'),
                    Type.Literal('ionic-angular'),
                    Type.Literal('angular'),
                    Type.Literal('polymer'),
                    Type.Literal('svelte'),
                    Type.Literal('sveltekit'),
                    Type.Literal('sveltekit-1'),
                    Type.Literal('ionic-react'),
                    Type.Literal('create-react-app'),
                    Type.Literal('gridsome'),
                    Type.Literal('umijs'),
                    Type.Literal('sapper'),
                    Type.Literal('saber'),
                    Type.Literal('stencil'),
                    Type.Literal('nuxtjs'),
                    Type.Literal('redwoodjs'),
                    Type.Literal('hugo'),
                    Type.Literal('jekyll'),
                    Type.Literal('brunch'),
                    Type.Literal('middleman'),
                    Type.Literal('zola'),
                    Type.Literal('hydrogen'),
                    Type.Literal('vite'),
                    Type.Literal('vitepress'),
                    Type.Literal('vuepress'),
                    Type.Literal('parcel'),
                    Type.Literal('sanity'),
                  ],
                  {
                    description:
                      'The framework that is being used for this project. When `null` is used no framework is selected',
                  },
                ),
                Type.Null(),
              ]),
            ),
            functions: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  {
                    excludeFiles: Type.Optional(
                      Type.String({
                        maxLength: 256,
                        description:
                          'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                      }),
                    ),
                    includeFiles: Type.Optional(
                      Type.String({
                        maxLength: 256,
                        description:
                          'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                      }),
                    ),
                    maxDuration: Type.Optional(
                      Type.Number({
                        minimum: 1,
                        maximum: 900,
                        description:
                          'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                      }),
                    ),
                    memory: Type.Optional(
                      Type.Number({
                        minimum: 128,
                        maximum: 3008,
                        description:
                          'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                      }),
                    ),
                    runtime: Type.Optional(
                      Type.String({
                        maxLength: 256,
                        description: 'The npm package name of a Runtime, including its version',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                {
                  minProperties: 1,
                  maxProperties: 50,
                  description:
                    'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
                  examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }],
                },
              ),
            ),
            git: Type.Optional(
              Type.Object({
                deploymentEnabled: Type.Optional(
                  Type.Union([Type.Boolean(), Type.Record(Type.String(), Type.Boolean())], {
                    description:
                      'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
                    examples: [{ main: false }],
                  }),
                ),
              }),
            ),
            gitMetadata: Type.Optional(
              Type.Object(
                {
                  commitAuthorName: Type.Optional(
                    Type.String({
                      description: 'The name of the author of the commit',
                      examples: ['kyliau'],
                    }),
                  ),
                  commitMessage: Type.Optional(
                    Type.String({
                      description: 'The commit message',
                      examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
                    }),
                  ),
                  commitRef: Type.Optional(
                    Type.String({
                      description: 'The branch on which the commit was made',
                      examples: ['main'],
                    }),
                  ),
                  commitSha: Type.Optional(
                    Type.String({
                      description: 'The hash of the commit',
                      examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'],
                    }),
                  ),
                  dirty: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not there have been modifications to the working tree since the latest commit',
                      examples: [true],
                    }),
                  ),
                  remoteUrl: Type.String({
                    description: "The git repository's remote origin url",
                    examples: ['https://github.com/vercel/next.js'],
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Populates initial git metadata for different git providers.',
                },
              ),
            ),
            gitSource: Type.Optional(
              Type.Union(
                [
                  Type.Object({
                    ref: Type.String(),
                    repoId: Type.Union([Type.Number(), Type.String()]),
                    sha: Type.Optional(Type.String()),
                    type: Type.Literal('github'),
                  }),
                  Type.Object({
                    org: Type.String(),
                    ref: Type.String(),
                    repo: Type.String(),
                    sha: Type.Optional(Type.String()),
                    type: Type.Literal('github'),
                  }),
                  Type.Object({
                    projectId: Type.Union([Type.Number(), Type.String()]),
                    ref: Type.String(),
                    sha: Type.Optional(Type.String()),
                    type: Type.Literal('gitlab'),
                  }),
                  Type.Object({
                    ref: Type.String(),
                    repoUuid: Type.String(),
                    sha: Type.Optional(Type.String()),
                    type: Type.Literal('bitbucket'),
                    workspaceUuid: Type.Optional(Type.String()),
                  }),
                  Type.Object({
                    owner: Type.String(),
                    ref: Type.String(),
                    sha: Type.Optional(Type.String()),
                    slug: Type.String(),
                    type: Type.Literal('bitbucket'),
                  }),
                ],
                {
                  description:
                    'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
                },
              ),
            ),
            headers: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    has: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    headers: Type.Array(
                      Type.Object(
                        {
                          key: Type.String({ maxLength: 4096 }),
                          value: Type.String({ maxLength: 4096 }),
                        },
                        { additionalProperties: false },
                      ),
                      {
                        maxItems: 1024,
                        description:
                          'An array of key/value pairs representing each response header.',
                      },
                    ),
                    missing: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    source: Type.String({
                      maxLength: 4096,
                      description:
                        'A pattern that matches each incoming pathname (excluding querystring)',
                    }),
                  },
                  { additionalProperties: false },
                ),
                { maxItems: 1024, description: 'A list of header definitions.' },
              ),
            ),
            ignoreCommand: Type.Optional(
              Type.Union([Type.String({ maxLength: 256 }), Type.Null()]),
            ),
            installCommand: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The install command for this project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            meta: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
                maxProperties: 100,
                description:
                  "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
                examples: [{ foo: 'bar' }],
              }),
            ),
            monorepoManager: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.String({
              description: 'A string with the project name used in the deployment URL',
              examples: ['my-instant-deployment'],
            }),
            outputDirectory: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 256,
                  description:
                    'The output directory of the project. When `null` is used this value will be automatically detected',
                }),
                Type.Null(),
              ]),
            ),
            project: Type.Optional(
              Type.String({
                description:
                  'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
                examples: ['my-deployment-project'],
              }),
            ),
            projectSettings: Type.Optional(
              Type.Object(
                {
                  buildCommand: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The build command for this project. When `null` is used this value will be automatically detected',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  commandForIgnoringBuildStep: Type.Optional(
                    Type.Union([Type.String({ maxLength: 256 }), Type.Null()]),
                  ),
                  devCommand: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The dev command for this project. When `null` is used this value will be automatically detected',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  framework: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [
                          Type.Literal('blitzjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('gatsby'),
                          Type.Literal('remix'),
                          Type.Literal('astro'),
                          Type.Literal('hexo'),
                          Type.Literal('eleventy'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('docusaurus'),
                          Type.Literal('preact'),
                          Type.Literal('solidstart'),
                          Type.Literal('dojo'),
                          Type.Literal('ember'),
                          Type.Literal('vue'),
                          Type.Literal('scully'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('angular'),
                          Type.Literal('polymer'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('ionic-react'),
                          Type.Literal('create-react-app'),
                          Type.Literal('gridsome'),
                          Type.Literal('umijs'),
                          Type.Literal('sapper'),
                          Type.Literal('saber'),
                          Type.Literal('stencil'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('hugo'),
                          Type.Literal('jekyll'),
                          Type.Literal('brunch'),
                          Type.Literal('middleman'),
                          Type.Literal('zola'),
                          Type.Literal('hydrogen'),
                          Type.Literal('vite'),
                          Type.Literal('vitepress'),
                          Type.Literal('vuepress'),
                          Type.Literal('parcel'),
                          Type.Literal('sanity'),
                        ],
                        {
                          description:
                            'The framework that is being used for this project. When `null` is used no framework is selected',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  installCommand: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The install command for this project. When `null` is used this value will be automatically detected',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  outputDirectory: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The output directory of the project. When `null` is used this value will be automatically detected',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  rootDirectory: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  serverlessFunctionRegion: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 4,
                        description: 'The region to deploy Serverless Functions in this project',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  skipGitConnectDuringLink: Type.Optional(
                    Type.Boolean({
                      description:
                        'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                      deprecated: true,
                    }),
                  ),
                  sourceFilesOutsideRootDirectory: Type.Optional(
                    Type.Boolean({
                      description:
                        'Indicates if there are source files outside of the root directory, typically used for monorepos',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
                },
              ),
            ),
            public: Type.Optional(
              Type.Boolean({
                description: "Whether a deployment's source and logs are available publicly",
              }),
            ),
            redirects: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    destination: Type.String({
                      maxLength: 4096,
                      description:
                        'A location destination defined as an absolute pathname or external URL.',
                    }),
                    has: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    missing: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    permanent: Type.Optional(
                      Type.Boolean({
                        description:
                          'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                      }),
                    ),
                    source: Type.String({
                      maxLength: 4096,
                      description:
                        'A pattern that matches each incoming pathname (excluding querystring).',
                    }),
                  },
                  { additionalProperties: false },
                ),
                { maxItems: 1024, description: 'A list of redirect definitions.' },
              ),
            ),
            regions: Type.Optional(
              Type.Array(Type.String({ maxLength: 256 }), {
                minItems: 1,
                maxItems: 1000,
                description:
                  "An array of the regions the deployment's Serverless Functions should be deployed to",
                examples: [['sfo', 'bru']],
              }),
            ),
            rewrites: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    destination: Type.String({
                      maxLength: 4096,
                      description:
                        'An absolute pathname to an existing resource or an external URL.',
                    }),
                    has: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    missing: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    source: Type.String({
                      maxLength: 4096,
                      description:
                        'A pattern that matches each incoming pathname (excluding querystring).',
                    }),
                  },
                  { additionalProperties: false },
                ),
                { maxItems: 1024, description: 'A list of rewrite definitions.' },
              ),
            ),
            routes: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Object(
                    {
                      caseSensitive: Type.Optional(Type.Boolean()),
                      check: Type.Optional(Type.Boolean()),
                      continue: Type.Optional(Type.Boolean()),
                      dest: Type.Optional(Type.String({ maxLength: 4096 })),
                      has: Type.Optional(
                        Type.Array(
                          Type.Union([
                            Type.Object(
                              {
                                type: Type.Literal('host', {
                                  description: 'The type of request element to check',
                                }),
                                value: Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            Type.Object(
                              {
                                key: Type.String({
                                  maxLength: 4096,
                                  description:
                                    'The name of the element contained in the particular type',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('header'),
                                    Type.Literal('cookie'),
                                    Type.Literal('query'),
                                  ],
                                  { description: 'The type of request element to check' },
                                ),
                                value: Type.Optional(
                                  Type.String({
                                    maxLength: 4096,
                                    description:
                                      'A regular expression used to match the value. Named groups can be used in the destination',
                                  }),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                          {
                            maxItems: 16,
                            description: 'An array of requirements that are needed to match',
                          },
                        ),
                      ),
                      headers: Type.Optional(
                        Type.Record(Type.String(), Type.String({ maxLength: 4096 }), {
                          minProperties: 1,
                          maxProperties: 100,
                        }),
                      ),
                      important: Type.Optional(Type.Boolean()),
                      locale: Type.Optional(
                        Type.Object(
                          {
                            cookie: Type.Optional(Type.String({ maxLength: 4096 })),
                            default: Type.Optional(Type.String({ maxLength: 4096 })),
                            path: Type.Optional(Type.String({ maxLength: 4096 })),
                            redirect: Type.Optional(
                              Type.Record(Type.String(), Type.String({ maxLength: 4096 }), {
                                minProperties: 1,
                                maxProperties: 100,
                              }),
                            ),
                            value: Type.Optional(Type.String({ maxLength: 4096 })),
                          },
                          { additionalProperties: false, minProperties: 1 },
                        ),
                      ),
                      methods: Type.Optional(
                        Type.Array(Type.String({ maxLength: 32 }), { maxItems: 10 }),
                      ),
                      middleware: Type.Optional(Type.Number()),
                      middlewarePath: Type.Optional(Type.String()),
                      middlewareRawSrc: Type.Optional(Type.Array(Type.String())),
                      missing: Type.Optional(
                        Type.Array(
                          Type.Union([
                            Type.Object(
                              {
                                type: Type.Literal('host', {
                                  description: 'The type of request element to check',
                                }),
                                value: Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            Type.Object(
                              {
                                key: Type.String({
                                  maxLength: 4096,
                                  description:
                                    'The name of the element contained in the particular type',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('header'),
                                    Type.Literal('cookie'),
                                    Type.Literal('query'),
                                  ],
                                  { description: 'The type of request element to check' },
                                ),
                                value: Type.Optional(
                                  Type.String({
                                    maxLength: 4096,
                                    description:
                                      'A regular expression used to match the value. Named groups can be used in the destination',
                                  }),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                          {
                            maxItems: 16,
                            description: 'An array of requirements that are needed to match',
                          },
                        ),
                      ),
                      override: Type.Optional(Type.Boolean()),
                      src: Type.String({ maxLength: 4096 }),
                      status: Type.Optional(Type.Integer({ minimum: 100, maximum: 999 })),
                      user: Type.Optional(Type.Boolean()),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Object(
                    {
                      handle: Type.Union([
                        Type.Literal('error'),
                        Type.Literal('filesystem'),
                        Type.Literal('hit'),
                        Type.Literal('miss'),
                        Type.Literal('resource'),
                        Type.Literal('rewrite'),
                      ]),
                    },
                    { additionalProperties: false },
                  ),
                ]),
                {
                  maxItems: 1024,
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  deprecated: true,
                },
              ),
            ),
            target: Type.Optional(
              Type.Union([Type.Literal('staging'), Type.Literal('production')], {
                description:
                  'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
              }),
            ),
            trailingSlash: Type.Optional(
              Type.Boolean({
                description:
                  'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
              }),
            ),
            withLatestCommit: Type.Optional(
              Type.Boolean({
                description:
                  "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v13/deployments/:idOrUrl',
    describeRoute({
      description:
        'Retrieves information for a deployment either by supplying its ID (`id` property) or Hostname (`url` property). Additional details will be included when the authenticated user is an owner of the deployment.',
      operationId: 'getDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        alias: Type.Array(Type.String(), {
                          description:
                            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                          examples: [[]],
                        }),
                        aliasAssigned: Type.Boolean({
                          description:
                            'A boolean that will be true when the aliases from the alias property were assigned successfully',
                          examples: [true],
                        }),
                        aliasAssignedAt: Type.Optional(
                          Type.Union([Type.Union([Type.Number(), Type.Boolean()]), Type.Null()]),
                        ),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                                examples: [null],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        aliasWarning: Type.Optional(
                          Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        automaticAliases: Type.Optional(Type.Array(Type.String())),
                        bootedAt: Type.Number(),
                        build: Type.Object({
                          env: Type.Array(Type.String(), {
                            description:
                              'The keys of the environment variables that were assigned during the build phase.',
                            examples: [['MY_ENV_VAR']],
                          }),
                        }),
                        buildErrorAt: Type.Optional(Type.Number()),
                        buildingAt: Type.Number(),
                        builds: Type.Optional(Type.Array(Type.Object({}))),
                        canceledAt: Type.Optional(Type.Number()),
                        checksConclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('succeeded'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('canceled'),
                          ]),
                        ),
                        checksState: Type.Optional(
                          Type.Union([
                            Type.Literal('registered'),
                            Type.Literal('running'),
                            Type.Literal('completed'),
                          ]),
                        ),
                        createdAt: Type.Number({
                          description:
                            'A number containing the date when the deployment was created in milliseconds',
                          examples: [1540257589405],
                        }),
                        createdIn: Type.String({
                          description: 'The region where the deployment was first created',
                          examples: ['sfo1'],
                        }),
                        creator: Type.Object(
                          {
                            uid: Type.String({
                              description: 'The ID of the user that created the deployment',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                            username: Type.Optional(
                              Type.String({
                                description: 'The username of the user that created the deployment',
                                examples: ['john-doe'],
                              }),
                            ),
                          },
                          { description: 'Information about the deployment creator' },
                        ),
                        env: Type.Array(Type.String(), {
                          description:
                            'The keys of the environment variables that were assigned during runtime',
                          examples: [['MY_SECRET']],
                        }),
                        errorCode: Type.Optional(Type.String()),
                        errorLink: Type.Optional(Type.String()),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        errorStep: Type.Optional(Type.String()),
                        functions: Type.Optional(
                          Type.Union([
                            Type.Record(
                              Type.String(),
                              Type.Object(
                                {
                                  excludeFiles: Type.Optional(Type.String()),
                                  includeFiles: Type.Optional(Type.String()),
                                  maxDuration: Type.Optional(Type.Number()),
                                  memory: Type.Optional(Type.Number()),
                                  runtime: Type.Optional(Type.String()),
                                },
                                {
                                  description:
                                    'An object used to configure your Serverless Functions',
                                  examples: [{ 'api/test.js': { memory: 3008 } }],
                                },
                              ),
                              {
                                description:
                                  'An object used to configure your Serverless Functions',
                                examples: [{ 'api/test.js': { memory: 3008 } }],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        gitRepo: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                namespace: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Boolean(),
                                projectId: Type.Number(),
                                type: Type.Literal('gitlab'),
                                url: Type.String(),
                              }),
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                org: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Boolean(),
                                repo: Type.String(),
                                repoId: Type.Number(),
                                repoOwnerId: Type.String(),
                                type: Type.Literal('github'),
                              }),
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                owner: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Boolean(),
                                repoUuid: Type.String(),
                                slug: Type.String(),
                                type: Type.Literal('bitbucket'),
                                workspaceUuid: Type.String(),
                              }),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        gitSource: Type.Optional(
                          Type.Union([
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              projectId: Type.Union([Type.String(), Type.Number()]),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoUuid: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.Optional(Type.String()),
                            }),
                            Type.Object({
                              owner: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              slug: Type.String(),
                              type: Type.Literal('bitbucket'),
                            }),
                            Type.Object({
                              gitUrl: Type.String(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('custom'),
                            }),
                            Type.Object({
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              projectId: Type.Number(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              owner: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repoUuid: Type.String(),
                              sha: Type.String(),
                              slug: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.String(),
                            }),
                          ]),
                        ),
                        id: Type.String({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                        inspectorUrl: Type.Union([
                          Type.String({
                            description: 'Vercel URL to inspect the deployment.',
                            examples: [
                              'https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq',
                            ],
                          }),
                          Type.Null(),
                        ]),
                        isInConcurrentBuildsQueue: Type.Boolean({
                          description:
                            'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                          examples: [false],
                        }),
                        lambdas: Type.Optional(
                          Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              entrypoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              id: Type.String(),
                              output: Type.Array(
                                Type.Object({ functionName: Type.String(), path: Type.String() }),
                              ),
                              readyState: Type.Optional(
                                Type.Union([
                                  Type.Literal('BUILDING'),
                                  Type.Literal('ERROR'),
                                  Type.Literal('INITIALIZING'),
                                  Type.Literal('READY'),
                                ]),
                              ),
                              readyStateAt: Type.Optional(Type.Number()),
                            }),
                          ),
                        ),
                        meta: Type.Record(
                          Type.String(),
                          Type.String({
                            description: "An object containing the deployment's metadata",
                            examples: [{ foo: 'bar' }],
                          }),
                          {
                            description: "An object containing the deployment's metadata",
                            examples: [{ foo: 'bar' }],
                          },
                        ),
                        monorepoManager: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'An monorepo manager that was used for the deployment',
                              examples: ['turbo'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        name: Type.String({
                          description:
                            'The name of the project associated with the deployment at the time that the deployment was created',
                          examples: ['my-project'],
                        }),
                        ownerId: Type.String({
                          description:
                            'The unique ID of the user or team the deployment belongs to',
                          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                        }),
                        plan: Type.Union(
                          [
                            Type.Literal('hobby'),
                            Type.Literal('enterprise'),
                            Type.Literal('pro'),
                            Type.Literal('oss'),
                          ],
                          {
                            description: 'The pricing plan the deployment was made under',
                            examples: ['pro'],
                          },
                        ),
                        previewCommentsEnabled: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          }),
                        ),
                        projectId: Type.String({
                          description: 'The ID of the project the deployment is associated with',
                          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                        }),
                        public: Type.Boolean({
                          description:
                            'A boolean representing if the deployment is public or not. By default this is `false`',
                          examples: [false],
                        }),
                        readyState: Type.Union(
                          [
                            Type.Literal('QUEUED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('READY'),
                            Type.Literal('CANCELED'),
                          ],
                          {
                            description:
                              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                            examples: ['READY'],
                          },
                        ),
                        regions: Type.Array(Type.String(), {
                          description: 'The regions the deployment exists in',
                          examples: [['sfo1']],
                        }),
                        routes: Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Object(
                                {
                                  caseSensitive: Type.Optional(Type.Boolean()),
                                  check: Type.Optional(Type.Boolean()),
                                  continue: Type.Optional(Type.Boolean()),
                                  dest: Type.Optional(Type.String()),
                                  has: Type.Optional(
                                    Type.Array(
                                      Type.Union([
                                        Type.Object({
                                          type: Type.Literal('host'),
                                          value: Type.String(),
                                        }),
                                        Type.Object({
                                          key: Type.String(),
                                          type: Type.Union([
                                            Type.Literal('header'),
                                            Type.Literal('cookie'),
                                            Type.Literal('query'),
                                          ]),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ]),
                                    ),
                                  ),
                                  headers: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  important: Type.Optional(Type.Boolean()),
                                  locale: Type.Optional(
                                    Type.Object({
                                      cookie: Type.Optional(Type.String()),
                                      redirect: Type.Optional(
                                        Type.Record(Type.String(), Type.String(), {
                                          description:
                                            'Construct a type with a set of properties K of type T',
                                        }),
                                      ),
                                    }),
                                  ),
                                  methods: Type.Optional(Type.Array(Type.String())),
                                  middleware: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A middleware index in the `middleware` key under the build result',
                                    }),
                                  ),
                                  middlewarePath: Type.Optional(
                                    Type.String({
                                      description:
                                        'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                    }),
                                  ),
                                  middlewareRawSrc: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description: 'The original middleware matchers.',
                                    }),
                                  ),
                                  missing: Type.Optional(
                                    Type.Array(
                                      Type.Union([
                                        Type.Object({
                                          type: Type.Literal('host'),
                                          value: Type.String(),
                                        }),
                                        Type.Object({
                                          key: Type.String(),
                                          type: Type.Union([
                                            Type.Literal('header'),
                                            Type.Literal('cookie'),
                                            Type.Literal('query'),
                                          ]),
                                          value: Type.Optional(Type.String()),
                                        }),
                                      ]),
                                    ),
                                  ),
                                  override: Type.Optional(Type.Boolean()),
                                  src: Type.String(),
                                  status: Type.Optional(Type.Number()),
                                },
                                {
                                  description:
                                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                                },
                              ),
                              Type.Object(
                                {
                                  dest: Type.Optional(Type.String()),
                                  handle: Type.Union([
                                    Type.Literal('filesystem'),
                                    Type.Literal('hit'),
                                    Type.Literal('miss'),
                                    Type.Literal('rewrite'),
                                    Type.Literal('error'),
                                    Type.Literal('resource'),
                                  ]),
                                  src: Type.Optional(Type.String()),
                                  status: Type.Optional(Type.Number()),
                                },
                                {
                                  description:
                                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                                },
                              ),
                              Type.Object(
                                {
                                  continue: Type.Boolean(),
                                  middleware: Type.Literal(0),
                                  src: Type.String(),
                                },
                                {
                                  description:
                                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                                },
                              ),
                            ]),
                            {
                              description:
                                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                            },
                          ),
                          Type.Null(),
                        ]),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('cli'),
                              Type.Literal('git'),
                              Type.Literal('import'),
                              Type.Literal('import/repo'),
                              Type.Literal('clone/repo'),
                            ],
                            {
                              description: 'Where was the deployment created from',
                              examples: ['cli'],
                            },
                          ),
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        team: Type.Optional(
                          Type.Object(
                            {
                              id: Type.String({
                                description: 'The ID of the team owner',
                                examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                              }),
                              name: Type.String({
                                description: 'The name of the team owner',
                                examples: ['FSociety'],
                              }),
                              slug: Type.String({
                                description: 'The slug of the team owner',
                                examples: ['fsociety'],
                              }),
                            },
                            { description: 'The team that owns the deployment if any' },
                          ),
                        ),
                        type: Type.Literal('LAMBDAS'),
                        url: Type.String({
                          description: 'A string with the unique URL of the deployment',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                        userAliases: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'An array of domains that were provided by the user when creating the Deployment.',
                            examples: [['sub1.example.com', 'sub2.example.com']],
                          }),
                        ),
                        version: Type.Literal(2, {
                          description:
                            'The platform version that was used to create the deployment.',
                          examples: [2],
                        }),
                      },
                      {
                        description: 'The deployment including both public and private information',
                      },
                    ),
                    Type.Object(
                      {
                        alias: Type.Array(Type.String(), {
                          description:
                            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                          examples: [[]],
                        }),
                        aliasAssigned: Type.Boolean({
                          description:
                            'A boolean that will be true when the aliases from the alias property were assigned successfully',
                          examples: [true],
                        }),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                                examples: [null],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        aliasWarning: Type.Optional(
                          Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        automaticAliases: Type.Optional(Type.Array(Type.String())),
                        bootedAt: Type.Number(),
                        buildErrorAt: Type.Optional(Type.Number()),
                        buildingAt: Type.Number(),
                        canceledAt: Type.Optional(Type.Number()),
                        checksConclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('succeeded'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('canceled'),
                          ]),
                        ),
                        checksState: Type.Optional(
                          Type.Union([
                            Type.Literal('registered'),
                            Type.Literal('running'),
                            Type.Literal('completed'),
                          ]),
                        ),
                        createdAt: Type.Number({
                          description:
                            'A number containing the date when the deployment was created in milliseconds',
                          examples: [1540257589405],
                        }),
                        creator: Type.Object(
                          {
                            uid: Type.String({
                              description: 'The ID of the user that created the deployment',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                            username: Type.Optional(
                              Type.String({
                                description: 'The username of the user that created the deployment',
                                examples: ['john-doe'],
                              }),
                            ),
                          },
                          { description: 'Information about the deployment creator' },
                        ),
                        errorCode: Type.Optional(Type.String()),
                        errorLink: Type.Optional(Type.String()),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        errorStep: Type.Optional(Type.String()),
                        gitSource: Type.Optional(
                          Type.Union([
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              projectId: Type.Union([Type.String(), Type.Number()]),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoUuid: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.Optional(Type.String()),
                            }),
                            Type.Object({
                              owner: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              slug: Type.String(),
                              type: Type.Literal('bitbucket'),
                            }),
                            Type.Object({
                              gitUrl: Type.String(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('custom'),
                            }),
                            Type.Object({
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              projectId: Type.Number(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              owner: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repoUuid: Type.String(),
                              sha: Type.String(),
                              slug: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.String(),
                            }),
                          ]),
                        ),
                        id: Type.String({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                        lambdas: Type.Optional(
                          Type.Array(
                            Type.Object({
                              createdAt: Type.Optional(Type.Number()),
                              entrypoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              id: Type.String(),
                              output: Type.Array(
                                Type.Object({ functionName: Type.String(), path: Type.String() }),
                              ),
                              readyState: Type.Optional(
                                Type.Union([
                                  Type.Literal('BUILDING'),
                                  Type.Literal('ERROR'),
                                  Type.Literal('INITIALIZING'),
                                  Type.Literal('READY'),
                                ]),
                              ),
                              readyStateAt: Type.Optional(Type.Number()),
                            }),
                          ),
                        ),
                        meta: Type.Record(
                          Type.String(),
                          Type.String({
                            description: "An object containing the deployment's metadata",
                            examples: [{ foo: 'bar' }],
                          }),
                          {
                            description: "An object containing the deployment's metadata",
                            examples: [{ foo: 'bar' }],
                          },
                        ),
                        name: Type.String({
                          description:
                            'The name of the project associated with the deployment at the time that the deployment was created',
                          examples: ['my-project'],
                        }),
                        previewCommentsEnabled: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          }),
                        ),
                        public: Type.Boolean({
                          description:
                            'A boolean representing if the deployment is public or not. By default this is `false`',
                          examples: [false],
                        }),
                        readyState: Type.Union(
                          [
                            Type.Literal('QUEUED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('READY'),
                            Type.Literal('CANCELED'),
                          ],
                          {
                            description:
                              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                            examples: ['READY'],
                          },
                        ),
                        regions: Type.Array(Type.String(), {
                          description: 'The regions the deployment exists in',
                          examples: [['sfo1']],
                        }),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('cli'),
                              Type.Literal('git'),
                              Type.Literal('import'),
                              Type.Literal('import/repo'),
                              Type.Literal('clone/repo'),
                            ],
                            {
                              description: 'Where was the deployment created from',
                              examples: ['cli'],
                            },
                          ),
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        team: Type.Optional(
                          Type.Object(
                            {
                              id: Type.String({
                                description: 'The ID of the team owner',
                                examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                              }),
                              name: Type.String({
                                description: 'The name of the team owner',
                                examples: ['FSociety'],
                              }),
                              slug: Type.String({
                                description: 'The slug of the team owner',
                                examples: ['fsociety'],
                              }),
                            },
                            { description: 'The team that owns the deployment if any' },
                          ),
                        ),
                        type: Type.Literal('LAMBDAS'),
                        url: Type.String({
                          description: 'A string with the unique URL of the deployment',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                        userAliases: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'An array of domains that were provided by the user when creating the Deployment.',
                            examples: [['sub1.example.com', 'sub2.example.com']],
                          }),
                        ),
                        version: Type.Literal(2, {
                          description:
                            'The platform version that was used to create the deployment.',
                          examples: [2],
                        }),
                      },
                      { description: 'The deployment including only public information' },
                    ),
                  ]),
                ),
              ),
            },
          },
          description:
            'The deployment including only public information\nThe deployment including both public and private information',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a deployment by ID or URL',
      tags: ['deployments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrUrl: Type.String({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          withGitRepoInfo: Type.Optional(
            Type.String({
              description: 'Whether to add in gitRepo information.',
              examples: ['true'],
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v13/deployments/:id',
    describeRoute({
      description:
        'This API allows you to delete a deployment, either by supplying its `id` in the URL or the `url` of the deployment as a query parameter. You can obtain the ID, for example, by listing all deployments.',
      operationId: 'deleteDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    state: Type.Literal('DELETED', {
                      description: 'A constant with the final state of the deployment.',
                    }),
                    uid: Type.String({
                      description: 'The removed deployment ID.',
                      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'The deployment was successfully deleted',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a Deployment',
      tags: ['deployments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'The ID of the deployment to be deleted',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.Optional(
            Type.String({
              description:
                'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
              examples: ['https://files-orcin-xi.vercel.app/'],
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
