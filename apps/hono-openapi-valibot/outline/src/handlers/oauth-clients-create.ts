import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })),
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Name of the OAuth client.'),
        v.metadata({ examples: ['My App'] }),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('A short description of this OAuth client.'),
          v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
        ),
      ),
      developerName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the developer who created this OAuth client.'),
          v.metadata({ examples: ['Acme Inc'] }),
        ),
      ),
      developerUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('The URL of the developer who created this OAuth client.'),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      avatarUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('A URL pointing to an image representing the OAuth client.'),
        ),
      ),
      redirectUris: v.pipe(
        v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
        v.description(
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        ),
        v.metadata({
          examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
        }),
      ),
      published: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the OAuth client is available to other workspaces.'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
