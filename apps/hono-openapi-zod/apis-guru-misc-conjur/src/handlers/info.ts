import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    description:
      'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
    operationId: 'info',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                authenticators: z
                  .object({
                    configured: z.array(z.string()).exactOptional(),
                    enabled: z.array(z.string()).exactOptional(),
                    installed: z.array(z.string()).exactOptional(),
                  })
                  .exactOptional(),
                configuration: z.object({}).exactOptional(),
                container: z.string().exactOptional(),
                release: z.string().exactOptional(),
                role: z.string().exactOptional(),
                services: z.object({}).exactOptional(),
                version: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'info',
      },
    },
    summary: 'Basic information about the Conjur Enterprise server',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
