import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OAuthClientSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const oauthClientsCreateHandler = new Hono().post(
  '/oauthClients.create',
  describeRoute({
    tags: ['OAuthClients'],
    summary: 'Create an OAuth client',
    description:
      'Create a new OAuth client application that can be used to authenticate users and access the API on their behalf.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: OAuthClientSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthClientsCreate',
  }),
  validator(
    'json',
    z.object({
      name: z
        .string()
        .max(100)
        .meta({ description: 'Name of the OAuth client.', examples: ['My App'] }),
      description: z
        .string()
        .max(255)
        .meta({
          description: 'A short description of this OAuth client.',
          examples: ["Integrate Acme Inc's services into Outline."],
        })
        .exactOptional(),
      developerName: z
        .string()
        .max(100)
        .meta({
          description: 'The name of the developer who created this OAuth client.',
          examples: ['Acme Inc'],
        })
        .exactOptional(),
      developerUrl: z
        .string()
        .max(1024)
        .meta({
          description: 'The URL of the developer who created this OAuth client.',
          examples: ['https://example.com'],
        })
        .exactOptional(),
      avatarUrl: z
        .string()
        .max(1024)
        .meta({ description: 'A URL pointing to an image representing the OAuth client.' })
        .exactOptional(),
      redirectUris: z
        .array(z.string().max(1024))
        .meta({
          description:
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
        }),
      published: z
        .boolean()
        .meta({
          description: 'Whether the OAuth client is available to other workspaces.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
