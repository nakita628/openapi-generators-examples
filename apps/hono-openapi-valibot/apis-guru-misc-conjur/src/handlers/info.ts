import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  authenticators: v.partial(
                    v.object({
                      configured: v.array(v.string()),
                      enabled: v.array(v.string()),
                      installed: v.array(v.string()),
                    }),
                  ),
                  configuration: v.object({}),
                  container: v.string(),
                  release: v.string(),
                  role: v.string(),
                  services: v.object({}),
                  version: v.string(),
                }),
              ),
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
