import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  operations: v.array(
                    v.partial(
                      v.object({
                        limit: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
                        name: v.pipe(v.string(), v.metadata({ examples: ['mock_usage'] })),
                        overage: v.pipe(v.number(), v.metadata({ examples: [0] })),
                        usage: v.pipe(v.number(), v.metadata({ examples: [2382] })),
                      }),
                    ),
                  ),
                  user: v.partial(
                    v.object({
                      avatar: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
                          ],
                        }),
                      ),
                      email: v.pipe(v.string(), v.metadata({ examples: ['janedoe@example.com'] })),
                      fullName: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
                      id: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
                      isPublic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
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
