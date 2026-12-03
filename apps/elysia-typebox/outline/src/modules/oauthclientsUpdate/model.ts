import { t, type UnwrapSchema } from 'elysia'
import { OAuthClientSchema, PolicySchema } from '../../components/schemas'

export const OauthclientsUpdateModel = {
  oauthClientsUpdateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
    name: t.Optional(
      t.String({ maxLength: 100, example: 'My App', description: 'Name of the OAuth client.' }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 255,
        example: "Integrate Acme Inc's services into Outline.",
        description: 'A short description of this OAuth client.',
      }),
    ),
    developerName: t.Optional(
      t.String({
        maxLength: 100,
        example: 'Acme Inc',
        description: 'The name of the developer who created this OAuth client.',
      }),
    ),
    developerUrl: t.Optional(
      t.String({
        maxLength: 1024,
        example: 'https://example.com',
        description: 'The URL of the developer who created this OAuth client.',
      }),
    ),
    avatarUrl: t.Optional(
      t.String({
        maxLength: 1024,
        description: 'A URL pointing to an image representing the OAuth client.',
      }),
    ),
    redirectUris: t.Optional(
      t.Array(t.String({ maxLength: 1024 }), {
        example: ['https://example.com/callback', 'com.example.app:/oauth2redirect'],
        description:
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
      }),
    ),
    published: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the OAuth client is available to other workspaces.',
      }),
    ),
  }),
  oauthClientsUpdateResponse200: t.Object({
    data: t.Optional(OAuthClientSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  oauthClientsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type OauthclientsUpdateModel = {
  [k in keyof typeof OauthclientsUpdateModel]: UnwrapSchema<(typeof OauthclientsUpdateModel)[k]>
}
