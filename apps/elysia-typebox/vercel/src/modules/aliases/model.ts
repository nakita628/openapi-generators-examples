import { t, type UnwrapSchema } from 'elysia'

export const AliasesModel = {
  patchUrlProtectionBypassParams: t.Object({
    id: t.String({ description: 'The alias or deployment ID' }),
  }),
  patchUrlProtectionBypassQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  patchUrlProtectionBypassBody: t.Union([
    t.Object(
      {
        ttl: t.Optional(
          t.Number({
            maximum: 63072000,
            description:
              'Optional time the shareable link is valid for in seconds. If not provided, the shareable link will never expire.',
          }),
        ),
        revoke: t.Optional(
          t.Object(
            {
              secret: t.String({ description: 'Sharebale link to revoked' }),
              regenerate: t.Boolean({
                description:
                  'Whether or not a new shareable link should be created after the provided secret is revoked',
              }),
            },
            { description: 'Optional instructions for revoking and regenerating a shareable link' },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        scope: t.Intersect([t.Union([t.Unknown(), t.Unknown()]), t.Unknown()], {
          description: 'Instructions for creating a user scoped protection bypass',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        override: t.Object({
          scope: t.Literal('alias-protection-override'),
          action: t.UnionEnum(['create', 'revoke'], { default: undefined }),
        }),
      },
      { additionalProperties: false },
    ),
  ]),
  patchUrlProtectionBypassResponse200: t.Object({}),
} as const

export type AliasesModel = {
  [k in keyof typeof AliasesModel]: UnwrapSchema<(typeof AliasesModel)[k]>
}
