import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                operations: z
                  .array(
                    z.object({
                      limit: z
                        .number()
                        .meta({ examples: [1000000] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ examples: ['mock_usage'] })
                        .exactOptional(),
                      overage: z
                        .number()
                        .meta({ examples: [0] })
                        .exactOptional(),
                      usage: z
                        .number()
                        .meta({ examples: [2382] })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                user: z
                  .object({
                    avatar: z
                      .string()
                      .meta({
                        examples: [
                          'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
                        ],
                      })
                      .exactOptional(),
                    email: z
                      .string()
                      .meta({ examples: ['janedoe@example.com'] })
                      .exactOptional(),
                    fullName: z
                      .string()
                      .meta({ examples: ['Jane Doe'] })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ examples: ['631643'] })
                      .exactOptional(),
                    isPublic: z
                      .boolean()
                      .meta({ examples: [false] })
                      .exactOptional(),
                    username: z
                      .string()
                      .meta({ examples: ['janedoe'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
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
