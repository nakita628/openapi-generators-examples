import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    description:
      "This API endpoint verifies that the server is operational.\n\nThe response from the server is either 200 or 500:\n- **200** - OPA service is healthy. If `bundles` is true, then all configured bundles have been activated. If `plugins` is true, then all plugins are in an 'OK' state.\n- **500** - OPA service is *not* healthy. If `bundles` is true, at least one of configured bundles has not yet been activated. If `plugins` is true, at least one plugins is in a 'not OK' state.\n\n---\n**Note**\nThis check is only for initial bundle activation. Subsequent downloads will not affect the health check.\n\nUse the **status** endpoint (in the (management API)[management.html]) for more fine-grained bundle status monitoring.\n\n---",
    externalDocs: {
      description: 'Bundles',
      url: 'https://www.openpolicyagent.org/docs/latest/management/#bundles',
    },
    operationId: 'getHealth',
    responses: {
      '200': { description: 'OPA service is healthy' },
      '500': { description: 'OPA service is not healthy' },
    },
    summary: 'Health',
    tags: ['Health API'],
  }),
  validator(
    'query',
    z.object({ bundles: z.stringbool().exactOptional(), plugins: z.stringbool().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
