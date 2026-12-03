import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { RateLimitedResponse } from '../components'

export const authConfigHandler = new Hono().post(
  '/auth.config',
  describeRoute({
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
    security: [],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z
                  .object({
                    name: z
                      .string()
                      .meta({ examples: ['Acme Inc'] })
                      .exactOptional(),
                    hostname: z
                      .string()
                      .meta({ examples: ['acme-inc.getoutline.com'] })
                      .exactOptional(),
                    services: z
                      .array(
                        z.object({
                          id: z
                            .string()
                            .meta({ examples: ['slack'] })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ examples: ['Slack'] })
                            .exactOptional(),
                          authUrl: z
                            .string()
                            .meta({ examples: ['https://acme-inc.getoutline.com/auth/slack'] })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '429': RateLimitedResponse,
    },
    operationId: 'authConfig',
  }),
  (c) => { throw new Error('Not implemented') },
)
