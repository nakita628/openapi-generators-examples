import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const aliasesHandler = new Hono().patch(
  '/aliases/:id/protection-bypass',
  tbValidator(
    'param',
    Type.Object({ id: Type.String({ description: 'The alias or deployment ID' }) }),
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
    Type.Union([
      Type.Object(
        {
          ttl: Type.Optional(
            Type.Number({
              maximum: 63072000,
              description:
                'Optional time the shareable link is valid for in seconds. If not provided, the shareable link will never expire.',
            }),
          ),
          revoke: Type.Optional(
            Type.Object(
              {
                secret: Type.String({ description: 'Sharebale link to revoked' }),
                regenerate: Type.Boolean({
                  description:
                    'Whether or not a new shareable link should be created after the provided secret is revoked',
                }),
              },
              {
                description: 'Optional instructions for revoking and regenerating a shareable link',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          scope: Type.Intersect([Type.Union([Type.Any(), Type.Any()]), Type.Any()], {
            description: 'Instructions for creating a user scoped protection bypass',
          }),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          override: Type.Object({
            scope: Type.Literal('alias-protection-override'),
            action: Type.Union([Type.Literal('create'), Type.Literal('revoke')]),
          }),
        },
        { additionalProperties: false },
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
