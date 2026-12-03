import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    description:
      'the `/me` Postman API endpoint lets you access information about the authenticated user. You can retrieve the authenticated user\'s username, full name, e-mail address, and any other available information.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    operationId: 'apiKeyOwner',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'Valid Response': {
                value: {
                  operations: [
                    { limit: 1000000, name: 'mock_usage', overage: 0, usage: 2382 },
                    { limit: 10000000, name: 'monitor_request_runs', overage: 0, usage: 49492 },
                    { limit: 5000000, name: 'documenter_public_views', overage: 0, usage: 120232 },
                    { limit: 1000000, name: 'api_usage', overage: 0, usage: 1345 },
                    { limit: 25, name: 'custom_domains', overage: 0, usage: 1 },
                    { limit: 1, name: 'custom_authentication_methods', overage: 0, usage: 1 },
                    { limit: 10000, name: 'serverless_requests', overage: 0, usage: 0 },
                    { limit: 5000, name: 'integrations', overage: 0, usage: 145 },
                    { limit: 1000000, name: 'cloud_agent_requests', overage: 0, usage: 23823 },
                  ],
                  user: {
                    avatar: 'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
                    email: 'janedoe@example.com',
                    fullName: 'Jane Doe',
                    id: '631643',
                    isPublic: false,
                    username: 'janedoe',
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  operations: Type.Optional(
                    Type.Array(
                      Type.Object({
                        limit: Type.Optional(Type.Number({ examples: [1000000] })),
                        name: Type.Optional(Type.String({ examples: ['mock_usage'] })),
                        overage: Type.Optional(Type.Number({ examples: [0] })),
                        usage: Type.Optional(Type.Number({ examples: [2382] })),
                      }),
                    ),
                  ),
                  user: Type.Optional(
                    Type.Object({
                      avatar: Type.Optional(
                        Type.String({
                          examples: [
                            'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
                          ],
                        }),
                      ),
                      email: Type.Optional(Type.String({ examples: ['janedoe@example.com'] })),
                      fullName: Type.Optional(Type.String({ examples: ['Jane Doe'] })),
                      id: Type.Optional(Type.String({ examples: ['631643'] })),
                      isPublic: Type.Optional(Type.Boolean({ examples: [false] })),
                      username: Type.Optional(Type.String({ examples: ['janedoe'] })),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Valid Response',
      },
    },
    summary: 'API Key Owner',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
