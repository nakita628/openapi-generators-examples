import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  operations: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        limit: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [1000000] }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['mock_usage'] }),
                        ),
                        overage: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                        ),
                        usage: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [2382] }),
                        ),
                      }),
                    ),
                  ),
                  user: Schema.optionalKey(
                    Schema.Struct({
                      avatar: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
                          ],
                        }),
                      ),
                      email: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['janedoe@example.com'] }),
                      ),
                      fullName: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['631643'] }),
                      ),
                      isPublic: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      ),
                      username: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] }),
                      ),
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
