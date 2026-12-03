import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OAuthClientSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const oauthClientsUpdateHandler = new Hono().post(
  '/oauthClients.update',
  describeRoute({
    tags: ['OAuthClients'],
    summary: 'Update an OAuth client',
    description:
      "Update an existing OAuth client's properties such as name, description, redirect URIs, or published status.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthClientsUpdate',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the OAuth client.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Name of the OAuth client.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A short description of this OAuth client.'),
      'developerName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the developer who created this OAuth client.'),
      'developerUrl?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The URL of the developer who created this OAuth client.'),
      'avatarUrl?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('A URL pointing to an image representing the OAuth client.'),
      'redirectUris?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
      )
        .array()
        .describe(
          'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
        ),
      'published?': type('boolean').describe(
        'Whether the OAuth client is available to other workspaces.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
