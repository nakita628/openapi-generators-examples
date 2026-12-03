import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(OAuthClientSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the OAuth client.',
        }),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Name of the OAuth client.', jsonSchemaExamples: ['My App'] }),
        ),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'A short description of this OAuth client.',
            jsonSchemaExamples: ["Integrate Acme Inc's services into Outline."],
          }),
        ),
        developerName: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description: 'The name of the developer who created this OAuth client.',
            jsonSchemaExamples: ['Acme Inc'],
          }),
        ),
        developerUrl: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description: 'The URL of the developer who created this OAuth client.',
            jsonSchemaExamples: ['https://example.com'],
          }),
        ),
        avatarUrl: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'A URL pointing to an image representing the OAuth client.' }),
        ),
        redirectUris: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description:
              'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
            jsonSchemaExamples: [
              ['https://example.com/callback', 'com.example.app:/oauth2redirect'],
            ],
          }),
        ),
        published: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the OAuth client is available to other workspaces.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
