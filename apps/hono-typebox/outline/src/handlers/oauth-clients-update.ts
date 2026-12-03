import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthClientsUpdateHandler = new Hono().post(
  '/oauthClients.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the OAuth client.' }),
      name: Type.Optional(
        Type.String({
          maxLength: 100,
          description: 'Name of the OAuth client.',
          examples: ['My App'],
        }),
      ),
      description: Type.Optional(
        Type.String({
          maxLength: 255,
          description: 'A short description of this OAuth client.',
          examples: ["Integrate Acme Inc's services into Outline."],
        }),
      ),
      developerName: Type.Optional(
        Type.String({
          maxLength: 100,
          description: 'The name of the developer who created this OAuth client.',
          examples: ['Acme Inc'],
        }),
      ),
      developerUrl: Type.Optional(
        Type.String({
          maxLength: 1024,
          description: 'The URL of the developer who created this OAuth client.',
          examples: ['https://example.com'],
        }),
      ),
      avatarUrl: Type.Optional(
        Type.String({
          maxLength: 1024,
          description: 'A URL pointing to an image representing the OAuth client.',
        }),
      ),
      redirectUris: Type.Optional(
        Type.Array(Type.String({ maxLength: 1024 }), {
          description:
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
        }),
      ),
      published: Type.Optional(
        Type.Boolean({
          description: 'Whether the OAuth client is available to other workspaces.',
          examples: [true],
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
