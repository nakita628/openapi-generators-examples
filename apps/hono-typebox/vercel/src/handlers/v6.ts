import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v6Handler = new Hono()
  .get(
    '/v6/domains/:domain/config',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        projectIdOrName: Type.Optional(
          Type.String({
            description:
              'The project id or name that will be associated with the domain. Use this when the domain is not yet associated with a project.',
          }),
        ),
        strict: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description:
              "When true, the response will only include the nameservers assigned directly to the specified domain. When false and there are no nameservers assigned directly to the specified domain, the response will include the nameservers of the domain's parent zone.",
          }),
        ),
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v6/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        domain: Type.String({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/user/tokens',
    tbValidator(
      'query',
      Type.Object({
        kind: Type.Optional(
          Type.Union(
            [
              Type.Literal('access-token'),
              Type.Literal('all'),
              Type.Literal('app'),
              Type.Literal('sign-in-session'),
            ],
            { description: 'Filter by token kind. Omit or use `all` to include every kind.' },
          ),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('all'),
              Type.Literal('expired'),
              Type.Literal('revoked'),
            ],
            { description: 'Filter by token status. Omit or use `all` to include every status.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v6/deployments/:id/files',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The unique deployment identifier' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
