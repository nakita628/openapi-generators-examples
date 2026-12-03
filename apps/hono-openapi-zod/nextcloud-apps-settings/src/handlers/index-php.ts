import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const indexPhpHandler = new Hono().get(
  '/index.php/settings/admin/log/download',
  describeRoute({
    operationId: 'log_settings-download',
    summary: 'download logfile',
    description: 'This endpoint requires admin access',
    tags: ['log_settings'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Logfile returned',
        headers: {
          'Content-Disposition': {
            schema: { type: 'string', enum: ['attachment; filename="nextcloud.log"'] },
          },
        },
        content: { 'application/octet-stream': { schema: resolver(z.file()) } },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
      },
      '403': {
        description: 'Logged in account must be an admin',
        content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
