import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files_versions/preview',
  describeRoute({
    operationId: 'preview-get-preview',
    summary: 'Get the preview for a file version',
    tags: ['preview'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Preview returned',
        content: { '*/*': { schema: resolver(z.file()) } },
      },
      '303': {
        description: 'Redirect to the mime icon url if mimeFallback is true',
        headers: { Location: { schema: { type: 'string' } } },
      },
      '400': {
        description: 'Getting preview is not possible',
        content: { 'application/json': { schema: {} } },
      },
      '401': {
        description: 'Current user is not logged in',
        content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
      },
      '404': { description: 'Preview not found', content: { 'application/json': { schema: {} } } },
    },
  }),
  validator(
    'query',
    z.object({
      file: z.string().default('').exactOptional(),
      x: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64()).default(44n).exactOptional(),
      version: z.string().default('').exactOptional(),
      mimeFallback: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
