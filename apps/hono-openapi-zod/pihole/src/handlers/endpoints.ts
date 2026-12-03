import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const endpointsHandler = new Hono().get(
  '/endpoints',
  describeRoute({
    summary: 'Get list of available API endpoints',
    tags: ['FTL information'],
    operationId: 'get_endpoints',
    description: 'This API hook returns the list of all available API endpoints.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z.object({
                  endpoints: z
                    .object({
                      get: z
                        .array(
                          z.object({
                            uri: z.string().meta({ description: 'URI' }).exactOptional(),
                            parameters: z
                              .string()
                              .meta({ description: 'Parameters' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          examples: [
                            [
                              { uri: '/api/dns/blocking', parameters: '' },
                              { uri: '/api/dns/cache', parameters: '' },
                              { uri: '/api/dns/port', parameters: '' },
                              { uri: '/api/domains', parameters: '' },
                              { uri: '/api/groups', parameters: '' },
                              { uri: '/api/lists', parameters: '' },
                            ],
                          ],
                        })
                        .exactOptional(),
                      post: z
                        .array(
                          z.object({
                            uri: z.string().meta({ description: 'URI' }).exactOptional(),
                            parameters: z
                              .string()
                              .meta({ description: 'Parameters' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          examples: [
                            [
                              { uri: '/api/dns/blocking', parameters: '' },
                              { uri: '/api/dns/cache', parameters: '' },
                              { uri: '/api/dns/port', parameters: '' },
                              { uri: '/api/domains', parameters: '' },
                              { uri: '/api/groups', parameters: '' },
                              { uri: '/api/lists', parameters: '' },
                            ],
                          ],
                        })
                        .exactOptional(),
                      put: z
                        .array(
                          z.object({
                            uri: z.string().meta({ description: 'URI' }).exactOptional(),
                            parameters: z
                              .string()
                              .meta({ description: 'Parameters' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          examples: [
                            [
                              { uri: '/api/dns/blocking', parameters: '' },
                              { uri: '/api/dns/cache', parameters: '' },
                              { uri: '/api/dns/port', parameters: '' },
                              { uri: '/api/domains', parameters: '' },
                              { uri: '/api/groups', parameters: '' },
                              { uri: '/api/lists', parameters: '' },
                            ],
                          ],
                        })
                        .exactOptional(),
                      patch: z
                        .array(
                          z.object({
                            uri: z.string().meta({ description: 'URI' }).exactOptional(),
                            parameters: z
                              .string()
                              .meta({ description: 'Parameters' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          examples: [
                            [
                              { uri: '/api/dns/blocking', parameters: '' },
                              { uri: '/api/dns/cache', parameters: '' },
                              { uri: '/api/dns/port', parameters: '' },
                              { uri: '/api/domains', parameters: '' },
                              { uri: '/api/groups', parameters: '' },
                              { uri: '/api/lists', parameters: '' },
                            ],
                          ],
                        })
                        .exactOptional(),
                      delete: z
                        .array(
                          z.object({
                            uri: z.string().meta({ description: 'URI' }).exactOptional(),
                            parameters: z
                              .string()
                              .meta({ description: 'Parameters' })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          examples: [
                            [
                              { uri: '/api/dns/blocking', parameters: '' },
                              { uri: '/api/dns/cache', parameters: '' },
                              { uri: '/api/dns/port', parameters: '' },
                              { uri: '/api/domains', parameters: '' },
                              { uri: '/api/groups', parameters: '' },
                              { uri: '/api/lists', parameters: '' },
                            ],
                          ],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Endpoints' })
                    .exactOptional(),
                }),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
