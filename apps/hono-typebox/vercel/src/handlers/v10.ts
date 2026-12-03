import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v10Handler = new Hono()
  .get(
    '/v10/projects',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({
            description:
              'Query only projects updated after the given timestamp or continuation token.',
          }),
        ),
        since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        until: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        gitForkProtection: Type.Optional(
          Type.Union([Type.Literal('1'), Type.Literal('0')], {
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            examples: ['1'],
          }),
        ),
        limit: Type.Optional(Type.String({ description: 'Limit the number of projects returned' })),
        search: Type.Optional(
          Type.String({ maxLength: 100, description: 'Search projects by the name field' }),
        ),
        repo: Type.Optional(
          Type.String({ description: 'Filter results by repo. Also used for project count' }),
        ),
        repoId: Type.Optional(Type.String({ description: 'Filter results by Repository ID.' })),
        repoUrl: Type.Optional(
          Type.String({
            description: 'Filter results by Repository URL.',
            examples: ['https://github.com/vercel/next.js'],
          }),
        ),
        excludeRepos: Type.Optional(
          Type.String({
            description: 'Filter results by excluding those projects that belong to a repo',
          }),
        ),
        edgeConfigId: Type.Optional(
          Type.String({ description: 'Filter results by connected Global Config ID' }),
        ),
        edgeConfigTokenId: Type.Optional(
          Type.String({ description: 'Filter results by connected Global Config Token ID' }),
        ),
        deprecated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        elasticConcurrencyEnabled: Type.Optional(
          Type.Union([Type.Literal('1'), Type.Literal('0')], {
            description: 'Filter results by projects with elastic concurrency enabled',
            examples: ['1'],
          }),
        ),
        staticIpsEnabled: Type.Optional(
          Type.Union([Type.Literal('0'), Type.Literal('1')], {
            description: 'Filter results by projects with Static IPs enabled',
            examples: ['1'],
          }),
        ),
        buildMachineTypes: Type.Optional(
          Type.String({
            description:
              'Filter results by effective build machine types. Accepts comma-separated values. Use \\"elastic\\" for projects with elastic selection and \\"default\\" for projects without a build machine type set.',
            examples: ['default,enhanced'],
          }),
        ),
        buildQueueConfiguration: Type.Optional(
          Type.Union(
            [Type.Literal('SKIP_NAMESPACE_QUEUE'), Type.Literal('WAIT_FOR_NAMESPACE_QUEUE')],
            {
              description:
                'Filter results by build queue configuration. SKIP_NAMESPACE_QUEUE includes projects without a configuration set.',
              examples: ['SKIP_NAMESPACE_QUEUE'],
            },
          ),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v10/projects/:idOrName/domains',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
        gitBranch: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 250,
              description: 'Git branch to link the project domain',
              examples: [null],
            }),
            Type.Null(),
          ]),
        ),
        customEnvironmentId: Type.Optional(
          Type.String({
            description: 'The unique custom environment identifier within the project',
          }),
        ),
        redirect: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Target destination domain for redirect',
              examples: ['foobar.com'],
            }),
            Type.Null(),
          ]),
        ),
        redirectStatusCode: Type.Optional(
          Type.Union([
            Type.Union(
              [Type.Literal(301), Type.Literal(302), Type.Literal(307), Type.Literal(308)],
              { description: 'Status code for domain redirect', examples: [307] },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v10/projects/:idOrName/env',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        gitBranch: Type.Optional(
          Type.String({
            maxLength: 250,
            description:
              'If defined, the git branch of the environment variable to filter the results (must have target=preview)',
            examples: ['feature-1'],
          }),
        ),
        decrypt: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description: 'If true, the environment variable value will be decrypted',
            examples: ['true'],
            deprecated: true,
          }),
        ),
        source: Type.Optional(
          Type.String({
            description: 'The source that is calling the endpoint.',
            examples: ['vercel-cli:pull'],
          }),
        ),
        customEnvironmentId: Type.Optional(
          Type.String({
            description: 'The unique custom environment identifier within the project',
            examples: ['env_123abc4567'],
          }),
        ),
        customEnvironmentSlug: Type.Optional(
          Type.String({
            description: 'The custom environment slug (name) within the project',
            examples: ['my-custom-env'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v10/projects/:idOrName/env',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        upsert: Type.Optional(
          Type.String({
            description: 'Allow override of environment variable if it already exists',
            examples: ['true'],
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Union([Type.Any(), Type.Any()]),
        Type.Array(Type.Union([Type.Any(), Type.Any()])),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v10/projects/:projectId/promote/:deploymentId',
    tbValidator('param', Type.Object({ projectId: Type.String(), deploymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
