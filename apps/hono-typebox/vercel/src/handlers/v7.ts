import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v7Handler = new Hono()
  .post(
    '/v7/domains',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            name: Type.String({
              description: 'The domain name you want to add.',
              examples: ['example.com'],
            }),
            cdnEnabled: Type.Optional(
              Type.Boolean({
                description: 'Whether the domain has the Vercel CDN enabled or not.',
                examples: [true],
              }),
            ),
            zone: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to create a DNS zone on Vercel. Set `true` if using Vercel nameservers.',
              }),
            ),
            method: Type.Optional(
              Type.String({ description: 'The domain operation to perform.', examples: ['add'] }),
            ),
          },
          { additionalProperties: false, description: 'add' },
        ),
        Type.Object(
          {
            name: Type.String({
              description: 'The domain name you want to add.',
              examples: ['example.com'],
            }),
            method: Type.String({
              description: 'The domain operation to perform.',
              examples: ['move-in'],
            }),
            token: Type.Optional(
              Type.String({
                description: 'The move-in token from Move Requested email.',
                examples: ['fdhfr820ad#@FAdlj$$'],
              }),
            ),
          },
          { additionalProperties: false, description: 'move-in' },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v7/deployments',
    tbValidator(
      'query',
      Type.Object({
        app: Type.Optional(
          Type.String({ description: 'Name of the deployment.', examples: ['docs'] }),
        ),
        from: Type.Optional(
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
        limit: Type.Optional(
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
        projectId: Type.Optional(
          Type.String({
            description: 'Filter deployments from the given ID or name.',
            examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
          }),
        ),
        projectIds: Type.Optional(
          Type.Array(Type.String(), {
            minItems: 1,
            maxItems: 20,
            description:
              'Filter deployments from the given project IDs. Cannot be used when projectId is specified.',
            examples: [['prj_123', 'prj_456']],
          }),
        ),
        target: Type.Optional(
          Type.String({
            description: 'Filter deployments based on the environment.',
            examples: ['production'],
          }),
        ),
        to: Type.Optional(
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
        users: Type.Optional(
          Type.String({
            description: 'Filter out deployments based on users who have created the deployment.',
            examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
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
        state: Type.Optional(
          Type.String({
            description:
              'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`, `BLOCKED`)',
            examples: ['BUILDING,READY'],
          }),
        ),
        rollbackCandidate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        branch: Type.Optional(
          Type.String({
            description:
              'Filter deployments by branch name. This filter matches `gitSource.ref`, `meta.githubCommitRef`, `meta.gitlabCommitRef`, `meta.bitbucketCommitRef`, `meta.cursorOriginCommitRef`, or `meta.gitCommitRef`.',
          }),
        ),
        sha: Type.Optional(
          Type.String({
            description:
              'Filter deployments by commit SHA. This filter matches `gitSource.sha`, `meta.githubCommitSha`, `meta.gitlabCommitSha`, `meta.bitbucketCommitSha`, `meta.cursorOriginCommitSha`, or `meta.gitCommitSha`.',
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
