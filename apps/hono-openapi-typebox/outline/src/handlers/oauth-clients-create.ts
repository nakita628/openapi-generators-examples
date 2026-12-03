import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OAuthClientSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(OAuthClientSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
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
    operationId: 'oauthClientsCreate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        name: Type.String({
          maxLength: 100,
          description: 'Name of the OAuth client.',
          examples: ['My App'],
        }),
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
        redirectUris: Type.Array(Type.String({ maxLength: 1024 }), {
          description:
            'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
          examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
        }),
        published: Type.Optional(
          Type.Boolean({
            description: 'Whether the OAuth client is available to other workspaces.',
            examples: [true],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
