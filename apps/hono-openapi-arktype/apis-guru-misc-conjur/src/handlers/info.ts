import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'authenticators?': type({
                  'configured?': 'string[]',
                  'enabled?': 'string[]',
                  'installed?': 'string[]',
                }),
                'configuration?': type({}),
                'container?': 'string',
                'release?': 'string',
                'role?': 'string',
                'services?': type({}),
                'version?': 'string',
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
