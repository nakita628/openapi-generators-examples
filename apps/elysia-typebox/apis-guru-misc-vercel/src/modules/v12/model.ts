import { t, type UnwrapSchema } from 'elysia'

export const V12Model = {
  cancelDeploymentParams: t.Object({
    id: t.String({
      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
      description: 'The unique identifier of the deployment.',
    }),
  }),
  cancelDeploymentQuery: t.Object({ teamId: t.Optional(t.String()) }),
  cancelDeploymentResponse200: t.Object({
    alias: t.Array(t.String(), {
      examples: [[]],
      description:
        'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
    }),
    aliasAssigned: t.Boolean({
      examples: [true],
      description:
        'A boolean that will be true when the aliases from the alias property were assigned successfully',
    }),
    aliasAssignedAt: t.Optional(t.Union([t.Number(), t.Boolean()])),
    aliasError: t.Optional(
      t.Union([
        t.Object(
          { code: t.String(), message: t.String() },
          {
            examples: [null],
            description:
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
          },
        ),
        t.Null(),
      ]),
    ),
    aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
    aliasWarning: t.Optional(
      t.Union([
        t.Object({
          action: t.Optional(t.String()),
          code: t.String(),
          link: t.Optional(t.String()),
          message: t.String(),
        }),
        t.Null(),
      ]),
    ),
    automaticAliases: t.Optional(t.Array(t.String())),
    bootedAt: t.Number(),
    build: t.Object({
      env: t.Array(t.String(), {
        examples: [['MY_ENV_VAR']],
        description:
          'The keys of the environment variables that were assigned during the build phase.',
      }),
    }),
    buildErrorAt: t.Optional(t.Number()),
    buildingAt: t.Number(),
    builds: t.Optional(
      t.Array(
        t.Object({
          config: t.Optional(
            t.Record(
              t.String(),
              t.String({
                examples: [{ foo: 'bar' }],
                description: "An object containing the deployment's metadata",
              }),
              {
                examples: [{ foo: 'bar' }],
                description: "An object containing the deployment's metadata",
              },
            ),
          ),
          src: t.Optional(t.String()),
          use: t.String(),
        }),
      ),
    ),
    canceledAt: t.Optional(t.Number()),
    checksConclusion: t.Optional(
      t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
    ),
    checksState: t.Optional(
      t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
    ),
    createdAt: t.Number({
      examples: [1540257589405],
      description: 'A number containing the date when the deployment was created in milliseconds',
    }),
    createdIn: t.String({
      examples: ['sfo1'],
      description: 'The region where the deployment was first created',
    }),
    creator: t.Object(
      {
        uid: t.String({
          examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
          description: 'The ID of the user that created the deployment',
        }),
        username: t.Optional(
          t.String({
            examples: ['john-doe'],
            description: 'The username of the user that created the deployment',
          }),
        ),
      },
      { description: 'Information about the deployment creator' },
    ),
    env: t.Array(t.String(), {
      examples: [['MY_SECRET']],
      description: 'The keys of the environment variables that were assigned during runtime',
    }),
    errorCode: t.Optional(t.String()),
    errorLink: t.Optional(t.String()),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    errorStep: t.Optional(t.String()),
    functions: t.Optional(
      t.Union([
        t.Record(
          t.String(),
          t.Object(
            {
              excludeFiles: t.Optional(t.String()),
              includeFiles: t.Optional(t.String()),
              maxDuration: t.Optional(t.Number()),
              memory: t.Optional(t.Number()),
              runtime: t.Optional(t.String()),
            },
            {
              examples: [{ 'api/test.js': { memory: 3008 } }],
              description: 'An object used to configure your Serverless Functions',
            },
          ),
          {
            examples: [{ 'api/test.js': { memory: 3008 } }],
            description: 'An object used to configure your Serverless Functions',
          },
        ),
        t.Null(),
      ]),
    ),
    gitRepo: t.Optional(
      t.Union([
        t.Object({
          defaultBranch: t.String(),
          name: t.String(),
          namespace: t.String(),
          ownerType: t.UnionEnum(['user', 'team'], { default: undefined }),
          path: t.String(),
          private: t.Boolean(),
          projectId: t.Number(),
          type: t.Literal('gitlab'),
          url: t.String(),
        }),
        t.Object({
          defaultBranch: t.String(),
          name: t.String(),
          org: t.String(),
          ownerType: t.UnionEnum(['user', 'team'], { default: undefined }),
          path: t.String(),
          private: t.Boolean(),
          repo: t.String(),
          repoId: t.Number(),
          repoOwnerId: t.String(),
          type: t.Literal('github'),
        }),
        t.Object({
          defaultBranch: t.String(),
          name: t.String(),
          owner: t.String(),
          ownerType: t.UnionEnum(['user', 'team'], { default: undefined }),
          path: t.String(),
          private: t.Boolean(),
          repoUuid: t.String(),
          slug: t.String(),
          type: t.Literal('bitbucket'),
          workspaceUuid: t.String(),
        }),
      ]),
    ),
    gitSource: t.Optional(
      t.Union([
        t.Object({
          prId: t.Optional(t.Union([t.Number(), t.Null()])),
          ref: t.Optional(t.Union([t.String(), t.Null()])),
          repoId: t.Union([t.String(), t.Number()]),
          sha: t.Optional(t.String()),
          type: t.Literal('github'),
        }),
        t.Object({
          org: t.String(),
          prId: t.Optional(t.Union([t.Number(), t.Null()])),
          ref: t.Optional(t.Union([t.String(), t.Null()])),
          repo: t.String(),
          sha: t.Optional(t.String()),
          type: t.Literal('github'),
        }),
        t.Object({
          prId: t.Optional(t.Union([t.Number(), t.Null()])),
          projectId: t.Union([t.String(), t.Number()]),
          ref: t.Optional(t.Union([t.String(), t.Null()])),
          sha: t.Optional(t.String()),
          type: t.Literal('gitlab'),
        }),
        t.Object({
          prId: t.Optional(t.Union([t.Number(), t.Null()])),
          ref: t.Optional(t.Union([t.String(), t.Null()])),
          repoUuid: t.String(),
          sha: t.Optional(t.String()),
          type: t.Literal('bitbucket'),
          workspaceUuid: t.Optional(t.String()),
        }),
        t.Object({
          owner: t.String(),
          prId: t.Optional(t.Union([t.Number(), t.Null()])),
          ref: t.Optional(t.Union([t.String(), t.Null()])),
          sha: t.Optional(t.String()),
          slug: t.String(),
          type: t.Literal('bitbucket'),
        }),
        t.Object({
          gitUrl: t.String(),
          ref: t.String(),
          sha: t.String(),
          type: t.Literal('custom'),
        }),
        t.Object({
          org: t.Optional(t.String()),
          ref: t.String(),
          repo: t.Optional(t.String()),
          repoId: t.Number(),
          sha: t.String(),
          type: t.Literal('github'),
        }),
        t.Object({
          projectId: t.Number(),
          ref: t.String(),
          sha: t.String(),
          type: t.Literal('gitlab'),
        }),
        t.Object({
          owner: t.Optional(t.String()),
          ref: t.String(),
          repoUuid: t.String(),
          sha: t.String(),
          slug: t.Optional(t.String()),
          type: t.Literal('bitbucket'),
          workspaceUuid: t.String(),
        }),
      ]),
    ),
    id: t.String({
      examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
      description: 'A string holding the unique ID of the deployment',
    }),
    inspectorUrl: t.Union([
      t.String({
        examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
        description: 'Vercel URL to inspect the deployment.',
      }),
      t.Null(),
    ]),
    isInConcurrentBuildsQueue: t.Boolean({
      examples: [false],
      description:
        'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
    }),
    lambdas: t.Optional(
      t.Array(
        t.Object({
          createdAt: t.Optional(t.Number()),
          entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
          id: t.String(),
          output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
          readyState: t.Optional(
            t.UnionEnum(['INITIALIZING', 'BUILDING', 'READY', 'ERROR'], { default: undefined }),
          ),
          readyStateAt: t.Optional(t.Number()),
        }),
      ),
    ),
    meta: t.Record(
      t.String(),
      t.String({
        examples: [{ foo: 'bar' }],
        description: "An object containing the deployment's metadata",
      }),
      { examples: [{ foo: 'bar' }], description: "An object containing the deployment's metadata" },
    ),
    monorepoManager: t.Optional(
      t.Union([
        t.String({
          examples: ['turbo'],
          description: 'An monorepo manager that was used for the deployment',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      examples: ['my-project'],
      description:
        'The name of the project associated with the deployment at the time that the deployment was created',
    }),
    ownerId: t.String({
      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
      description: 'The unique ID of the user or team the deployment belongs to',
    }),
    plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], {
      examples: ['pro'],
      description: 'The pricing plan the deployment was made under',
      default: undefined,
    }),
    previewCommentsEnabled: t.Optional(
      t.Boolean({
        examples: [false],
        description: 'Whether or not preview comments are enabled for the deployment',
      }),
    ),
    projectId: t.String({
      examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      description: 'The ID of the project the deployment is associated with',
    }),
    public: t.Boolean({
      examples: [false],
      description:
        'A boolean representing if the deployment is public or not. By default this is `false`',
    }),
    readyState: t.UnionEnum(['INITIALIZING', 'BUILDING', 'READY', 'ERROR', 'QUEUED', 'CANCELED'], {
      examples: ['READY'],
      description:
        'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
      default: undefined,
    }),
    regions: t.Array(t.String(), {
      examples: [['sfo1']],
      description: 'The regions the deployment exists in',
    }),
    routes: t.Union([
      t.Array(
        t.Union([
          t.Object(
            {
              caseSensitive: t.Optional(t.Boolean()),
              check: t.Optional(t.Boolean()),
              continue: t.Optional(t.Boolean()),
              dest: t.Optional(t.String()),
              has: t.Optional(
                t.Array(
                  t.Union([
                    t.Object({ type: t.Literal('host'), value: t.String() }),
                    t.Object({
                      key: t.String(),
                      type: t.UnionEnum(['header', 'cookie', 'query'], { default: undefined }),
                      value: t.Optional(t.String()),
                    }),
                  ]),
                ),
              ),
              headers: t.Optional(t.Record(t.String(), t.String())),
              important: t.Optional(t.Boolean()),
              locale: t.Optional(
                t.Object({
                  cookie: t.Optional(t.String()),
                  redirect: t.Optional(
                    t.Record(t.String(), t.String(), {
                      description: 'Construct a type with a set of properties K of type T',
                    }),
                  ),
                }),
              ),
              methods: t.Optional(t.Array(t.String())),
              middleware: t.Optional(
                t.Number({
                  description: 'A middleware index in the `middleware` key under the build result',
                }),
              ),
              middlewarePath: t.Optional(
                t.String({
                  description:
                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                }),
              ),
              middlewareRawSrc: t.Optional(
                t.Array(t.String(), { description: 'The original middleware matchers.' }),
              ),
              missing: t.Optional(
                t.Array(
                  t.Union([
                    t.Object({ type: t.Literal('host'), value: t.String() }),
                    t.Object({
                      key: t.String(),
                      type: t.UnionEnum(['header', 'cookie', 'query'], { default: undefined }),
                      value: t.Optional(t.String()),
                    }),
                  ]),
                ),
              ),
              override: t.Optional(t.Boolean()),
              src: t.String(),
              status: t.Optional(t.Number()),
            },
            {
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              description:
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            },
          ),
          t.Object(
            {
              dest: t.Optional(t.String()),
              handle: t.UnionEnum(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource'], {
                default: undefined,
              }),
              src: t.Optional(t.String()),
              status: t.Optional(t.Number()),
            },
            {
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              description:
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            },
          ),
          t.Object(
            { continue: t.Boolean(), middleware: t.Literal(0), src: t.String() },
            {
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              description:
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            },
          ),
        ]),
        {
          examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
          description:
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
        },
      ),
      t.Null(),
    ]),
    source: t.Optional(
      t.UnionEnum(['cli', 'git', 'import', 'import/repo', 'clone/repo'], {
        examples: ['cli'],
        description: 'Where was the deployment created from',
        default: undefined,
      }),
    ),
    target: t.Optional(
      t.Union([
        t.UnionEnum(['staging', 'production'], {
          examples: [null],
          description:
            'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    team: t.Optional(
      t.Object(
        {
          id: t.String({
            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
            description: 'The ID of the team owner',
          }),
          name: t.String({ examples: ['FSociety'], description: 'The name of the team owner' }),
          slug: t.String({ examples: ['fsociety'], description: 'The slug of the team owner' }),
        },
        { description: 'The team that owns the deployment if any' },
      ),
    ),
    type: t.Literal('LAMBDAS'),
    url: t.String({
      examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
      description: 'A string with the unique URL of the deployment',
    }),
    userAliases: t.Optional(
      t.Array(t.String(), {
        examples: [['sub1.example.com', 'sub2.example.com']],
        description:
          'An array of domains that were provided by the user when creating the Deployment.',
      }),
    ),
    version: t.Literal(2, {
      examples: [2],
      description: 'The platform version that was used to create the deployment.',
    }),
  }),
} as const

export type V12Model = { [k in keyof typeof V12Model]: UnwrapSchema<(typeof V12Model)[k]> }
