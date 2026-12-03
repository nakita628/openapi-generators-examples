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

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  describeRoute({
    description:
      'This endpoint allows you to cancel a deployment which is currently building, by supplying its `id` in the URL.',
    operationId: 'cancelDeployment',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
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
                  builds: Type.Optional(
                    Type.Array(
                      Type.Object({
                        config: Type.Optional(
                          Type.Record(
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
                        ),
                        src: Type.Optional(Type.String()),
                        use: Type.String(),
                      }),
                    ),
                  ),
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
                            description: 'An object used to configure your Serverless Functions',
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
                          ownerType: Type.Union([Type.Literal('user'), Type.Literal('team')]),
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
                          ownerType: Type.Union([Type.Literal('user'), Type.Literal('team')]),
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
                          ownerType: Type.Union([Type.Literal('user'), Type.Literal('team')]),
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
                            Type.Literal('INITIALIZING'),
                            Type.Literal('BUILDING'),
                            Type.Literal('READY'),
                            Type.Literal('ERROR'),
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
                      description: 'Whether or not preview comments are enabled for the deployment',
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
                      Type.Literal('INITIALIZING'),
                      Type.Literal('BUILDING'),
                      Type.Literal('READY'),
                      Type.Literal('ERROR'),
                      Type.Literal('QUEUED'),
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
                                  Type.Object({ type: Type.Literal('host'), value: Type.String() }),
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
                                  Type.Object({ type: Type.Literal('host'), value: Type.String() }),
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
                      { description: 'Where was the deployment created from', examples: ['cli'] },
                    ),
                  ),
                  target: Type.Optional(
                    Type.Union([
                      Type.Union([Type.Literal('staging'), Type.Literal('production')], {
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
                }),
              ),
            ),
          },
        },
        description: '',
      },
      '400': { description: 'One of the provided values in the request query is invalid.' },
      '403': { description: 'You do not have permission to access this resource.' },
      '404': { description: '' },
    },
    security: [{ bearerToken: [] }],
    summary: 'Cancel a deployment',
    tags: ['deployments'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          description: 'The unique identifier of the deployment.',
          examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
        }),
      }),
    ),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
